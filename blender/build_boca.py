"""Gera a cena 3D da boca + implante para o site Vitalize V2.

Rodar dentro do Blender (Scripting > Run, ou via MCP):
    exec(open(r"C:/Users/frsil/Desktop/vitalizeV2/blender/build_boca.py", encoding="utf-8").read())

Cria a coleção "Boca" com:
  - Gengiva_Inferior + 14 dentes inferiores (Molar_1 direito = "Dente_Comprometido")
  - Arcada_Superior (empty-dobradiça que abre a boca) com gengiva e 14 dentes
  - Implante, Pilar e Coroa (entram em sequência)
e a animação de 240 quadros (24 fps) que o site controla pelo scroll:
    1-30    boca fechada
    30-70   boca abre
    70-100  destaque do dente comprometido (o brilho é feito no site)
    100-130 extração do dente
    130-170 implante entra girando (rosqueando)
    170-195 pilar encaixa
    195-225 coroa encaixa
    225-240 pausa final
"""
import bpy, bmesh, math
from mathutils import Vector, Matrix

scene = bpy.context.scene
scene.render.fps = 24
scene.frame_start, scene.frame_end = 1, 240

col = bpy.data.collections.get('Boca')
if not col:
    col = bpy.data.collections.new('Boca')
    scene.collection.children.link(col)

PREVIEW = {'Camera_Preview', 'Luz_Chave', 'Luz_Preench', 'Luz_Recorte'}
for o in list(col.objects):
    if o.name not in PREVIEW:
        bpy.data.objects.remove(o, do_unlink=True)
for a in list(bpy.data.actions):
    bpy.data.actions.remove(a)
for me in list(bpy.data.meshes):
    if me.users == 0:
        bpy.data.meshes.remove(me)


# ---------------------------------------------------------------- materiais
def mat(name, color, rough, metal=0.0, coat=0.0):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if 'Coat Weight' in b.inputs:
        b.inputs['Coat Weight'].default_value = coat
    return m


M_ESMALTE = mat('Esmalte', (0.93, 0.92, 0.88), 0.22, coat=0.4)
M_RUIM = mat('Esmalte_Comprometido', (0.55, 0.42, 0.22), 0.55)
M_GENGIVA = mat('Gengiva', (0.80, 0.28, 0.30), 0.42, coat=0.2)
M_TITANIO = mat('Titanio', (0.72, 0.73, 0.76), 0.22, metal=1.0)
M_COROA = mat('Coroa_Ceramica', (0.97, 0.97, 0.95), 0.15, coat=0.6)


def link(o):
    col.objects.link(o)
    return o


def smooth(me):
    for p in me.polygons:
        p.use_smooth = True


# ---------------------------------------------------------------- dentes
def tooth_mesh(name, kind, w, d, hc, hr, crown_only=False):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=24, radius=1.0)
    n = 3.2
    for v in bm.verts:
        x, y, z = v.co
        r = math.hypot(x, y)
        if r > 1e-6:
            cx, cy = x / r, y / r
            k = (abs(cx) ** n + abs(cy) ** n) ** (-1 / n)  # superelipse: seção mais "quadrada"
        else:
            cx = cy = 0.0
            k = 1.0
        rho = r ** 0.55  # laterais cheias (formato barril)
        if z >= 0:
            sx, sy = w / 2, d / 2
            if kind == 'incisor':
                sy *= 1 - 0.72 * z ** 1.6
                sx *= 1 + 0.08 * z
            elif kind == 'canine':
                sx *= 1 - 0.32 * z ** 3
                sy *= 1 - 0.45 * z ** 2
            zz = hc * (z if z < 0.55 else 0.55 + (z - 0.55) * 0.55)
            if kind in ('molar', 'premolar') and z > 0.5:
                t = (z - 0.5) / 0.5
                zz += 0.22 * hc * t * ((cx * rho) ** 2 + (cy * rho) ** 2)  # cúspides e fossa central
            if kind == 'canine':
                zz += 0.10 * hc * z ** 4
            v.co = Vector((cx * rho * k * sx, cy * rho * k * sy, zz))
        else:
            t = -z
            if crown_only:
                v.co = Vector((cx * rho * k * w / 2, cy * rho * k * d / 2, -0.06 * t))
                continue
            taper = 1 - 0.68 * t ** 1.3
            v.co = Vector((cx * rho * k * w / 2 * taper, cy * rho * k * d / 2 * taper, -hr * t))
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    smooth(me)
    return me


