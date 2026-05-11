"""
StellatedStar — 20-pointed stellated icosahedron for 3D printing.

Design from scratch:
  1.  Generate the 12 canonical golden-ratio vertices of an icosahedron.
  2.  For each of its 20 triangular faces, construct a bipyramid: a single
      solid built by lofting from the origin point, through the face
      triangle, out to an apex point placed along the face normal at
      SPIKE_RATIO * circumradius. Each bipyramid covers the inner cone
      from origin to the face plus the outer spike beyond it.
  3.  Combine all 20 bipyramids with a boolean join. Shared interior
      faces (origin-to-edge triangles) cancel cleanly, leaving a single
      closed solid with 60 triangular spike faces.

The result is a fully-3D-printable star polyhedron with a solid core.

Run via:  Shift+S (macOS / Windows) > Scripts > + > pick this folder.
"""

import adsk.core
import adsk.fusion
import math
import traceback

PHI = (1.0 + math.sqrt(5.0)) / 2.0   # golden ratio

# ---- Parameters (Fusion's internal unit is centimeters) ----
RADIUS_CM    = 2.5     # icosahedron circumradius, 25 mm
SPIKE_RATIO  = 1.65    # apex distance / circumradius (1.0 = flat, >1 = spiky)


# Standard icosahedron face list for the vertex ordering below.
ICO_FACES = [
    (0, 2, 8),  (0, 8, 4),  (0, 4, 6),  (0, 6, 9),  (0, 9, 2),
    (3, 1, 10), (3, 10, 5), (3, 5, 7),  (3, 7, 11), (3, 11, 1),
    (2, 5, 8),  (8, 5, 10), (8, 10, 4), (4, 10, 1), (4, 1, 6),
    (6, 1, 11), (6, 11, 9), (9, 11, 7), (9, 7, 2),  (2, 7, 5),
]


def icosahedron_vertices(radius: float):
    """Return 12 (x, y, z) tuples on a sphere of the requested radius."""
    norm = math.sqrt(1.0 + PHI * PHI)
    s = radius / norm
    return [
        ( 0,      s,      s * PHI), ( 0,      s,     -s * PHI),
        ( 0,     -s,      s * PHI), ( 0,     -s,     -s * PHI),
        ( s,      s * PHI, 0),      ( s,     -s * PHI, 0),
        (-s,      s * PHI, 0),      (-s,     -s * PHI, 0),
        ( s * PHI, 0,      s),      (-s * PHI, 0,      s),
        ( s * PHI, 0,     -s),      (-s * PHI, 0,     -s),
    ]


def add_cpoint(root, p3d):
    """Add a construction point at the given world-space Point3D."""
    pin = root.constructionPoints.createInput()
    pin.setByPoint(p3d)
    return root.constructionPoints.add(pin)


def run(context):
    ui = None
    try:
        app = adsk.core.Application.get()
        ui = app.userInterface
        app.documents.add(adsk.core.DocumentTypes.FusionDesignDocumentType)
        design: adsk.fusion.Design = app.activeProduct
        root = design.rootComponent

        verts = icosahedron_vertices(RADIUS_CM)
        spike_dist = RADIUS_CM * SPIKE_RATIO

        # Shared origin construction point — the inner tip of every bipyramid.
        origin_cp = add_cpoint(root, adsk.core.Point3D.create(0.0, 0.0, 0.0))

        bipyramid_bodies = []

        for fi, face in enumerate(ICO_FACES):
            v0, v1, v2 = (verts[i] for i in face)

            # Face centroid → outward apex location.
            cx = (v0[0] + v1[0] + v2[0]) / 3.0
            cy = (v0[1] + v1[1] + v2[1]) / 3.0
            cz = (v0[2] + v1[2] + v2[2]) / 3.0
            cmag = math.sqrt(cx * cx + cy * cy + cz * cz)
            apex = adsk.core.Point3D.create(
                cx / cmag * spike_dist,
                cy / cmag * spike_dist,
                cz / cmag * spike_dist)

            p0 = adsk.core.Point3D.create(*v0)
            p1 = adsk.core.Point3D.create(*v1)
            p2 = adsk.core.Point3D.create(*v2)

            # Construction plane through the 3 face vertices.
            cp0 = add_cpoint(root, p0)
            cp1 = add_cpoint(root, p1)
            cp2 = add_cpoint(root, p2)
            apex_cp = add_cpoint(root, apex)

            planeIn = root.constructionPlanes.createInput()
            planeIn.setByThreePoints(cp0, cp1, cp2)
            face_plane = root.constructionPlanes.add(planeIn)

            # Sketch the face triangle on that plane.
            sketch = root.sketches.add(face_plane)
            sp0 = sketch.modelToSketchSpace(p0)
            sp1 = sketch.modelToSketchSpace(p1)
            sp2 = sketch.modelToSketchSpace(p2)

            lines = sketch.sketchCurves.sketchLines
            lines.addByTwoPoints(sp0, sp1)
            lines.addByTwoPoints(sp1, sp2)
            lines.addByTwoPoints(sp2, sp0)
            triangle = sketch.profiles.item(0)

            # Loft: origin point → face triangle → outward apex point.
            loftIn = root.features.loftFeatures.createInput(
                adsk.fusion.FeatureOperations.NewBodyFeatureOperation)
            loftIn.loftSections.add(origin_cp)
            loftIn.loftSections.add(triangle)
            loftIn.loftSections.add(apex_cp)
            loftIn.isSolid = True
            loftIn.isClosed = False
            loft = root.features.loftFeatures.add(loftIn)
            bipyramid_bodies.append(loft.bodies.item(0))

        # Boolean join all 20 bipyramids into a single solid star.
        if len(bipyramid_bodies) > 1:
            target = bipyramid_bodies[0]
            tools = adsk.core.ObjectCollection.create()
            for b in bipyramid_bodies[1:]:
                tools.add(b)
            combIn = root.features.combineFeatures.createInput(target, tools)
            combIn.operation = adsk.fusion.FeatureOperations.JoinFeatureOperation
            combIn.isKeepToolBodies = False
            root.features.combineFeatures.add(combIn)

        app.activeViewport.fit()

        if ui:
            ui.messageBox(
                'Stellated icosahedron created — 20 spikes, 60 outer faces, '
                'solid core.\n\nExport for printing: right-click the body > '
                'Save As Mesh (STL/3MF), or File > 3D Print.')

    except Exception:
        if ui:
            ui.messageBox('Failed:\n{}'.format(traceback.format_exc()))
