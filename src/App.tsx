import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react'

type Certificate = { src: string; label: string }
type SkillLogoName = 'html5' | 'css3' | 'figma' | 'canva' | 'photoshop'
type Entry = { title: string; logo?: SkillLogoName; mark?: string; description: string; stack?: string[]; github?: string; demo?: string; projectLabel?: string; certificate?: Certificate }
const skills: Entry[] = [
  { title: 'HTML', logo: 'html5', description: 'I use HTML to give web pages a clear structure.' },
  { title: 'CSS', logo: 'css3', description: 'I use CSS to style pages and adapt layouts to different screen sizes.' },
  { title: 'JavaScript', description: 'I use JavaScript to add interactivity to web pages.' },
  { title: 'Figma', logo: 'figma', description: 'I use Figma to sketch layouts and prototype interfaces.' },
  { title: 'Canva', logo: 'canva', description: 'I use Canva to put together graphics and visual layouts.' },
  { title: 'Photoshop', logo: 'photoshop', description: 'I use Photoshop to edit photos and prepare images for designs.' },
]
const hackathons: Entry[] = [
  { title: 'Cyber Utsab', description: 'I worked on MediGuard at Cyber Utsab.', stack: ['MediGuard'], certificate: { src: '/certificates/cyber-utsab.webp', label: 'Certificate of participation' } },
  { title: 'Tech League', description: 'Our project was a website design aimed at helping control carbon emissions.', stack: ['Carbon emissions website design'], certificate: { src: '/certificates/tech-league.webp', label: 'Certificate of participation' } },
  { title: 'GodawariHacks 2.0', description: 'A hackathon I participated in.', certificate: { src: '/certificates/godawari-hacks.webp', label: 'Letter of appreciation' } },
  { title: 'SOSHackathon', description: 'Our team built Idea Hub at SOSHackathon on November 27–28.', stack: ['November 27–28', 'Idea Hub'], certificate: { src: '/certificates/sos-hackathon.webp', label: 'Certificate of participation' } },
]
const projects: Entry[] = [
  { title: 'Lekha', mark: 'LK', description: 'A concept for making suspicious messages easier to assess and report.', stack: ['React', 'FastAPI', 'Python'], demo: 'https://brisk-pixel-07121904.figma.site' },
  { title: 'MediGuard', mark: 'MG', description: 'A Cyber Utsab project for organizing personal health information in one clear interface.', stack: ['TypeScript', 'React', 'Python'], projectLabel: 'Cyber Utsab project' },
  { title: 'HackathonSOS', mark: 'SOS', description: 'A concept for helping hackathon teams coordinate work and get unstuck when time is short.', stack: ['React', 'TypeScript', 'CSS'] },
  { title: 'Sajha Sathi', mark: 'SS', description: 'A concept for mapping goals, milestones, and next steps with AI assistance.', stack: ['React', 'Python', 'AI'], demo: 'https://indigo-rigor-65975805.figma.site' },
  { title: 'Idea Hub', mark: 'IH', description: 'Built by my team, Controversial Coders, at SOSHackathon on November 27–28.', projectLabel: 'Team project' },
]
const orbits = [
  { id: 'skills', name: 'Skills', color: 'var(--color-orbit-skills)', items: skills, radius: 381, minor: 133, tilt: -0.31, depth: 124, speed: 0.155, phases: [3.1, 4.15, 5.2, 0.0, 1.05, 2.1] },
  { id: 'hackathons', name: 'Hackathons', color: 'var(--color-orbit-hackathons)', items: hackathons, radius: 473, minor: 183, tilt: 0.245, depth: 150, speed: -0.124, phases: [1.05, 2.62, 4.19, 5.76] },
  { id: 'projects', name: 'Projects', color: 'var(--color-orbit-projects)', items: projects, radius: 555, minor: 215, tilt: -0.115, depth: 188, speed: 0.099, phases: [2.42, 3.88, 5.78, 1.55, 4.85] },
] as const
const nav = ['Home', 'About', 'Skills', 'Hackathons', 'Projects', 'Contact']
const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/saur.abbhagat/' },
  { name: 'Facebook', href: 'https://www.facebook.com/share/1c5qThWGnU/?mibextid=wwXIfr' },
  { name: 'GitHub', href: 'https://github.com/saurab-dev' },
] as const

function SocialLogo({ name }: { name: (typeof socialLinks)[number]['name'] }) {
  const size = 'size-[18px] shrink-0'
  if (name === 'Instagram') return <svg aria-hidden="true" viewBox="0 0 24 24" className={`${size} text-[#a62c69] dark:text-[#ff9dce]`} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1.15" fill="currentColor" stroke="none"/>
  </svg>
  if (name === 'Facebook') return <svg aria-hidden="true" viewBox="0 0 16 16" className={`${size} text-[#0866d8] dark:text-[#9ecbff]`} fill="currentColor">
    <path d="M16 8.049C16 3.603 12.418 0 8 0S0 3.603 0 8.049C0 12.067 2.926 15.397 6.75 16v-5.625H4.719V8.049H6.75V6.276c0-2.017 1.194-3.131 3.022-3.131.875 0 1.791.157 1.791.157v1.981h-1.009c-.994 0-1.304.621-1.304 1.258v1.508h2.219l-.355 2.326H9.25V16C13.074 15.397 16 12.067 16 8.049Z"/>
  </svg>
  return <svg aria-hidden="true" viewBox="0 0 16 16" className={`${size} text-ink`} fill="currentColor">
    <path d="M8 0C3.58 0 0 3.582 0 8c0 3.54 2.292 6.533 5.47 7.59.4.074.546-.174.546-.385 0-.19-.007-.693-.01-1.36-2.225.483-2.695-1.073-2.695-1.073-.364-.924-.89-1.17-.89-1.17-.728-.498.055-.488.055-.488.805.056 1.228.826 1.228.826.714 1.223 1.873.87 2.33.665.072-.517.28-.87.508-1.07-1.776-.202-3.644-.888-3.644-3.953 0-.873.313-1.587.824-2.147-.083-.203-.357-1.016.079-2.117 0 0 .672-.215 2.2.82A7.65 7.65 0 0 1 8 3.87c.68.003 1.365.092 2.004.27 1.527-1.035 2.198-.82 2.198-.82.437 1.101.163 1.914.08 2.117.513.56.823 1.274.823 2.147 0 3.073-1.87 3.749-3.652 3.947.287.248.543.735.543 1.482 0 1.07-.01 1.932-.01 2.195 0 .213.144.462.55.384A8.012 8.012 0 0 0 16 8c0-4.418-3.582-8-8-8Z"/>
  </svg>
}

const glassMaterial = 'border border-white/85 bg-white/20 bg-[image:radial-gradient(ellipse_at_var(--glint-x,24%)_var(--glint-y,0%),#ffffffe8,transparent_68%),linear-gradient(148deg,#fff9_0%,var(--glass-tint,#d8e4fb55)_45%,#ffffff30_67%,#ffffffb8_100%)] backdrop-blur-[18px] backdrop-saturate-[170%] dark:border-[#bdcbff]/25 dark:bg-[#121a2c]/80 dark:bg-[image:radial-gradient(ellipse_at_var(--glint-x,24%)_var(--glint-y,0%),#d0dfff29,transparent_70%),linear-gradient(148deg,#8d9ed024_0%,var(--glass-night-tint,#344d7b54)_45%,#11162a36_72%,#9fafd529_100%)]'
const glass = `${glassMaterial} shadow-liquid`
const glassPanel = `${glassMaterial} shadow-liquid-panel`
const glassTouch = 'transition-[translate,scale,box-shadow,color] duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:shadow-liquid-active active:scale-[.97]'
const pill = `${glass} ${glassTouch} inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium hover:-translate-y-0.5 hover:text-[#303d61] dark:hover:text-white`
const eyebrow = 'font-mono text-sm uppercase tracking-[0.16em]'

