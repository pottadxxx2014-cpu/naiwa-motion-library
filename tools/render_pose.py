"""Render a specific Blender motion frame without changing the source project.

blender -b --factory-startup --disable-autoexec --python-exit-code 1 \
  -P tools/render_pose.py -- /path/to/motions/B09.blend 35 ./B09-035.png
"""
import argparse
import json
from pathlib import Path
import sys

import bpy


def main():
    p = argparse.ArgumentParser(description="Render a single pose from a Naiwa D.1 motion project.")
    p.add_argument("blend", type=Path)
    p.add_argument("frame", type=int, help="1-based motion frame")
    p.add_argument("output", type=Path, help="New PNG path")
    p.add_argument("--width", type=int, default=960)
    p.add_argument("--samples", type=int, default=12)
    args = p.parse_args(sys.argv[sys.argv.index("--") + 1:])
    project = args.blend.resolve(strict=True)
    target = args.output.resolve()
    if target.exists() or target.suffix.lower() != ".png":
        p.error("Choose a new output file ending in .png")
    if not 256 <= args.width <= 8192 or not 1 <= args.samples <= 4096:
        p.error("Width must be 256 to 8192, and samples must be 1 to 4096.")
    source = Path(__file__).resolve().parents[1] / "docs" / "motions.js"
    raw = source.read_text(encoding="utf-8").strip().removeprefix("const clips = ").removesuffix(";")
    lookup = {item["code"]: item for item in json.loads(raw)}
    take = lookup.get(project.stem.upper())
    if project.suffix.lower() != ".blend" or not take:
        p.error("Use a motion project named by its code, e.g. B09.blend")
    if not 1 <= args.frame <= take["n"]:
        p.error(f"Expected a frame in the range 1 through {take['n']}")
    bpy.ops.wm.open_mainfile(filepath=str(project), load_ui=False, use_scripts=False)
    scene = bpy.context.scene
    assert scene.camera and scene.render.fps == take["fps"], "Unexpected project or frame rate"
    scene.frame_set(args.frame)
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = args.samples
    scene.cycles.use_denoising = True
    scene.render.resolution_percentage = 100
    scene.render.resolution_x = args.width
    scene.render.resolution_y = round(args.width * 3 / 4)
    scene.render.image_settings.file_format = "PNG"
    scene.render.use_overwrite = False
    target.parent.mkdir(exist_ok=True, parents=True)
    scene.render.filepath = str(target)
    bpy.ops.render.render(write_still=True)
    if not target.is_file():
        raise RuntimeError("No image was produced")
    print(f"Rendered {take['code']} F{args.frame} to {target.name}")


if __name__ == "__main__":
    main()
