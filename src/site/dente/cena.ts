import * as THREE from 'three'
import { ParametricGeometry } from 'three/examples/jsm/geometries/ParametricGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/**
 * Molar em 3D feito por código (sem arquivo para baixar): esmalte, dentina, polpa e raízes
 * em camadas, para mostrar onde age cada tratamento. A rolagem gira o dente e troca a camada.
 */

const liso = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** Superfície da coroa: parede lateral (v até 0,72) e face de mastigação com quatro cúspides. */
function pontoCoroa(u: number, v: number, alvo: THREE.Vector3) {
  const th = u * Math.PI * 2
  const lobos = 1 + 0.035 * Math.cos(4 * th)
  let r: number
  let y: number
  if (v <= 0.72) {
    const t = v / 0.72
    y = t * 0.95
    r = t < 0.45 ? 0.78 + 0.22 * Math.sin((t / 0.45) * (Math.PI / 2)) : 1 - 0.07 * ((t - 0.45) / 0.55) ** 2
    r *= lobos
  } else {
    const s = (v - 0.72) / 0.28
    const rn = 1 - s
    r = 0.93 * rn * lobos
    let cuspides = 0
    for (let k = 0; k < 4; k++) {
      const c = Math.PI / 4 + (k * Math.PI) / 2
      const d = Math.atan2(Math.sin(th - c), Math.cos(th - c))
      cuspides += Math.exp(-(d * d) / 0.3)
    }
    cuspides *= 0.3 * Math.exp(-((rn - 0.52) ** 2) / 0.09)
    const fossa = 0.14 * Math.exp(-(rn * rn) / 0.05)
    y = 0.95 + 0.16 * Math.sin(s * (Math.PI / 2)) + (cuspides - fossa) * liso(0, 0.35, s)
  }
  alvo.set(Math.cos(th) * r * 1.12, y, Math.sin(th) * r * 0.95)
}

const coroa = () => new ParametricGeometry(pontoCoroa, 96, 64)

/** Raiz afinando até a ponta, levemente curvada para o centro. */
function raiz(lado: number, grossura = 1) {
  const pts: THREE.Vector2[] = []
  const n = 28
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const y = 0.15 - t * 1.85
    const r = (0.4 * (1 - t) ** 0.75 + 0.03) * grossura * (t > 0.96 ? Math.sqrt((1 - t) / 0.04) : 1)
    pts.push(new THREE.Vector2(Math.max(0.001, r), y))
  }
  const g = new THREE.LatheGeometry(pts, 48)
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i)
    const t = (0.15 - y) / 1.85
    pos.setX(i, pos.getX(i) * 1.05 + lado * (0.36 + 0.1 * Math.sin(t * Math.PI * 0.9) - 0.12 * t * t))
  }
  g.computeVertexNormals()
  return g
}

function tronco(grossura = 1) {
  const pts = [
    new THREE.Vector2(0.001, 0.25),
    new THREE.Vector2(0.76 * grossura, 0.25),
    new THREE.Vector2(0.75 * grossura, 0.02),
    new THREE.Vector2(0.66 * grossura, -0.3),
    new THREE.Vector2(0.5 * grossura, -0.45),
    new THREE.Vector2(0.001, -0.5),
  ]
  const g = new THREE.LatheGeometry(pts, 64)
  g.scale(1.12, 1, 0.95)
  g.computeVertexNormals()
  return g
}

type Camada = { mat: THREE.MeshPhysicalMaterial; meshes: THREE.Mesh[] }

export type Cena = {
  definir: (p: number) => void
  ajustar: () => void
  destruir: () => void
}

