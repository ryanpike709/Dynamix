"""
Fusion 360 Python Script: 3D Printable Y-Zipper

Generates a print-in-place Y-style zipper consisting of:
  - Two zipper tapes (left and right) with interlocking Y-shaped teeth
  - A slider that meshes the teeth together when pulled
  - End-stops at both ends of the tapes
  - A pull tab attached to the slider

How to use in Fusion 360:
  1. Open Fusion 360
  2. Go to Utilities > Add-Ins > Scripts and Add-Ins (Shift+S)
  3. Click the green "+" next to "My Scripts" and import this file
  4. Select "y_zipper" and click "Run"

All units are in centimeters (Fusion 360's internal unit).
Tweak the PARAMETERS block to resize.
"""

import adsk.core
import adsk.fusion
import adsk.cam
import traceback
import math


# =============================================================================
# PARAMETERS  (all dimensions in cm)
# =============================================================================
PARAMS = {
    # Overall zipper geometry
    "zipper_length":      10.0,    # total length of the zipper
    "tape_width":          0.80,   # width of each tape (left/right)
    "tape_thickness":      0.20,   # thickness (Z) of the tape
    "tape_gap":            0.08,   # gap between left and right tape centerlines

    # Y-tooth geometry
    "tooth_pitch":         0.50,   # distance between teeth along the length
    "tooth_length":        0.40,   # length of tooth (X direction along tape)
    "tooth_neck_width":    0.18,   # narrow neck where tooth meets tape
    "tooth_head_width":    0.40,   # wide head of the Y-tooth
    "tooth_height":        0.24,   # height (Z) of the tooth
    "tooth_clearance":     0.04,   # printing clearance between mating parts

    # Slider geometry
    "slider_length":       1.60,
    "slider_outer_width":  2.20,
    "slider_height":       0.70,
    "slider_wall":         0.20,
    "slider_clearance":    0.10,   # clearance over teeth

    # Pull tab
    "pull_tab_length":     1.40,
    "pull_tab_width":      0.60,
    "pull_tab_thickness":  0.15,
    "pull_tab_hole_dia":   0.25,

    # End stops
    "end_stop_length":     0.60,
    "end_stop_height":     0.30,
}


def run(context):
    ui = None
    try:
        app = adsk.core.Application.get()
        ui = app.userInterface

        # Create a new document so we don't pollute the active one
        doc = app.documents.add(adsk.core.DocumentTypes.FusionDesignDocumentType)
        design = adsk.fusion.Design.cast(app.activeProduct)
        design.designType = adsk.fusion.DesignTypes.DirectDesignType

        root = design.rootComponent
        root.name = "Y-Zipper"

        # Build each major part as its own component so it prints separately
        build_left_tape(root)
        build_right_tape(root)
        build_slider(root)
        build_pull_tab(root)
        build_end_stops(root)

        # Frame the view
        app.activeViewport.fit()

        ui.messageBox(
            "Y-Zipper created successfully.\n\n"
            "Components:\n"
            "  - Left Tape (with Y-teeth)\n"
            "  - Right Tape (with Y-teeth)\n"
            "  - Slider\n"
            "  - Pull Tab\n"
            "  - End Stops\n\n"
            "Tweak the PARAMS dict at the top of the script to resize."
        )

    except:
        if ui:
            ui.messageBox("Script failed:\n{}".format(traceback.format_exc()))


# =============================================================================
# Helpers
# =============================================================================
def new_component(parent, name):
    """Create a new child component under `parent` and return it."""
    occ = parent.occurrences.addNewComponent(adsk.core.Matrix3D.create())
    occ.component.name = name
    return occ.component


def sketch_on_xy(component, z_offset=0.0):
    """Create a sketch on the XY plane, optionally offset in Z."""
    if z_offset == 0.0:
        return component.sketches.add(component.xYConstructionPlane)
    planes = component.constructionPlanes
    plane_input = planes.createInput()
    offset = adsk.core.ValueInput.createByReal(z_offset)
    plane_input.setByOffset(component.xYConstructionPlane, offset)
    plane = planes.add(plane_input)
    return component.sketches.add(plane)


def extrude_profile(component, profile, distance, operation=None):
    """Extrude a profile by `distance` cm; default = new body."""
    extrudes = component.features.extrudeFeatures
    if operation is None:
        operation = adsk.fusion.FeatureOperations.NewBodyFeatureOperation
    dist = adsk.core.ValueInput.createByReal(distance)
    ext_input = extrudes.createInput(profile, operation)
    ext_input.setDistanceExtent(False, dist)
    return extrudes.add(ext_input)


