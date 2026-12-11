"""Render the decorative hero orbit with Blender in background mode.

Run: blender -b --factory-startup --python tools/render_hero_orbit.py
Requires ffmpeg on PATH to compress the transparent render for the web.
"""
from pathlib import Path
import math
import subprocess
import tempfile
import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'src' / 'assets' / 'img' / 'hero-orbit.webp'

bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 32
scene.cycles.use_denoising = True
scene.render.resolution_x = 900
scene.render.resolution_y = 900
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.film_transparent = True
scene.world.color = (0.035, 0.035, 0.035)

def material(name, color, metallic=0.0, roughness=0.35, emission=0.0):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = (*color, 1)
    shader.inputs['Metallic'].default_value = metallic
    shader.inputs['Roughness'].default_value = roughness
    shader.inputs['Emission Color'].default_value = (*color, 1)
    shader.inputs['Emission Strength'].default_value = emission
    return mat

metal = material('Marine titanium', (0.035, 0.22, 0.24), 0.8, 0.25)
light = material('Teal signal', (0.04, 0.8, 0.67), 0.35, 0.25, 1.2)
dark = material('Dark steel', (0.025, 0.075, 0.09), 0.8, 0.3)

def ring(name, radius, thickness, rotation, mat):
    bpy.ops.mesh.primitive_torus_add(major_radius=radius, minor_radius=thickness, major_segments=160, minor_segments=12, rotation=rotation)
    obj = bpy.context.object
    obj.name = name
    obj.data.materials.append(mat)
    bpy.ops.object.shade_smooth()
    return obj

ring('Outer machined orbit', 2.52, 0.025, (math.radians(20), math.radians(-13), 0), metal)
ring('Inner signal orbit', 2.25, 0.013, (math.radians(-12), math.radians(22), 0), light)
ring('Outer fine orbit', 2.76, 0.009, (math.radians(8), math.radians(-8), 0), dark)

for i in range(24):
    angle = (i / 24) * math.tau
    radius = 2.52
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=8, radius=0.038 if i % 6 == 0 else 0.016,
        location=(radius * math.cos(angle), radius * math.sin(angle), -0.08))
    bpy.context.object.name = f'Signal marker {i + 1:02d}'
    bpy.context.object.data.materials.append(light if i % 6 == 0 else metal)

def area(name, location, energy, color, size):
    data = bpy.data.lights.new(name, 'AREA')
    data.energy = energy
    data.color = color
    data.shape = 'DISK'
    data.size = size
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    obj.location = location
    obj.rotation_euler = (Vector((0, 0, 0)) - obj.location).to_track_quat('-Z', 'Y').to_euler()

area('Cool rim', (3, 3, 5), 900, (0.25, 0.95, 0.85), 4)
area('Soft fill', (-4, -2, 5), 700, (0.55, 0.8, 1), 5)

bpy.ops.object.camera_add(location=(0, 0, 9))
camera = bpy.context.object
camera.data.type = 'ORTHO'
camera.data.ortho_scale = 6.4
camera.rotation_euler = (Vector((0, 0, 0)) - camera.location).to_track_quat('-Z', 'Y').to_euler()
scene.camera = camera
with tempfile.TemporaryDirectory(prefix='cirrus-orbit-') as temp_dir:
    png = Path(temp_dir) / 'hero-orbit.png'
    scene.render.filepath = str(png)
    bpy.ops.render.render(write_still=True)
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(png),
                    '-c:v', 'libwebp', '-lossless', '1', '-compression_level', '6', str(OUTPUT)], check=True)