function gloss(event: ReactPointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return
  const element = event.currentTarget
  const bounds = element.getBoundingClientRect()
  if (!bounds.width || !bounds.height) return
  element.style.setProperty('--glint-x', `${(event.clientX - bounds.left) / bounds.width * 100}%`)
  element.style.setProperty('--glint-y', `${(event.clientY - bounds.top) / bounds.height * 100}%`)
}

function createHarmonicPad() {
  const context = new AudioContext()
  const master = context.createGain()
  const filter = context.createBiquadFilter()
  master.gain.value = 0
  filter.type = 'lowpass'
  filter.frequency.value = 720
  filter.Q.value = .45
  filter.connect(master).connect(context.destination)

  // An open D add9 voicing, with slowly varying overtones and no sharp attacks.
  const partials = [
    { ratio: 1.5, gain: .058, pan: -.12, drift: .064 },
    { ratio: 2, gain: .081, pan: .1, drift: .082 },
    { ratio: 2.5, gain: .034, pan: -.46, drift: .104 },
    { ratio: 3, gain: .029, pan: .44, drift: .071 },
    { ratio: 4, gain: .014, pan: -.63, drift: .124 },
    { ratio: 4.5, gain: .010, pan: .61, drift: .092 },
  ]
  partials.forEach(({ ratio, gain, pan, drift }, i) => {
    const tone = context.createOscillator()
    const voice = context.createGain()
    const stereo = context.createStereoPanner()
    const pulse = context.createOscillator()
    const depth = context.createGain()
    tone.frequency.value = 73.416 * ratio
    tone.detune.value = i % 2 ? 2 : -2
    voice.gain.value = gain
    stereo.pan.value = pan
    pulse.frequency.value = drift
    depth.gain.value = gain * .25
    tone.connect(voice).connect(stereo).connect(filter)
    pulse.connect(depth).connect(voice.gain)
    tone.start()
    pulse.start()
  })
  return { context, master }
}

function AmbientSound() {
  const pad = useRef<ReturnType<typeof createHarmonicPad> | null>(null)
  const suspendTimer = useRef<number | undefined>(undefined)
  const [playing, setPlaying] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => () => {
    window.clearTimeout(suspendTimer.current)
    if (pad.current && pad.current.context.state !== 'closed') void pad.current.context.close().catch(() => {})
    pad.current = null
  }, [])

  async function toggle() {
    window.clearTimeout(suspendTimer.current)
    setFailed(false)
    if (playing && pad.current) {
      const { context, master } = pad.current
      master.gain.cancelScheduledValues(context.currentTime)
      master.gain.setTargetAtTime(0, context.currentTime, .10)
      setPlaying(false)
      suspendTimer.current = window.setTimeout(() => { void context.suspend().catch(() => {}) }, 650)
      return
    }
    setBusy(true)
    try {
      const engine = pad.current ?? (pad.current = createHarmonicPad())
      const { context, master } = engine
      await context.resume()
      if (pad.current !== engine) return
      if (context.state !== 'running') throw new Error('Audio is not available')
      master.gain.cancelScheduledValues(context.currentTime)
      master.gain.setTargetAtTime(.30, context.currentTime, .36)
      setPlaying(true)
    } catch {
      setPlaying(false)
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }

  return <div className="relative">
    <button type="button" aria-label="Ambient sound" aria-pressed={playing} aria-busy={busy} onClick={toggle} onPointerMove={gloss} disabled={busy} className={`${pill} gap-2 px-3.5 text-muted aria-pressed:shadow-liquid-active aria-pressed:[--glass-tint:#c8e5ebaa] dark:aria-pressed:[--glass-night-tint:#2d5d6d80]`}>
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 8h3l3-3v10l-3-3H3z"/>
        {playing ? <path d="M12 7a4 4 0 0 1 0 6m2.5-8a7 7 0 0 1 0 10"/> : <path d="m12 8 4 4m0-4-4 4"/>}
      </svg>
      <span className="max-[370px]:sr-only">{playing ? 'Sound on' : busy ? 'Starting' : 'Sound off'}</span>
    </button>
    {failed && <p role="status" className={`${glass} absolute top-full right-0 mt-2 w-max max-w-[75vw] rounded-xl px-3 py-2 text-sm text-ink`}>Sound couldn’t start. Try again.</p>}
  </div>
}