def draw_rect_centered(sketch, cx, cy, width, height):
    """Draw a rectangle centered at (cx, cy)."""
    lines = sketch.sketchCurves.sketchLines
    p1 = adsk.core.Point3D.create(cx - width / 2, cy - height / 2, 0)
    p2 = adsk.core.Point3D.create(cx + width / 2, cy + height / 2, 0)
    return lines.addTwoPointRectangle(p1, p2)


def draw_y_tooth(sketch, cx, cy, p):
    """
    Draw a Y-shaped tooth polygon centered at (cx, cy).
    The 'stem' of the Y attaches to the tape (negative X side);
    the 'head' faces +X (toward the mating tape).
    """
    lines = sketch.sketchCurves.sketchLines

    tl = p["tooth_length"]
    nw = p["tooth_neck_width"]
    hw = p["tooth_head_width"]

    # Stem: short rectangle from -tl/2 to 0 in X, +/- nw/2 in Y
    # Head: triangle/trapezoid from 0 to +tl/2 in X, opening to +/- hw/2
    pts = [
        adsk.core.Point3D.create(cx - tl / 2,       cy - nw / 2, 0),
        adsk.core.Point3D.create(cx + tl * 0.10,    cy - nw / 2, 0),
        adsk.core.Point3D.create(cx + tl / 2,       cy - hw / 2, 0),
        adsk.core.Point3D.create(cx + tl / 2,       cy + hw / 2, 0),
        adsk.core.Point3D.create(cx + tl * 0.10,    cy + nw / 2, 0),
        adsk.core.Point3D.create(cx - tl / 2,       cy + nw / 2, 0),
    ]
    for i in range(len(pts)):
        lines.addByTwoPoints(pts[i], pts[(i + 1) % len(pts)])


# =============================================================================
# Tape builders
# =============================================================================
def build_tape(parent, name, side):
    """
    Build one zipper tape with Y-teeth.
    side = +1 for right (teeth point -X), -1 for left (teeth point +X).
    """
    p = PARAMS
    comp = new_component(parent, name)

    length = p["zipper_length"]
    tw = p["tape_width"]
    tt = p["tape_thickness"]
    gap = p["tape_gap"]

    # Tape body: a long thin rectangle
    # Place left tape with its inner edge at y = -gap/2 (teeth side toward +Y? no)
    # We orient: zipper runs along X. Left tape sits at y < 0, right tape at y > 0.
    # 'side' = -1 -> left tape (y center negative); +1 -> right tape (y center positive)
    tape_center_y = side * (gap / 2 + tw / 2)

    sketch = sketch_on_xy(comp)
    draw_rect_centered(sketch, length / 2, tape_center_y, length, tw)
    profile = sketch.profiles.item(0)
    extrude_profile(comp, profile, tt)

    # Y-teeth: add teeth that point toward the mating tape
    teeth_sketch = sketch_on_xy(comp)

    # Tooth body sits on top of the tape (extruded up from tape's top surface? -
    # but for a print-in-place zipper, simpler: teeth are the same thickness as
    # tape and sit at the same Z, protruding from the tape's inner edge).
    # We'll make the teeth share the same Z range as the tape (full thickness).
    # The tooth_height parameter is reinterpreted as the tooth's protrusion in Y.
    # (Renaming inline for clarity.)

    # Inner edge Y of this tape (the side facing the other tape):
    inner_edge_y = side * (gap / 2)

    # Tooth protrudes from inner_edge_y toward the centerline by tooth_height
    # For the right tape (side=+1) teeth point in -Y; for left tape (side=-1) in +Y.
    # Our draw_y_tooth function lays the Y along +X by default. We need to rotate
    # the local frame: tape runs along X, teeth point in -Y (right) or +Y (left).
    # Trick: instead of rotating geometry, we draw rectangles+triangles directly.

    pitch = p["tooth_pitch"]
    n_teeth = max(1, int(length / pitch) - 1)
    start_x = pitch  # leave a gap at the very start for the end stop

    for i in range(n_teeth):
        cx = start_x + i * pitch
        draw_y_tooth_perpendicular(teeth_sketch, cx, inner_edge_y, side, p)

    # Extrude all tooth profiles, joining into the tape body
    for prof in teeth_sketch.profiles:
        extrude_profile(
            comp, prof, tt,
            operation=adsk.fusion.FeatureOperations.JoinFeatureOperation
        )

    return comp