TEETH = [  # nome, tipo, largura, profundidade, altura da coroa, raiz
    ('Incisivo_Central', 'incisor', 0.44, 0.30, 0.56, 0.62),
    ('Incisivo_Lateral', 'incisor', 0.36, 0.28, 0.50, 0.58),
    ('Canino', 'canine', 0.40, 0.38, 0.60, 0.72),
    ('Pre_Molar_1', 'premolar', 0.38, 0.46, 0.46, 0.60),
    ('Pre_Molar_2', 'premolar', 0.38, 0.48, 0.44, 0.60),
    ('Molar_1', 'molar', 0.58, 0.56, 0.42, 0.58),
    ('Molar_2', 'molar', 0.54, 0.54, 0.40, 0.55),
]
MOLAR_1 = TEETH[5]


def arch_samples(rx, ry, tmax=math.radians(88), n=400):
    pts = [Vector((rx * math.sin(tmax * i / n), -ry * math.cos(tmax * i / n), 0)) for i in range(n + 1)]
    cum = [0.0]
    for i in range(1, len(pts)):
        cum.append(cum[-1] + (pts[i] - pts[i - 1]).length)
    return pts, cum


def at_length(pts, cum, s):
    for i in range(1, len(cum)):
        if cum[i] >= s:
            f = (s - cum[i - 1]) / (cum[i] - cum[i - 1])
            return pts[i - 1].lerp(pts[i], f), (pts[i] - pts[i - 1]).normalized()
    return pts[-1], (pts[-1] - pts[-2]).normalized()


def build_arch(prefix, rx, ry, parent=None, mark_bad=False):
    pts, cum = arch_samples(rx, ry)
    placed = {}
    for side in (1, -1):
        s = 0.0
        for name, kind, w, d, hc, hr in TEETH:
            s += w / 2
            p, tan = at_length(pts, cum, s)
            s += w / 2 + 0.025
            p = Vector((p.x * side, p.y, 0))
            tan = Vector((tan.x, tan.y * side, 0))
            ang = math.atan2(tan.y, tan.x)
            oname = f"{prefix}_{name}_{'D' if side == 1 else 'E'}"
            bad = mark_bad and name == 'Molar_1' and side == 1
            if bad:
                oname = 'Dente_Comprometido'
            o = link(bpy.data.objects.new(oname, tooth_mesh(oname, kind, w, d, hc, hr)))
            o.data.materials.append(M_RUIM if bad else M_ESMALTE)
            o.location = p
            o.rotation_euler = (0, 0, ang)
            if parent:
                o.parent = parent
            placed[oname] = (p.copy(), ang)
    return placed


# ---------------------------------------------------------------- gengiva
GUM_HALF_W, GUM_HALF_H, GUM_ZC = 0.36, 0.52, -0.44  # topo da gengiva em z ~ +0.08