function ThemeSwitch({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  return <button type="button" onClick={onToggle} className={`${pill} h-11 w-11 shrink-0 !px-0 text-ink`} aria-label="Dark mode" aria-pressed={dark} title={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[19px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {dark
        ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19"/></>
        : <path d="M20.7 15.1A8.9 8.9 0 0 1 8.9 3.3 9 9 0 1 0 20.7 15.1Z"/>}
    </svg>
  </button>
}

function LiquidNav({ current }: { current: string }) {
  const navRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const container = navRef.current
    const selected = container?.querySelector<HTMLAnchorElement>('[aria-current="location"]')
    if (!container || !selected) return
    const align = () => {
      container.style.setProperty('--tab-x', `${selected.offsetLeft}px`)
      container.style.setProperty('--tab-w', `${selected.offsetWidth}px`)
    }
    align()
    const observer = new ResizeObserver(align)
    observer.observe(container)
    observer.observe(selected)
    return () => observer.disconnect()
  }, [current])
  return <nav ref={navRef} aria-label="Main navigation" onPointerMove={gloss} className={`${glassPanel} pointer-events-auto relative isolate mx-auto flex w-max max-w-full items-center gap-0.5 rounded-full p-1 sm:gap-1 lg:fixed lg:top-6 lg:left-1/2 lg:-translate-x-1/2`}>
    <span aria-hidden="true" className="pointer-events-none absolute inset-y-1 left-0 w-[var(--tab-w,0px)] translate-x-[var(--tab-x,0px)] rounded-full border border-white/90 bg-[linear-gradient(166deg,#ffffffed,#dfeaffd9_62%,#fffffff0)] shadow-liquid-active transition-[translate,width] duration-500 ease-[cubic-bezier(.22,1,.36,1)] dark:border-white/30 dark:bg-[linear-gradient(160deg,#53678d,#30466b_65%,#3d5179)]"/>
    {nav.map(name => {
      const id = name.toLowerCase()
      const selected = current === id
      return <a key={id} href={`#${id}`} aria-current={selected ? 'location' : undefined} className={`relative z-10 flex min-h-11 items-center rounded-full px-1.5 text-sm font-medium transition-colors max-[370px]:px-1 max-[345px]:px-0.5 sm:px-3 lg:px-4 ${selected ? 'text-[#182a49] dark:text-white' : 'text-muted hover:bg-white/50 hover:text-ink dark:hover:bg-white/10'}`}>{name}</a>
    })}
  </nav>
}

function GlassAtmosphere({ hero = false }: { hero?: boolean }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${hero
    ? 'bg-[radial-gradient(ellipse_at_36%_50%,#dbeeffbd,transparent_43%),radial-gradient(ellipse_at_67%_50%,#e5dcf5bd,transparent_45%),radial-gradient(ellipse_at_57%_78%,#fbe9dbb0,transparent_40%)] dark:bg-[radial-gradient(ellipse_at_34%_49%,#223d6aba,transparent_52%),radial-gradient(ellipse_at_67%_46%,#342653bc,transparent_51%),radial-gradient(ellipse_at_54%_78%,#53344583,transparent_43%)]'
    : 'bg-[radial-gradient(ellipse_50%_15%_at_76%_10%,#e3e9fbd9,transparent),radial-gradient(ellipse_57%_20%_at_1%_44%,#daedf5bd,transparent),radial-gradient(ellipse_52%_20%_at_100%_71%,#e9e0f6c2,transparent),radial-gradient(ellipse_50%_12%_at_64%_94%,#f9e7d6b0,transparent)] dark:bg-[radial-gradient(ellipse_55%_17%_at_80%_10%,#2239618f,transparent),radial-gradient(ellipse_57%_20%_at_1%_44%,#123b4a87,transparent),radial-gradient(ellipse_52%_20%_at_100%_71%,#3d2b5f99,transparent),radial-gradient(ellipse_50%_12%_at_64%_94%,#452d4d8c,transparent)]'}`}>
    {hero && <svg viewBox="0 0 1440 860" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" fill="none">
      <defs>
        <linearGradient id="glass-caustic" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#96c8e9" stopOpacity="0"/>
          <stop offset=".26" stopColor="#a9d8f0" stopOpacity=".62"/>
          <stop offset=".52" stopColor="#fff" stopOpacity=".96"/>
          <stop offset=".78" stopColor="#d4bdef" stopOpacity=".68"/>
          <stop offset="1" stopColor="#d4bdef" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d="M-120 560C228 524 346 251 711 252c334 0 429 282 844 204" stroke="url(#glass-caustic)" strokeWidth="51" opacity=".4" className="blur-lg"/>
      <path d="M-120 560C228 524 346 251 711 252c334 0 429 282 844 204" stroke="url(#glass-caustic)" strokeWidth="2" opacity=".55"/>
      <path d="M-80 692c360-17 413-174 719-125 306 48 474 120 856-65" stroke="url(#glass-caustic)" strokeWidth="26" opacity=".42" className="blur-md"/>
    </svg>}
  </div>
}

type Orbit = (typeof orbits)[number]
type Detail = { item: Entry; orbit: Orbit }
const TAU = Math.PI * 2
const compactOrbitWidth = .78
function position(o: Orbit, t: number) {
  const x = Math.cos(t) * o.radius
  const depth = Math.sin(t)
  const y = depth * o.minor
  const z = depth * o.depth
  const p = 940 / (940 - z)
  return { x: 480 + (x * Math.cos(o.tilt) - y * Math.sin(o.tilt)) * p, y: 174 + .72 * (320 + (x * Math.sin(o.tilt) + y * Math.cos(o.tilt)) * p), p, depth }
}
function softenEdge(offset: number, room: number) {
  const knee = Math.min(20, room)
  const straight = room - knee
  const distance = Math.abs(offset)
  if (distance <= straight || !knee) return Math.sign(offset) * Math.min(distance, room)
  return Math.sign(offset) * (room - knee * Math.exp(-(distance - straight) / knee))
}
function arc(o: Orbit, start: number, end: number) {
  return Array.from({ length: 101 }, (_, i) => {
    const { x, y } = position(o, start + (end - start) * i / 100)
    return `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`
  }).join(' ')
}
const stars = Array.from({ length: 142 }, (_, i) => ({
  x: ((i * 941.195 + i * i * 71.99) % 1440),
  y: ((i * 239.123 + i * i * 43.23) % 850),
  size: i % 13 === 0 ? 1.75 : i % 4 === 0 ? 1 : 0.58,
  opacity: .17 + (i % 11) * .047,
}))
function Starfield() {
  return <svg aria-hidden="true" viewBox="0 0 1440 850" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full">
    {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.size} fill={i % 4 === 0 ? '#ad815c' : '#8f9db4'} opacity={s.opacity}/>)}
    {[[307, 232], [1005, 155], [1143, 611], [605, 673], [833, 109], [478, 399], [1290, 235]].map(([x, y], i) => <path key={i} d={`M${x - 5} ${y}h10m-5-5v10`} stroke="#a78568" strokeWidth=".7" opacity=".55"/>)}
  </svg>
}

const swarmColors = ['#96654a', '#598c9e', '#8476a5', '#b59877']
function swarmSeed(i: number, salt: number) {
  const value = Math.sin(i * 78.233 + salt * 39.425) * 43758.5453
  return value - Math.floor(value)
}
const swarmParticles = Array.from({ length: 228 }, (_, i) => ({
  angle: swarmSeed(i, 1) * TAU,
  lane: swarmSeed(i, 2),
  spread: swarmSeed(i, 3),
  speed: swarmSeed(i, 4),
  size: swarmSeed(i, 5),
  color: swarmColors[i % swarmColors.length],
}))

function SwarmIntro({ paused }: { paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const elapsed = useRef(0)
  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    const hero = element?.closest('section')
    if (!element || !context || !hero) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const introDuration = 2500
    let width = 0, height = 0, last = 0, frame = 0, visible = true
    let cursor: { x: number; y: number } | null = null
    let influence = 0, pointerX = 0, pointerY = 0

    function draw(now: number) {
      frame = 0
      if (!context || !width || !height) return
      const moving = !paused && !motion.matches
      const dt = last ? Math.min(50, now - last) : 16
      last = now
      if (moving) elapsed.current = Math.min(introDuration, elapsed.current + dt)
      const progress = motion.matches ? 1 : elapsed.current / introDuration
      const gather = (1 - progress) ** 3
      const scale = width / 960
      context.clearRect(0, 0, width, height)
      if (moving && cursor) {
        const mix = 1 - Math.exp(-dt / 80)
        if (influence < .002) { pointerX = cursor.x; pointerY = cursor.y }
        pointerX += (cursor.x - pointerX) * mix
        pointerY += (cursor.y - pointerY) * mix
        influence += (1 - influence) * mix
      } else {
        influence = moving ? influence * Math.exp(-dt / 100) : 0
      }
      const count = width < 520 ? 128 : swarmParticles.length
      for (let i = 0; i < count; i++) {
        const p = swarmParticles[i]
        const angle = p.angle + gather * (1.1 + p.speed * 2.5) * (p.lane > .47 ? 1 : -1)
        const ring = (148 + 192 * p.lane + gather * (55 + p.spread * 155)) * scale
        let x = width / 2 + Math.cos(angle) * ring
        let y = height * .48 + (Math.sin(angle) * ring * .56 + Math.cos(angle) * ring * (.22 - p.lane * .4))
        const dx = x - pointerX, dy = y - pointerY
        const radius = 146 * scale + 22
        const pull = Math.max(0, 1 - Math.hypot(dx, dy) / radius) ** 2 * influence
        x += (dy * .50 + dx * .72) * pull
        y += (-dx * .50 + dy * .72) * pull
        const size = (.65 + p.size ** 3 * 1.65) * Math.max(.72, scale)
        context.globalAlpha = (.19 + p.size * .52) * (.68 + gather * .32 + pull * .5)
        context.fillStyle = p.color
        context.beginPath()
        context.arc(x, y, size, 0, TAU)
        context.fill()
        if (i % 7 === 0 && gather > .035) {
          context.globalAlpha *= .56
          context.strokeStyle = p.color
          context.lineWidth = size
          context.beginPath()
          context.moveTo(x, y)
          context.lineTo(x + Math.sin(angle) * gather * 23 * scale, y - Math.cos(angle) * gather * 12 * scale)
          context.stroke()
        }
      }
      context.globalAlpha = 1
      if (moving && visible && (progress < 1 || influence > .002 && (!cursor || Math.hypot(cursor.x - pointerX, cursor.y - pointerY) > .1 || influence < .998))) queue()
      else last = 0
    }
    function queue() { if (!frame) frame = requestAnimationFrame(draw) }
    function resize() {
      if (!element || !context) return
      const rect = element.getBoundingClientRect()
      const ratio = Math.min(2, window.devicePixelRatio || 1)
      width = rect.width
      height = rect.height
      element.width = Math.round(width * ratio)
      element.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      queue()
    }
    function track(event: PointerEvent) {
      if (!element || event.pointerType !== 'mouse' || paused || motion.matches) return
      const rect = element.getBoundingClientRect()
      cursor = { x: event.clientX - rect.left, y: event.clientY - rect.top }
      queue()
    }
    function reset() { cursor = null; queue() }
    const sizeObserver = new ResizeObserver(resize)
    const visibilityObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) queue() })
    sizeObserver.observe(element)
    visibilityObserver.observe(element)
    hero.addEventListener('pointermove', track)
    hero.addEventListener('pointerleave', reset)
    motion.addEventListener('change', reset)
    resize()
    return () => {
      cancelAnimationFrame(frame)
      sizeObserver.disconnect()
      visibilityObserver.disconnect()
      hero.removeEventListener('pointermove', track)
      hero.removeEventListener('pointerleave', reset)
      motion.removeEventListener('change', reset)
    }
  }, [paused])
  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] h-full w-full"/>
}

function Tracks({ front, active }: { front: boolean; active: string | null }) {
  return <svg aria-hidden="true" viewBox="0 0 960 660" preserveAspectRatio="none" className={`pointer-events-none absolute inset-0 h-full w-full scale-x-(--orbit-width) overflow-visible ${front ? 'z-[25]' : 'z-0'}`}>
    <defs>
      {orbits.map(o => <linearGradient key={o.id} id={`beam-${o.id}-${front}`} x1="0%" y1="0%" x2="100%" y2="90%">
        <stop stopColor={o.color} stopOpacity=".34"/><stop offset=".2" stopColor="#fff" stopOpacity=".96"/><stop offset=".36" stopColor={o.color} stopOpacity=".56"/><stop offset=".65" stopColor="#fff" stopOpacity=".98"/><stop offset=".86" stopColor={o.color} stopOpacity=".65"/><stop offset="1" stopColor={o.color} stopOpacity=".36"/>
      </linearGradient>)}
      {!front && <radialGradient id="plinth"><stop stopColor="#e9a564" stopOpacity=".21"/><stop offset="1" stopColor="#e9a564" stopOpacity="0"/></radialGradient>}
    </defs>
    {!front && <g fill="none">
      <circle cx="480" cy="320" r="239" stroke="#cba987" opacity=".13" strokeDasharray="2 8"/>
      <circle cx="480" cy="320" r="255" stroke="#cba987" opacity=".16" strokeDasharray="1 5"/>
      <path d="M480 51v38m0 465v38M211 320h38m463 0h38" stroke="#e1b889" opacity=".32"/>
      <ellipse cx="480" cy="550" rx="322" ry="68" fill="url(#plinth)"/>
      {[126, 185, 246, 310].map((r, i) => <ellipse key={r} cx="480" cy="553" rx={r} ry={r * .153} stroke="#f2b471" strokeWidth=".8" opacity={.26 - i * .044} strokeDasharray={i === 3 ? '3 7' : undefined}/>)}
    </g>}
    {orbits.map(o => {
      const d = arc(o, front ? 0 : Math.PI, front ? Math.PI : TAU)
      return <g key={o.id} opacity={active && active !== o.id ? .35 : 1} className="transition-opacity duration-500">
        <path d={d} fill="none" stroke={o.color} strokeWidth={front ? 25 : 20} opacity={front ? '.23' : '.19'} style={{ filter: 'blur(13px)' }}/>
        <path d={d} fill="none" stroke={o.color} strokeWidth={front ? '5.5' : '4'} opacity={front ? '.24' : '.16'}/>
        <path d={d} fill="none" stroke="#fff" strokeWidth={front ? '3.5' : '2.8'} opacity={front ? '.75' : '.54'}/>
        <path d={d} fill="none" stroke={`url(#beam-${o.id}-${front})`} strokeWidth={front ? '1.8' : '1.25'}/>
        {[.17, .36, .71, .89].map((f, i) => {
          const p = position(o, (front ? 0 : Math.PI) + f * Math.PI)
          return <g key={f}><circle cx={p.x} cy={p.y} r={i === 2 ? 5 : 2.5} fill={o.color} opacity=".43" style={{ filter: 'blur(3px)' }}/><circle cx={p.x} cy={p.y} r={i === 2 ? 2.25 : 1.15} fill={o.color}/></g>
        })}
      </g>
    })}
  </svg>
}