def draw_y_tooth_perpendicular(sketch, cx, edge_y, side, p):
    """
    Draw a Y-tooth that protrudes from edge_y in the direction of 'side' inverted
    (right tape, side=+1, edge_y=+gap/2, tooth grows toward -Y).

    The Y-shape has:
      - a narrow neck of width tooth_neck_width (in X) and length ~30% of tooth_length (in Y)
      - a wide head of width tooth_head_width that flares out
    """
    lines = sketch.sketchCurves.sketchLines

    tl = p["tooth_length"]      # along Y (the direction the tooth protrudes)
    nw = p["tooth_neck_width"]  # narrow neck width along X (along tape length)
    hw = p["tooth_head_width"]  # wide head width along X

    # Direction sign: tooth grows toward the centerline, i.e., -side in Y.
    d = -side

    # Y coordinates of key points (from tape edge to tooth tip)
    y0 = edge_y                              # at the tape edge
    y1 = edge_y + d * (tl * 0.30)            # neck/head transition
    y2 = edge_y + d * tl                     # tooth tip

    # Build the polygon: rectangle (neck) + flared head
    pts = [
        adsk.core.Point3D.create(cx - nw / 2, y0, 0),
        adsk.core.Point3D.create(cx + nw / 2, y0, 0),
        adsk.core.Point3D.create(cx + nw / 2, y1, 0),
        adsk.core.Point3D.create(cx + hw / 2, y1 + d * (tl * 0.20), 0),
        adsk.core.Point3D.create(cx + hw / 2, y2 - d * (tl * 0.15), 0),
        adsk.core.Point3D.create(cx,          y2, 0),
        adsk.core.Point3D.create(cx - hw / 2, y2 - d * (tl * 0.15), 0),
        adsk.core.Point3D.create(cx - hw / 2, y1 + d * (tl * 0.20), 0),
        adsk.core.Point3D.create(cx - nw / 2, y1, 0),
    ]
    for i in range(len(pts)):
        lines.addByTwoPoints(pts[i], pts[(i + 1) % len(pts)])


def build_left_tape(parent):
    return build_tape(parent, "Left Tape", side=-1)


def build_right_tape(parent):
    return build_tape(parent, "Right Tape", side=+1)


# =============================================================================
# Slider
# =============================================================================
def build_slider(parent):
    """
    Build a Y-zipper slider. The slider is a hollow shell with a Y-shaped
    internal channel: two parallel channels at the back narrow into a single
    merged channel at the front, forcing the teeth to interlock as the
    slider is pulled forward.
    """
    p = PARAMS
    comp = new_component(parent, "Slider")

    sl = p["slider_length"]
    sw = p["slider_outer_width"]
    sh = p["slider_height"]
    wall = p["slider_wall"]
    clr = p["slider_clearance"]

    # Place the slider near the start of the zipper, offset in +Y so it's
    # visible separately from the tapes.
    offset_y = 2.5  # cm above the tapes for visual clarity

    # Outer shell
    outer = sketch_on_xy(comp)
    draw_rect_centered(outer, sl / 2, offset_y, sl, sw)
    outer_profile = outer.profiles.item(0)
    extrude_profile(comp, outer_profile, sh)

    # Inner Y-channel: pocket on the underside
    # Channel parameters
    ch_h = p["tape_thickness"] + 2 * clr            # vertical channel height
    tape_w = p["tape_width"]
    tooth_reach = p["tooth_length"]
    gap = p["tape_gap"]

    # The Y-channel:
    #  - At the back of the slider (x near 0): two separate slots for the two
    #    tapes, separated by a central divider
    #  - At the front (x near sl): one merged slot where the teeth interlock
    # We'll cut this as one polygon profile.

    inner = sketch_on_xy(comp, z_offset=(sh - ch_h) / 2)

    half_w_back = (tape_w + tooth_reach * 0.5 + clr)  # half-width of each back slot
    half_w_front = (tape_w + clr)                     # half-width of merged front
    divider = (gap / 2)                               # half-thickness of divider at back

    # Geometry of the Y-channel, drawn as two symmetric polygons (top half + bottom half)
    # Top half (y > offset_y)
    pts_top = [
        adsk.core.Point3D.create(0,             offset_y + divider,        0),
        adsk.core.Point3D.create(sl * 0.45,     offset_y + divider,        0),
        adsk.core.Point3D.create(sl * 0.55,     offset_y,                  0),  # converge
        adsk.core.Point3D.create(sl,            offset_y,                  0),
        adsk.core.Point3D.create(sl,            offset_y + half_w_front,   0),
        adsk.core.Point3D.create(0,             offset_y + half_w_back,    0),
    ]
    pts_bot = [
        adsk.core.Point3D.create(0,             offset_y - divider,        0),
        adsk.core.Point3D.create(sl * 0.45,     offset_y - divider,        0),
        adsk.core.Point3D.create(sl * 0.55,     offset_y,                  0),
        adsk.core.Point3D.create(sl,            offset_y,                  0),
        adsk.core.Point3D.create(sl,            offset_y - half_w_front,   0),
        adsk.core.Point3D.create(0,             offset_y - half_w_back,    0),
    ]

    lines = inner.sketchCurves.sketchLines
    for pts in (pts_top, pts_bot):
        for i in range(len(pts)):
            lines.addByTwoPoints(pts[i], pts[(i + 1) % len(pts)])

    # Cut both channel profiles
    for prof in inner.profiles:
        # Skip profiles that are not the intended channel (avoid cutting the
        # divider region twice); cut all closed profiles -- they should all
        # belong to the Y-channel sketch.
        extrude_profile(
            comp, prof, ch_h,
            operation=adsk.fusion.FeatureOperations.CutFeatureOperation
        )

    # Top opening: a slot through the top of the slider for the pull tab post
    top = sketch_on_xy(comp, z_offset=sh)
    draw_rect_centered(top, sl / 2, offset_y, sl * 0.4, p["pull_tab_thickness"] + clr)
    for prof in top.profiles:
        extrude_profile(
            comp, prof, -sh * 0.6,
            operation=adsk.fusion.FeatureOperations.CutFeatureOperation
        )

    return comp


