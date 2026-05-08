"""
TwistedVase — parametric twisted star vase for 3D printing.

Creates a hollow vase by lofting many star-shaped cross-sections that
spiral around the Z axis while their radius is modulated by a smooth
urn silhouette plus a higher-frequency ripple. The result is shelled
to a printable wall thickness and the base edges are filleted.

Run via:  Utilities > Add-Ins > Scripts and Add-Ins > Scripts > +
Point Fusion at the folder containing this file.
"""

import adsk.core
import adsk.fusion
import math
import traceback

# ---- Parameters (Fusion's internal unit is centimeters) ----
HEIGHT_CM        = 18.0    # 180 mm tall
LEVELS           = 28      # number of cross-sections lofted together
STAR_POINTS      = 12      # outer points per cross-section
INNER_RATIO      = 0.78    # star inner radius / outer radius
TWIST_DEG        = 220.0   # total rotation from bottom to top
WALL_MM          = 1.6     # printed wall thickness
BASE_FILLET_MM   = 1.5     # base edge fillet radius


def outer_radius(t: float) -> float:
    """Silhouette radius (cm) as a function of normalized height t in [0, 1]."""
    base = 3.0
    bulge = 2.0 * math.sin(math.pi * t)             # broad urn bulge
    ripple = 0.55 * math.sin(math.pi * t * 4.0)     # ribbed undulation
    return base + bulge + ripple


def run(context):
    ui = None
    try:
        app = adsk.core.Application.get()
        ui = app.userInterface

        doc = app.documents.add(adsk.core.DocumentTypes.FusionDesignDocumentType)
        design: adsk.fusion.Design = app.activeProduct
        root = design.rootComponent

        sketches = root.sketches
        planes = root.constructionPlanes
        twist_step = math.radians(TWIST_DEG) / max(LEVELS - 1, 1)

        # 1) Build a star-polygon sketch on each level.
        profiles = []
        for i in range(LEVELS):
            t = i / (LEVELS - 1)
            z = HEIGHT_CM * t
            r_out = outer_radius(t)
            r_in = r_out * INNER_RATIO
            phase = i * twist_step

            if i == 0:
                sketch = sketches.add(root.xYConstructionPlane)
            else:
                pin = planes.createInput()
                pin.setByOffset(root.xYConstructionPlane,
                                adsk.core.ValueInput.createByReal(z))
                sketch = sketches.add(planes.add(pin))

            lines = sketch.sketchCurves.sketchLines
            n = STAR_POINTS * 2
            pts = []
            for k in range(n):
                angle = phase + k * math.pi / STAR_POINTS
                r = r_out if (k % 2 == 0) else r_in
                pts.append(adsk.core.Point3D.create(r * math.cos(angle),
                                                   r * math.sin(angle),
                                                   0.0))
            for k in range(n):
                lines.addByTwoPoints(pts[k], pts[(k + 1) % n])

            profiles.append(sketch.profiles.item(0))

        # 2) Loft all cross-sections into a solid body.
        loftFeats = root.features.loftFeatures
        loftIn = loftFeats.createInput(
            adsk.fusion.FeatureOperations.NewBodyFeatureOperation)
        for prof in profiles:
            loftIn.loftSections.add(prof)
        loftIn.isSolid = True
        loftIn.isClosed = False
        loft = loftFeats.add(loftIn)
        body = loft.bodies.item(0)

        # 3) Shell — open the top face to a printable wall thickness.
        top_face = max(body.faces, key=lambda f: f.centroid.z)
        faces = adsk.core.ObjectCollection.create()
        faces.add(top_face)
        shellIn = root.features.shellFeatures.createInput(faces, False)
        shellIn.insideThickness = adsk.core.ValueInput.createByReal(WALL_MM / 10.0)
        root.features.shellFeatures.add(shellIn)

        # 4) Fillet the base edges for a clean foot (best-effort).
        try:
            base_edges = adsk.core.ObjectCollection.create()
            for edge in body.edges:
                bb = edge.boundingBox
                if abs(bb.minPoint.z) < 1e-3 and abs(bb.maxPoint.z) < 1e-3:
                    base_edges.add(edge)
            if base_edges.count:
                fIn = root.features.filletFeatures.createInput()
                fIn.addConstantRadiusEdgeSet(
                    base_edges,
                    adsk.core.ValueInput.createByReal(BASE_FILLET_MM / 10.0),
                    True)
                root.features.filletFeatures.add(fIn)
        except Exception:
            pass  # tight star corners can refuse the fillet; non-fatal

        # Frame the camera on the new body.
        app.activeViewport.fit()

        if ui:
            ui.messageBox(
                'Twisted star vase created.\n\n'
                'To export for printing: File > 3D Print, or right-click the '
                'body > Save As Mesh (STL).')

    except Exception:
        if ui:
            ui.messageBox('Failed:\n{}'.format(traceback.format_exc()))