def build_gum(name, rx, ry, parent=None):
    pts, _ = arch_samples(rx, ry, tmax=math.radians(92), n=90)
    full = [Vector((-p.x, p.y, GUM_ZC)) for p in reversed(pts[1:])] + [Vector((p.x, p.y, GUM_ZC)) for p in pts]
    cu = bpy.data.curves.new(name, 'CURVE')
    cu.dimensions = '3D'
    sp = cu.splines.new('POLY')
    sp.points.add(len(full) - 1)
    for i, p in enumerate(full):
        sp.points[i].co = (p.x, p.y, p.z, 1)
    prof = bpy.data.curves.new(name + '_perfil', 'CURVE')
    prof.dimensions = '2D'
    ps = prof.splines.new('POLY')
    N = 28
    ps.points.add(N - 1)
    ps.use_cyclic_u = True
    for i in range(N):
        a = 2 * math.pi * i / N
        # superelipse: laterais mais retas, topo arredondado
        c, s_ = math.cos(a), math.sin(a)
        ps.points[i].co = (GUM_HALF_W * math.copysign(abs(c) ** 0.8, c), GUM_HALF_H * math.copysign(abs(s_) ** 0.9, s_), 0, 1)
    po = bpy.data.objects.new(name + '_perfil', prof)
    col.objects.link(po)
    cu.bevel_mode = 'OBJECT'
    cu.bevel_object = po
    cu.use_fill_caps = True
    tmp = link(bpy.data.objects.new(name + '_tmp', cu))
    bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(tmp.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    me.name = name
    bpy.data.objects.remove(tmp)
    bpy.data.objects.remove(po)
    bpy.data.curves.remove(cu)
    bpy.data.curves.remove(prof)
    g = link(bpy.data.objects.new(name, me))
    smooth(me)
    g.data.materials.append(M_GENGIVA)
    if parent:
        g.parent = parent
    return g


def boolean_cut(target, cutter):
    m = target.modifiers.new('Corte', 'BOOLEAN')
    m.operation = 'DIFFERENCE'
    m.solver = 'EXACT'
    m.object = cutter
    bpy.context.view_layer.objects.active = target
    for o in bpy.context.view_layer.objects:
        o.select_set(o == target)
    bpy.ops.object.modifier_apply(modifier=m.name)
    bpy.data.objects.remove(cutter, do_unlink=True)


# ---------------------------------------------------------------- arcadas
RX, RY = 2.2, 3.0
lower = build_arch('Inf', RX, RY, mark_bad=True)
gum_lo = build_gum('Gengiva_Inferior', RX, RY)

BITE_Z = 0.52  # altura da mordida (onde as coroas se encontram)
hinge = link(bpy.data.objects.new('Arcada_Superior', None))
hinge.empty_display_type = 'ARROWS'
hinge.location = (0, 1.4, BITE_Z)
up_root = link(bpy.data.objects.new('Arcada_Superior_Base', None))
up_root.parent = hinge
up_root.location = (0, -1.4, BITE_Z)
up_root.rotation_euler = (0, math.pi, 0)  # espelha em Z mantendo a frente
build_arch('Sup', RX * 1.05, RY * 1.05, parent=up_root)
build_gum('Gengiva_Superior', RX * 1.05, RY * 1.05, parent=up_root)

# ---------------------------------------------------------------- implante
site, site_ang = lower['Dente_Comprometido']
radial = Vector((site.x / RX ** 2, site.y / RY ** 2, 0)).normalized()  # normal da arcada (para fora)

# alvéolo + janela de corte frontal na gengiva (deixa ver o implante, como na referência)
bpy.ops.mesh.primitive_cylinder_add(radius=0.19, depth=1.15, location=(site.x, site.y, -0.275))
boolean_cut(gum_lo, bpy.context.active_object)
bpy.ops.mesh.primitive_cube_add(size=1, location=site + radial * 0.42 + Vector((0, 0, -0.5)))
box = bpy.context.active_object
box.scale = (0.72, 0.55, 1.3)
box.rotation_euler = (0, 0, site_ang)
boolean_cut(gum_lo, box)


def join(parts, name, material):
    bpy.ops.object.select_all(action='DESELECT')
    for p in parts:
        p.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    o = bpy.context.active_object
    o.name = o.data.name = name
    # leva a origem para (0,0,0) mantendo a geometria onde foi criada
    o.data.transform(Matrix.Translation(o.location))
    o.location = (0, 0, 0)
    o.data.materials.clear()
    o.data.materials.append(material)
    for c in list(o.users_collection):
        c.objects.unlink(o)
    col.objects.link(o)
    smooth(o.data)
    return o


def new_cyl(r1, r2, depth, z, verts=40):
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r1, radius2=r2, depth=depth, location=(0, 0, z))
    return bpy.context.active_object