# =============================================================================
# Pull tab
# =============================================================================
def build_pull_tab(parent):
    p = PARAMS
    comp = new_component(parent, "Pull Tab")

    pl = p["pull_tab_length"]
    pw = p["pull_tab_width"]
    pt = p["pull_tab_thickness"]
    hole = p["pull_tab_hole_dia"]

    # Place above the slider for clarity
    offset_y = 2.5
    offset_x = 0.0
    base_z = p["slider_height"] + 0.5

    # Body of the tab
    s = sketch_on_xy(comp, z_offset=base_z)
    draw_rect_centered(s, offset_x + pl / 2, offset_y, pl, pw)

    # Hole near the outer end
    circles = s.sketchCurves.sketchCircles
    circles.addByCenterRadius(
        adsk.core.Point3D.create(offset_x + pl * 0.80, offset_y, 0),
        hole / 2,
    )

    # Pick the profile with the hole (the ring-shaped one) - we want the body
    # WITH the hole cut out, so we extrude the profile that has an internal loop.
    # Easiest: extrude all profiles, then we end up with the right solid.
    # Fusion will only create a solid for the ring profile correctly.
    target_profile = None
    for prof in s.profiles:
        if prof.profileLoops.count > 1:
            target_profile = prof
            break
    if target_profile is None:
        target_profile = s.profiles.item(0)

    extrude_profile(comp, target_profile, pt)

    # Small post that drops into the slider's top slot
    post_s = sketch_on_xy(comp, z_offset=base_z)
    draw_rect_centered(post_s, 0.1, offset_y, 0.30, 0.10)
    for prof in post_s.profiles:
        extrude_profile(
            comp, prof, -(base_z - p["slider_height"] * 0.5),
            operation=adsk.fusion.FeatureOperations.JoinFeatureOperation,
        )

    return comp


# =============================================================================
# End stops
# =============================================================================
def build_end_stops(parent):
    """Solid blocks at both ends of both tapes to prevent the slider from
    flying off."""
    p = PARAMS
    comp = new_component(parent, "End Stops")

    es_l = p["end_stop_length"]
    es_h = p["end_stop_height"]
    tw = p["tape_width"]
    gap = p["tape_gap"]
    length = p["zipper_length"]
    tt = p["tape_thickness"]

    s = sketch_on_xy(comp)

    # Four end stops: (x near 0 or length), (y for left or right tape)
    for x_center in (es_l / 2, length - es_l / 2):
        for side in (-1, +1):
            y_center = side * (gap / 2 + tw / 2)
            draw_rect_centered(s, x_center, y_center, es_l, tw)

    for prof in s.profiles:
        extrude_profile(comp, prof, tt + es_h)

    return comp


# =============================================================================
# Stop function (required by Fusion 360 scripts)
# =============================================================================
def stop(context):
    pass