const orbitBadge = 'absolute top-0 left-0 flex min-h-11 -translate-x-1/2 -translate-y-1/2 items-center rounded-full border border-white/85 bg-[#f4f6ff] bg-[linear-gradient(148deg,#fff,var(--badge-tint))] px-2.5 text-sm leading-none whitespace-nowrap shadow-liquid lg:min-h-14 lg:px-4 dark:border-[#bdcbff]/25 dark:bg-[#151e33] dark:bg-[linear-gradient(148deg,var(--badge-night-tint),#151e33)]'

function OrbitLabel({ item }: { item: Entry }) {
  return <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
    {item.logo && <SkillLogo name={item.logo} compact/>}
    {item.title}
  </span>
}

function Scene({ paused, setDetail, active, setActive }: { paused: boolean; setDetail: (d: Detail) => void; active: string | null; setActive: (id: string | null) => void }) {
  const scene = useRef<HTMLDivElement>(null)
  const nodes = useRef<(HTMLButtonElement | null)[][]>([[], [], []])
  const foreground = useRef<(HTMLSpanElement | null)[][]>([[], [], []])
  const elapsed = useRef(0)
  const separation = useRef(new WeakMap<HTMLButtonElement, number>())
  const hover = useRef(false)
  const touchPress = useRef<number | null>(null)
  const [portraitFailed, setPortraitFailed] = useState(false)
  useLayoutEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const desktop = window.matchMedia('(min-width: 64rem)')
    let frame = 0
    let last = 0
    let width = 0
    let height = 0
    let edge = 0
    let visible = true
    const sizes = new Map<HTMLButtonElement, { width: number; height: number }>()
    const measure = () => {
      const area = scene.current
      if (!area) return
      width = area.clientWidth
      height = area.clientHeight
      edge = Math.max(0, ((area.closest('section')?.clientWidth ?? width) - width) / 2 - 22)
      nodes.current.flat().forEach(node => {
        if (node) sizes.set(node, { width: node.offsetWidth, height: node.offsetHeight })
      })
    }
    const resize = new ResizeObserver(() => {
      measure()
      queue()
    })
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) queue()
    })
    if (scene.current) resize.observe(scene.current)
    if (scene.current) visibility.observe(scene.current)
    nodes.current.flat().forEach(node => { if (node) resize.observe(node) })
    measure()
    function queue() { if (!frame && visible) frame = requestAnimationFrame(tick) }
    const tick = (time: number) => {
      frame = 0
      if (!visible) { last = 0; return }
      const narrow = !desktop.matches
      const focused = document.activeElement
      const dt = last ? Math.min(time - last, 48) / 1000 : 0
      if (!motion.matches && !paused && !hover.current && touchPress.current === null && !(scene.current?.contains(focused) && focused?.matches(':focus-visible'))) {
        elapsed.current += dt
      }
      last = time
      const badges: { node: HTMLButtonElement; overlay: HTMLSpanElement | null; depth: number; x: number; y: number; naturalY: number; scale: number; halfWidth: number; halfHeight: number }[] = []
      // Reserve a full-width band above the badges for the portrait's head.
      const safeTop = height * (narrow ? .29 : .33)
      const limitY = (y: number, halfHeight: number) => Math.min(height - halfHeight - 4, Math.max(safeTop + halfHeight + 5, y))
      orbits.forEach((o, i) => o.items.forEach((_, j) => {
        const node = nodes.current[i][j]
        if (!node || !width || !height) return
        const p = position(o, o.phases[j] + elapsed.current * o.speed)
        const scale = narrow ? 1 + .045 * (p.depth + 1) : Math.max(.82, Math.min(1.17, p.p))
        const size = sizes.get(node)
        const halfWidth = (size?.width ?? 112) * scale / 2
        const halfHeight = (size?.height ?? 56) * scale / 2
        const inset = narrow ? 8 : -edge
        const projectedX = (p.x / 960 - .5) * width * (narrow ? compactOrbitWidth : 1)
        const x = width / 2 + softenEdge(projectedX, Math.max(0, width / 2 - inset - halfWidth))
        const y = limitY(p.y * height / 660, halfHeight)
        badges.push({ node, overlay: foreground.current[i][j], depth: p.depth, x, y, naturalY: y, scale, halfWidth, halfHeight })
      }))
      // Ease labels apart before they cross; never swap their offsets in a single frame.
      const clearance = narrow ? 88 : 44
      const boundedY = (y: number, badge: (typeof badges)[number]) =>
        limitY(Math.min(badge.naturalY + clearance, Math.max(badge.naturalY - clearance, y)), badge.halfHeight)
      for (let pass = 0; pass < (narrow ? 8 : 4); pass++) {
        badges.forEach((a, i) => {
          for (let j = i + 1; j < badges.length; j++) {
            const b = badges[j]
            const proximity = Math.min(1, (a.halfWidth + b.halfWidth + 22 - Math.abs(a.x - b.x)) / 18)
            if (proximity <= 0) continue
            const overlap = a.halfHeight + b.halfHeight + 8 - Math.abs(a.y - b.y)
            if (overlap <= 0) continue
            const push = overlap / 2 * proximity * Math.tanh((b.naturalY - a.naturalY + 5) / 7)
            a.y = boundedY(a.y - push, a)
            b.y = boundedY(b.y + push, b)
          }
        })
      }
      const easing = 1 - Math.exp(-dt * 11)
      badges.forEach(({ node, overlay, depth, x, y, naturalY, scale, halfHeight }) => {
        const target = y - naturalY
        const previous = separation.current.get(node) ?? target
        const offset = dt ? previous + (target - previous) * easing : previous
        const safeY = limitY(naturalY + offset, halfHeight)
        separation.current.set(node, safeY - naturalY)
        const transform = `translate3d(${x.toFixed(2)}px,${safeY.toFixed(2)}px,0) scale(${scale.toFixed(4)})`
        node.style.transform = transform
        // Ease in a foreground copy at the sides of the ring so the portrait never pops over a badge.
        const blend = Math.max(0, Math.min(1, (depth + .14) / .28))
        node.style.setProperty('--badge-layer', blend === 1 ? '30' : '10')
        if (overlay) {
          const crossing = blend > 0 && blend < 1
          overlay.hidden = !crossing
          if (crossing) {
            overlay.style.transform = transform
            overlay.style.opacity = (blend * blend * (3 - 2 * blend)).toFixed(4)
          }
        }
      })
      if (!paused) queue()
    }
    tick(performance.now())
    return () => { cancelAnimationFrame(frame); resize.disconnect(); visibility.disconnect() }
  }, [paused])
  function releaseTouch(event: ReactPointerEvent<HTMLButtonElement>) {
    if (touchPress.current === event.pointerId) touchPress.current = null
  }
  return <div ref={scene} className="pointer-events-none relative h-[clamp(590px,78svh,690px)] w-full [--orbit-width:var(--compact-orbit-width)] lg:absolute lg:left-1/2 lg:top-1/2 lg:aspect-[960/660] lg:h-auto lg:w-[min(73.7vw,1090px)] lg:-translate-1/2 lg:[--orbit-width:1]" style={{ '--compact-orbit-width': compactOrbitWidth } as CSSProperties}>
    <div className="absolute inset-[4%_3%_2%] bg-[radial-gradient(ellipse_at_43%_43%,#bbdce44f,transparent_50%),radial-gradient(ellipse_at_57%_58%,#cab9e458,transparent_53%),radial-gradient(ellipse_at_50%_69%,#f3d4ab4f,transparent_50%)] dark:bg-[radial-gradient(ellipse_at_43%_43%,#568dc543,transparent_50%),radial-gradient(ellipse_at_57%_58%,#8867c850,transparent_53%),radial-gradient(ellipse_at_50%_69%,#cc94713a,transparent_50%)]"/>
    <Tracks front={false} active={active}/>
    <SwarmIntro paused={paused}/>
    <div className="absolute left-1/2 top-[44%] z-20 h-[58%] w-[min(53%,320px)] -translate-1/2 [mask-image:linear-gradient(#000_0%,#000_82%,transparent_100%)] lg:top-[9%] lg:h-[80%] lg:w-[32%] lg:translate-y-0">
      {portraitFailed ? <div className={`${glass} grid h-[70%] place-content-center rounded-full text-center text-sm text-muted`}>Portrait unavailable</div> : <img src="/portrait.webp" fetchPriority="high" alt="Saurab Bhagat wearing sunglasses and a dark green sweater" onError={() => setPortraitFailed(true)} className="w-full max-w-none object-contain max-lg:h-full dark:drop-shadow-[0_0_14px_#b2c4ff37]"/>}
    </div>
    <Tracks front active={active}/>
    {orbits.map((o, i) => (
      <div key={o.id} style={{ '--badge-tint': `color-mix(in srgb, ${o.color} 16%, #f4f6ff)`, '--badge-night-tint': `color-mix(in srgb, ${o.color} 18%, #19243d)` } as CSSProperties}>
        {o.items.map((item, j) => (
          <div key={item.title}>
            <button ref={node => { nodes.current[i][j] = node }} type="button" onPointerEnter={event => { if (event.pointerType === 'mouse') { hover.current = true; setActive(o.id) } }} onPointerLeave={event => { if (event.pointerType === 'mouse') { hover.current = false; setActive(null) } }} onPointerDown={event => { if (event.pointerType !== 'mouse') touchPress.current = event.pointerId }} onPointerUp={releaseTouch} onPointerCancel={releaseTouch} onLostPointerCapture={releaseTouch} onFocus={event => { if (event.currentTarget.matches(':focus-visible')) setActive(o.id) }} onBlur={() => setActive(null)} onClick={() => setDetail({ item, orbit: o })} className={`${orbitBadge} group pointer-events-auto z-(--badge-layer) touch-manipulation will-change-transform transition-shadow duration-300 hover:shadow-liquid-active focus-visible:z-40 focus-visible:shadow-liquid-active`}>
              <OrbitLabel item={item}/>
              {o.id === 'projects' && <span className={`${glassPanel} invisible absolute top-full left-1/2 mt-2 hidden w-52 -translate-x-1/2 rounded-2xl p-2.5 text-left whitespace-normal group-hover:visible group-focus-visible:visible lg:block`}><ProjectArt item={item} /><span className="mt-2 block leading-snug">{item.description}</span></span>}
            </button>
            <span ref={node => { foreground.current[i][j] = node }} hidden aria-hidden="true" className={`${orbitBadge} pointer-events-none z-30` }>
              <OrbitLabel item={item}/>
            </span>
          </div>
        ))}
      </div>
    ))}
  </div>
}