export function criarCena(canvas: HTMLCanvasElement): Cena {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const cena = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const ambiente = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  cena.environment = ambiente

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50)
  camera.position.set(0, 0.6, 9.6)
  camera.lookAt(0, -0.15, 0)

  const chave = new THREE.DirectionalLight('#fff4e6', 1.6)
  chave.position.set(3, 5, 4)
  const contra = new THREE.DirectionalLight('#9fc4ff', 2.2)
  contra.position.set(-4, 2, -5)
  cena.add(chave, contra)

  const material = (cor: string, aspereza: number, extra: THREE.MeshPhysicalMaterialParameters = {}) =>
    new THREE.MeshPhysicalMaterial({ color: cor, roughness: aspereza, transparent: true, ...extra })

  const esmalte: Camada = {
    mat: material('#f5f1ea', 0.22, { clearcoat: 0.9, clearcoatRoughness: 0.18, sheen: 0.4, sheenColor: new THREE.Color('#ffffff') }),
    meshes: [],
  }
  const dentina: Camada = { mat: material('#e6cf9c', 0.42), meshes: [] }
  const raizes: Camada = { mat: material('#e1cb98', 0.5, { emissive: new THREE.Color('#c9a45c'), emissiveIntensity: 0 }), meshes: [] }
  const polpa: Camada = { mat: material('#c4475a', 0.45, { emissive: new THREE.Color('#5c0f22'), emissiveIntensity: 0.5 }), meshes: [] }

  const dente = new THREE.Group()
  const add = (c: Camada, g: THREE.BufferGeometry, ordem: number, f?: (m: THREE.Mesh) => void) => {
    const m = new THREE.Mesh(g, c.mat)
    m.renderOrder = ordem
    f?.(m)
    c.meshes.push(m)
    dente.add(m)
  }

  add(esmalte, coroa(), 3)
  add(dentina, coroa(), 2, (m) => {
    m.scale.set(0.84, 0.86, 0.84)
    m.position.y = 0.05
  })
  add(raizes, tronco(), 2)
  add(raizes, raiz(-1), 2)
  add(raizes, raiz(1), 2)
  add(polpa, coroa(), 1, (m) => {
    m.scale.set(0.42, 0.5, 0.42)
    m.position.y = 0.08
  })
  add(polpa, tronco(0.32), 1)
  add(polpa, raiz(-1, 0.28), 1)
  add(polpa, raiz(1, 0.28), 1)

  dente.position.y = 0.2
  cena.add(dente)

  const opacidade = (c: Camada, o: number) => {
    c.mat.opacity = o
    c.mat.depthWrite = o > 0.95
    c.mat.visible = o > 0.01
  }

  let ultimo = -1
  const definir = (p: number) => {
    if (Math.abs(p - ultimo) < 0.0005) return
    ultimo = p
    dente.rotation.y = 0.5 + p * Math.PI * 1.75
    dente.rotation.x = 0.55 - 0.42 * liso(0, 0.45, p)
    // 0–0,25 esmalte · 0,25–0,5 dentina · 0,5–0,75 polpa · 0,75–1 raiz
    opacidade(esmalte, 1 - 0.88 * liso(0.2, 0.3, p) + 0.12 * liso(0.78, 0.9, p))
    opacidade(dentina, 1 - 0.82 * liso(0.45, 0.55, p) + 0.12 * liso(0.78, 0.9, p))
    opacidade(raizes, 1 - 0.8 * liso(0.45, 0.55, p) + 0.8 * liso(0.72, 0.82, p))
    opacidade(polpa, liso(0.4, 0.5, p) * (1 - liso(0.75, 0.85, p)))
    raizes.mat.emissiveIntensity = 0.35 * liso(0.75, 0.85, p)
    renderer.render(cena, camera)
  }

  const ajustar = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // em tela estreita afasta a câmera para o dente caber inteiro
    camera.position.z = w / h < 0.8 ? 12.5 : 9.6
    camera.updateProjectionMatrix()
    ultimo = -1
  }

  const destruir = () => {
    dente.traverse((o) => (o as THREE.Mesh).geometry?.dispose())
    ;[esmalte, dentina, raizes, polpa].forEach((c) => c.mat.dispose())
    ambiente.dispose()
    pmrem.dispose()
    renderer.dispose()
  }

  ajustar()
  definir(0)
  return { definir, ajustar, destruir }
}