def new_torus(R, r, z):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=40, minor_segments=10, location=(0, 0, z))
    return bpy.context.active_object


# Implante (pino de titânio rosqueado): de z=-0.78 até z=-0.04
parts = [new_cyl(0.07, 0.115, 0.62, -0.42), new_cyl(0.135, 0.135, 0.07, -0.075)]
for i in range(7):
    zt = -0.69 + i * 0.085
    parts.append(new_torus(0.085 + 0.006 * i + 0.022, 0.026, zt))
implante = join(parts, 'Implante', M_TITANIO)

# Pilar (abutment): cone metálico que sai do implante
parts = [new_cyl(0.12, 0.075, 0.30, 0.13), new_cyl(0.13, 0.12, 0.06, -0.01), new_cyl(0.04, 0.04, 0.32, 0.12, verts=6)]
pilar = join(parts, 'Pilar', M_TITANIO)

# Coroa nova: só a parte da coroa de um molar
_, kind, w, d, hc, hr = MOLAR_1
coroa = link(bpy.data.objects.new('Coroa', tooth_mesh('Coroa', kind, w, d, hc, hr, crown_only=True)))
coroa.data.materials.append(M_COROA)

for o in (implante, pilar, coroa):
    o.location = site
    o.rotation_euler = (0, 0, site_ang)

# ---------------------------------------------------------------- animação
bpy.context.preferences.edit.keyframe_new_interpolation_type = 'BEZIER'


def key(o, frame, loc=None, rot=None, scale=None):
    if loc is not None:
        o.location = loc
        o.keyframe_insert('location', frame=frame)
    if rot is not None:
        o.rotation_euler = rot
        o.keyframe_insert('rotation_euler', frame=frame)
    if scale is not None:
        o.scale = (scale,) * 3
        o.keyframe_insert('scale', frame=frame)


OPEN = math.radians(-26)
key(hinge, 1, rot=(0, 0, 0))
key(hinge, 30, rot=(0, 0, 0))
key(hinge, 70, rot=(OPEN, 0, 0))
key(hinge, 240, rot=(OPEN, 0, 0))

bad = bpy.data.objects['Dente_Comprometido']
up = Vector((0, 0, 1))
key(bad, 1, loc=site, rot=(0, 0, site_ang), scale=1)
key(bad, 100, loc=site, rot=(0, 0, site_ang), scale=1)
key(bad, 108, loc=site + up * 0.05, rot=(0.06, 0, site_ang))  # "solta" do alvéolo
key(bad, 126, loc=site + up * 2.2 + radial * 0.6, rot=(0.5, 0.2, site_ang + 0.4), scale=1)
key(bad, 130, loc=site + up * 2.6 + radial * 0.7, rot=(0.6, 0.25, site_ang + 0.5), scale=0.0001)

key(implante, 1, loc=site + up * 1.4, rot=(0, 0, site_ang), scale=0.0001)
key(implante, 129, loc=site + up * 1.4, rot=(0, 0, site_ang), scale=0.0001)
key(implante, 131, loc=site + up * 1.4, rot=(0, 0, site_ang), scale=1)
key(implante, 170, loc=site, rot=(0, 0, site_ang - 4 * math.pi), scale=1)

key(pilar, 1, loc=site + up * 1.2, scale=0.0001)
key(pilar, 169, loc=site + up * 1.2, scale=0.0001)
key(pilar, 171, loc=site + up * 1.2, scale=1)
key(pilar, 195, loc=site, scale=1)

key(coroa, 1, loc=site + up * 1.2, scale=0.0001)
key(coroa, 194, loc=site + up * 1.2, scale=0.0001)
key(coroa, 196, loc=site + up * 1.2, scale=1)
key(coroa, 222, loc=site + up * -0.01, scale=1)
key(coroa, 225, loc=site, scale=1)

scene.frame_set(1)
result = {
    'site': list(site),
    'site_ang': site_ang,
    'radial': list(radial),
    'objects': len(col.objects),
}