function SkillLogo({ name, compact = false }: { name: SkillLogoName; compact?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  const size = compact ? 16 : 24
  return <img src={`${import.meta.env.BASE_URL}skill-logos/${name}.svg`} alt="" width={size} height={size} onError={() => setFailed(true)} className="shrink-0 object-contain"/>
}

function ProjectArt({ item }: { item: Entry }) {
  const n = projects.indexOf(item)
  const color = ['#16685d', '#285f9c', '#965221', '#64458c', '#963c5e'][n] ?? '#64458c'
  const nightColor = ['#8ce9d4', '#a5d0ff', '#ffd0a1', '#dabfff', '#ffaac9'][n] ?? '#dabfff'
  return <svg role="img" aria-label={`${item.title} abstract concept preview`} viewBox="0 0 480 230" className="block w-full rounded-[18px] border border-white/90 bg-[linear-gradient(145deg,#ffffffe8,color-mix(in_srgb,currentColor_11%,#f6f8ff)_52%,#ffffffb0)] text-[var(--art-light)] shadow-[inset_0_1px_2px_#fff,0_0_0_1px_#40578020] dark:border-divider dark:bg-[linear-gradient(145deg,#11182c,color-mix(in_srgb,currentColor_17%,#15203a)_52%,#11162a)] dark:text-[var(--art-dark)] dark:shadow-[inset_0_1px_2px_#d0dfff30]" style={{ '--art-light': color, '--art-dark': nightColor } as CSSProperties}>
    <path d="M0 30h480M0 80h480M0 130h480M0 180h480M40 0v230M90 0v230M140 0v230M190 0v230M240 0v230M290 0v230M340 0v230M390 0v230M440 0v230" stroke="currentColor" opacity=".12"/>
    <circle cx="241" cy="115" r="76" fill="currentColor" opacity=".09"/>
    <circle cx="241" cy="115" r="85" fill="none" stroke="currentColor" opacity=".55" strokeDasharray="1 7"/>
    {n === 0 ? <><path d="M242 58 286 76v40c0 26-21 47-44 57-24-10-44-31-44-57V76Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="m222 114 14 14 27-33" stroke="currentColor" fill="none" strokeWidth="2"/></>
      : n === 1 ? <path d="M161 116h43l16-27 21 53 18-43 14 17h47" stroke="currentColor" fill="none" strokeWidth="2"/>
      : n === 2 ? <><path d="m241 59 55 31v53l-55 30-55-30V90Z m-55 31 55 31 55-31m-55 31v52" stroke="currentColor" fill="none" strokeWidth="2"/><circle cx="241" cy="121" r="6" fill="currentColor"/></>
      : n === 3 ? <><path d="M214 154q-48-50 12-77t52 44q-2 31-31 29" stroke="currentColor" fill="none" strokeWidth="2" strokeDasharray="6 5"/><circle cx="214" cy="154" r="5" fill="currentColor"/><circle cx="247" cy="150" r="8" fill="currentColor"/><circle cx="247" cy="150" r="16" fill="none" stroke="currentColor"/></>
      : <><path d="M241 115 241 65m0 50 49-17m-49 17 31 41m-31-41-31 41m31-41-49-17" fill="none" stroke="currentColor" strokeWidth="1.6"/>{[[241, 65], [290, 98], [272, 156], [210, 156], [192, 98]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill="currentColor"/>)}<circle cx="241" cy="115" r="12" fill="currentColor"/></>}
    <text x="461" y="208" textAnchor="end" fontSize="16" fill="currentColor" fontFamily="monospace">{item.mark} / {(item.projectLabel ?? 'Concept').toUpperCase()}</text>
  </svg>
}

const certificateFormats = ['application/pdf', 'image/png', 'image/jpeg', 'image/webp']

type CertificateView = { src: string; title: string; pdf?: boolean }

function CertificateFile({ src, title, pdf }: CertificateView) {
  const [failed, setFailed] = useState(false)
  return <div role="region" aria-label="Certificate scan" tabIndex={0} className="min-h-0 flex-1 overflow-auto overscroll-contain bg-slate-100 p-2.5 outline-offset-[-3px] sm:p-5 dark:bg-[#101526]">
    {pdf
      ? <object data={src} type="application/pdf" aria-label={title} className="block h-full min-h-60 w-full rounded-lg bg-white">
          <p className="p-4 text-sm text-slate-700">This browser can’t show the PDF here. <a href={src} download="certificate.pdf" className="underline">Download the PDF</a>.</p>
        </object>
      : failed
        ? <p role="status" className="p-4 text-sm text-muted">The full-size scan couldn’t load.</p>
        : <img src={src} alt={title} onError={() => setFailed(true)} className="mx-auto block h-auto w-full rounded-lg bg-white"/>}
  </div>
}

function CertificateSlot({ title, published, file, onChange, onView }: { title: string; published?: Certificate; file: File | null; onChange: (file: File | null) => void; onView: (view: CertificateView, opener: HTMLButtonElement) => void }) {
  const input = useRef<HTMLInputElement>(null)
  const [error, setError] = useState('')
  const [preview, setPreview] = useState<{ file: File; url: string } | null>(null)
  const [failedPreview, setFailedPreview] = useState('')
  useEffect(() => {
    if (!file) return
    const url = URL.createObjectURL(file)
    setPreview({ file, url })
    return () => URL.revokeObjectURL(url)
  }, [file])
  const url = file && preview?.file === file ? preview.url : null
  if (published) return <section aria-labelledby="certificate-title" className={`${glass} mt-6 rounded-[24px] p-4 sm:p-5`}>
    <h3 id="certificate-title" className="text-lg font-semibold">{published.label}</h3>
    {failedPreview === published.src
      ? <p role="status" className="mt-3 text-sm text-muted">The scan preview couldn’t load. Try opening the full-size scan.</p>
      : <img src={published.src} alt={`${published.label} awarded to Saurab Bhagat for ${title}`} onError={() => setFailedPreview(published.src)} className="mt-3 max-h-80 w-full rounded-xl border border-slate-900/12 bg-white object-contain"/>}
    <button type="button" className={`${pill} mt-4`} onClick={event => onView({ src: published.src, title: `${title} — ${published.label}` }, event.currentTarget)}>Open full-size scan</button>
  </section>
  return <section aria-labelledby="certificate-title" className={`${glass} mt-6 rounded-[24px] p-4 sm:p-5`}>
    <h3 id="certificate-title" className="text-lg font-semibold">Certificate</h3>
    <p className="mt-1 text-sm text-muted">Choose a PDF, PNG, JPG, or WebP up to 10 MB. Previews stay in this tab and aren’t published.</p>
    {file && <p role="status" className="mt-3 text-sm font-medium break-all text-ink">{file.name}</p>}
    {url && file?.type.startsWith('image/') && (failedPreview === url
      ? <p role="status" className="mt-3 text-sm text-muted">Couldn’t display this image. Try opening the certificate or choosing another file.</p>
      : <img src={url} alt={`Certificate preview for ${title}`} onError={() => setFailedPreview(url)} className="mt-3 max-h-64 w-full rounded-xl border border-slate-900/12 bg-white object-contain"/>)}
    <input ref={input} hidden type="file" accept={certificateFormats.join(',')} onChange={event => {
      const selected = event.currentTarget.files?.[0]
      event.currentTarget.value = ''
      if (!selected) return
      if (!certificateFormats.includes(selected.type)) { setError('Choose a PDF, PNG, JPG, or WebP file.'); return }
      if (selected.size > 10 * 1024 * 1024) { setError('Choose a file that is 10 MB or smaller.'); return }
      setError('')
      onChange(selected)
    }}/>
    {error && <p role="alert" className="mt-3 text-sm font-medium text-red-800 dark:text-red-200">{error}</p>}
    <div className="mt-4 flex flex-wrap gap-2">
      <button type="button" className={pill} onClick={() => input.current?.click()}>{file ? 'Replace certificate' : 'Add certificate'}</button>
      {url && <button type="button" className={pill} onClick={event => onView({ src: url, title: `${title} — Certificate`, pdf: file?.type === 'application/pdf' }, event.currentTarget)}>Open certificate</button>}
      {file && <button type="button" className={pill} onClick={() => { setError(''); onChange(null) }}>Remove</button>}
    </div>
  </section>
}

function DetailDialog({ detail, close, certificate, onCertificateChange }: { detail: Detail | null; close: () => void; certificate: File | null; onCertificateChange: (file: File | null) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const viewerCloseButton = useRef<HTMLButtonElement>(null)
  const viewerOpener = useRef<HTMLButtonElement | null>(null)
  const [view, setView] = useState<CertificateView | null>(null)
  useEffect(() => {
    if (view) viewerCloseButton.current?.focus()
    else if (viewerOpener.current) {
      viewerOpener.current.focus()
      viewerOpener.current = null
    }
  }, [view])
  useEffect(() => {
    if (!detail || !dialog.current) return
    const el = dialog.current
    const previous = document.activeElement
    el.showModal()
    closeButton.current?.focus()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      el.close()
      document.body.style.overflow = overflow
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true })
    }
  }, [detail])
  function dismiss() { if (view) setView(null); else close() }
  return <dialog ref={dialog} aria-labelledby={view ? 'certificate-view-title' : 'detail-title'} onCancel={e => { e.preventDefault(); dismiss() }} onClick={e => { if (e.target === e.currentTarget) dismiss() }} className={`${glassPanel} fixed inset-0 z-[70] m-auto rounded-[30px] p-0 text-ink [--glass-tint:#edf1ffd5] [--glass-night-tint:#242e4ebf] backdrop:bg-slate-900/25 backdrop:backdrop-blur-md dark:backdrop:bg-black/50 ${view ? 'h-[92dvh] max-h-[92dvh] w-[min(96vw,1080px)] overflow-hidden' : 'max-h-[88dvh] w-[min(92vw,580px)] overflow-auto'}`}>
    {view && <div className="flex h-full min-h-0 flex-col">
      <header className={`${glass} relative z-10 flex shrink-0 items-center justify-between gap-3 px-4 py-2.5 sm:px-6`}>
        <h3 id="certificate-view-title" className="text-base font-semibold">{view.title}</h3>
        <button ref={viewerCloseButton} type="button" className={`${pill} shrink-0 font-semibold [--glass-tint:#b9c9edbf]`} onClick={dismiss}>Close</button>
      </header>
      <CertificateFile key={view.src} {...view}/>
    </div>}
    {detail && <div hidden={!!view} className="p-6 sm:p-8">
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className={eyebrow} style={{ color: detail.orbit.color }}>{detail.orbit.name} / Details</span>
        <button ref={closeButton} aria-label="Close details" className={pill} onClick={close}>Close</button>
      </div>
      {detail.orbit.id === 'projects' && <ProjectArt item={detail.item}/>}
      <h2 id="detail-title" className="mt-4 text-3xl font-semibold">{detail.item.title}</h2>
      <p className="mt-3 text-base leading-relaxed text-muted">{detail.item.description}</p>
      {detail.item.stack && <div className="mt-5 flex flex-wrap gap-2">{detail.item.stack.map(s => <span className={`${glass} rounded-full px-3 py-1 text-sm`} key={s}>{s}</span>)}</div>}
      {detail.orbit.id === 'hackathons' && <CertificateSlot key={detail.item.title} title={detail.item.title} published={detail.item.certificate} file={certificate} onChange={onCertificateChange} onView={(data, opener) => { viewerOpener.current = opener; setView(data) }}/>}
      {detail.orbit.id === 'projects' && <div className="mt-6 flex flex-wrap gap-2">
        {([{ name: 'GitHub', url: detail.item.github }, { name: 'Live demo', url: detail.item.demo }] as const).map(link => link.url ? <a key={link.name} href={link.url} target="_blank" rel="noreferrer" className={pill}>{link.name}</a> : <span key={link.name} className="inline-flex items-center rounded-full border border-divider px-3 py-2 text-sm text-muted">{link.name} not yet added</span>)}
      </div>}
    </div>}
  </dialog>
}

function SectionHeading({ label, title, children }: { label: string; title: string; children?: React.ReactNode }) {
  return <div className="mb-8 max-w-2xl sm:mb-10">
    <p className={`${eyebrow} mb-3 text-warm`}>{label}</p>
    <h2 className="text-4xl leading-[1.04] font-semibold tracking-[-0.065em] sm:text-6xl">{title}</h2>
    {children && <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{children}</p>}
  </div>
}

export default function App() {
  const [current, setCurrent] = useState('home')
  const [active, setActive] = useState<string | null>(null)
  const [detail, setDetail] = useState<Detail | null>(null)
  const [certificates, setCertificates] = useState<Record<string, File | null>>({})
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)
  const [themeChoice, setThemeChoice] = useState<'light' | 'dark' | null>(null)
  const theme = themeChoice ?? (systemDark ? 'dark' : 'light')
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [motionPreference, setMotionPreference] = useState<'continuous' | 'still'>('continuous')
  const paused = reducedMotion || motionPreference === 'still'
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const sync = () => setSystemDark(query.matches)
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#090c17' : '#ffffff')
  }, [theme])
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => setReducedMotion(query.matches)
    query.addEventListener('change', change)
    const update = () => {
      const target = window.innerHeight * .37
      let visible = 'home'
      document.querySelectorAll<HTMLElement>('main section[id]').forEach(section => {
        if (section.getBoundingClientRect().top <= target) visible = section.id
      })
      if (Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2) visible = 'contact'
      setCurrent(visible)
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => { query.removeEventListener('change', change); window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  return <div className="min-h-screen overflow-x-clip bg-canvas text-ink">
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center gap-1 px-2 pt-2 lg:flex-row lg:justify-between lg:px-[4.15vw] lg:pt-6">
      <a href="#home" className={`${pill} pointer-events-auto self-start px-4 text-base font-semibold tracking-tight lg:self-auto`} aria-label="Saurab Bhagat — Home">
        Saurab Bhagat
      </a>
      <LiquidNav current={current}/>
      <div className="pointer-events-auto absolute top-2 right-2 flex items-center gap-2 lg:static">
        <AmbientSound/>
        <ThemeSwitch dark={theme === 'dark'} onToggle={() => setThemeChoice(theme === 'dark' ? 'light' : 'dark')}/>
      </div>
    </header>
    <main>
      <section id="home" aria-labelledby="portfolio-title" className="relative isolate flex min-h-[max(500px,80svh)] flex-col overflow-hidden border-b border-divider bg-canvas lg:block lg:min-h-[max(755px,100svh)]">
        <h1 id="portfolio-title" className="sr-only">Saurab Bhagat — Developer Portfolio</h1>
        <GlassAtmosphere hero/>
        <Starfield/>
        <div className="relative mt-[108px] flex-1 lg:absolute lg:inset-0 lg:mt-0">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[47%] -translate-1/2 text-[min(23vw,22.5rem)] leading-none font-bold tracking-[-.085em] whitespace-nowrap text-black select-none dark:text-[#909ec3]">SAURAB</div>
          <Scene paused={paused || !!detail} setDetail={setDetail} active={active} setActive={setActive}/>
        </div>
        <div className="relative z-[36] mx-6 flex min-h-[65px] items-center justify-center gap-3 border-t border-divider sm:mx-10 lg:absolute lg:inset-x-[4.15vw] lg:bottom-0 lg:mx-0 lg:mt-8 lg:justify-between">
          <span className="hidden font-mono text-xs tracking-[.13em] text-muted lg:block">ORBITAL SYSTEM</span>
          <a href="#about" className={`${pill} ${eyebrow} text-muted lg:absolute lg:left-1/2 lg:-translate-x-1/2`}>Scroll to explore</a>
        </div>
      </section>
      <div className="relative isolate">
      <GlassAtmosphere/>
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-[4.15vw]">
        <section id="about" className="scroll-mt-24 border-b border-divider py-18 sm:py-24">
          <div onPointerMove={gloss} className={`${glassPanel} rounded-[36px] p-7 [--glass-tint:#dce7ff70] [--glass-night-tint:#29416c85] sm:p-12`}>
            <SectionHeading label="About me" title="Curiosity is my starting point.">I’m a creative developer interested in technology, AI, and interactive digital experiences. I like taking ideas from a rough sketch to something you can actually use, explore, and learn from.</SectionHeading>
            <blockquote className="mb-8 max-w-2xl border-l-2 border-warm/65 pl-4 text-xl leading-snug font-medium tracking-tight text-warm sm:pl-6 sm:text-2xl">
              <p>I break design rules because following them makes everything look the same.</p>
            </blockquote>
            <div className="flex flex-wrap gap-3"><a href="#projects" className={pill}>View Projects</a><a href="#contact" className={pill}>Contact Me</a></div>
          </div>
        </section>
        <section id="skills" className="scroll-mt-24 border-b border-divider py-18 sm:py-24">
          <SectionHeading label="Skills" title="My web and design toolkit.">Select a skill or tool to see how I use it.</SectionHeading>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {skills.map(item => <button key={item.title} onPointerMove={gloss} className={`${glass} ${glassTouch} flex min-h-[66px] flex-col items-center justify-center gap-1.5 rounded-[23px] p-3 text-center text-sm font-semibold [--glass-tint:#d6edef95] [--glass-night-tint:#25506492] hover:text-orbit-skills sm:px-4`} onClick={() => setDetail({ orbit: orbits[0], item })}>
              {item.logo && <SkillLogo name={item.logo}/>}
              {item.title}
            </button>)}
          </div>
        </section>
        <section id="hackathons" className="scroll-mt-24 border-b border-divider py-18 sm:py-24">
          <SectionHeading label="Hackathons" title="Building against the clock.">Open an event to see its details and any available certificate.</SectionHeading>
          <ol className="space-y-4 border-l border-orbit-hackathons/35 pl-5 sm:pl-8">
            {hackathons.map(item => <li key={item.title} className="relative"><span className="absolute top-7 -left-[25px] size-[9px] rounded-full bg-orbit-hackathons sm:-left-[37px]"/><button onPointerMove={gloss} onClick={() => setDetail({ orbit: orbits[1], item })} className={`${glass} ${glassTouch} block w-full rounded-[24px] p-4 text-left [--glass-tint:#f0e1d47a] [--glass-night-tint:#57405482] sm:p-5`}><span className="block text-lg font-medium">{item.title}</span><span className="text-sm text-muted">{[...(item.stack ?? []), item.certificate?.label].filter(Boolean).join(' · ')}</span></button></li>)}
          </ol>
        </section>
        <section id="projects" className="scroll-mt-24 border-b border-divider py-18 sm:py-24">
          <SectionHeading label="Projects" title="Selected builds.">Select a project to see its preview, details, and any available links.</SectionHeading>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map(item => <button key={item.title} onPointerMove={gloss} onClick={() => setDetail({ orbit: orbits[2], item })} className={`${glassPanel} ${glassTouch} rounded-[29px] p-3 text-left [--glass-tint:#e5ddf67a] [--glass-night-tint:#47386791] hover:-translate-y-1 sm:p-4`}>
              <ProjectArt item={item}/>
              <div className="px-2 pt-4 pb-2"><div className={`${eyebrow} mb-1 text-orbit-projects`}>{item.projectLabel ?? 'Concept'}</div><h3 className="text-2xl font-semibold tracking-tight">{item.title}</h3><p className="mt-1 text-sm text-muted">{item.description}</p></div>
            </button>)}
          </div>
        </section>
        <section id="contact" className="scroll-mt-24 py-18 sm:py-24">
          <div onPointerMove={gloss} className={`${glassPanel} rounded-[36px] p-7 [--glass-tint:#f0e2f384] [--glass-night-tint:#56355d89] sm:p-12`}>
            <SectionHeading label="Contact" title="Saurab Bhagat">I’m interested in creative projects, collaborative builds, and conversations about what comes next.</SectionHeading>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ name, href }) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" className={pill}><SocialLogo name={name}/>{name}</a>)}
            </div>
          </div>
        </section>
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-divider py-6 text-sm text-muted">
          <span>© Saurab Bhagat</span>
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex flex-wrap items-center gap-2">Motion
              <select className={`${pill} disabled:cursor-default`} disabled={reducedMotion} value={paused ? 'still' : 'continuous'} onChange={event => setMotionPreference(event.currentTarget.value === 'still' ? 'still' : 'continuous')}>
                <option value="continuous">Continuous</option>
                <option value="still">{reducedMotion ? 'Still (system setting)' : 'Still'}</option>
              </select>
            </label>
            <a href="#home" className={pill}>Back to orbit</a>
          </div>
        </footer>
      </div>
      </div>
    </main>
    <DetailDialog detail={detail} close={() => { setDetail(null); setActive(null) }} certificate={detail ? certificates[detail.item.title] ?? null : null} onCertificateChange={file => {
      if (detail?.orbit.id === 'hackathons') setCertificates(previous => ({ ...previous, [detail.item.title]: file }))
    }}/>
  </div>
}
