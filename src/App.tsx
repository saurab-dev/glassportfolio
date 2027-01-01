import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react'

type IconName = 'orbit' | 'code' | 'trophy' | 'layers' | 'arrow' | 'down' | 'download' | 'pause' | 'play' | 'close' | 'mail' | 'github' | 'spark'
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    orbit: <><ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(-36 12 12)"/><circle cx="12" cy="12" r="7"/><circle cx="19.5" cy="6.1" r="1.4" fill="currentColor" stroke="none"/></>,
    code: <><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/></>,
    trophy: <><path d="M8 3h8v6a4 4 0 0 1-8 0V3Zm0 2H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 2v6m-4 2h8"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></>,
    arrow: <path d="M6 18 18 6M8 6h10v10"/>,
    down: <path d="M12 4v16m-5-5 5 5 5-5"/>,
    download: <path d="M12 3v12m-4-4 4 4 4-4M5 17v4h14v-4"/>,
    pause: <path d="M9 5v14m6-14v14"/>,
    play: <path d="m9 5 10 7-10 7V5Z"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></>,
    github: <path d="M9 19c-4 1-4-2-6-2m12 4v-3.5a3 3 0 0 0-.8-2.3c2.6-.3 5.3-1.3 5.3-5.8a4.5 4.5 0 0 0-1.2-3.1 4 4 0 0 0-.1-3S17.2 3 15 4.5a12 12 0 0 0-6 0C6.8 3 5.8 3.3 5.8 3.3a4 4 0 0 0-.1 3 4.5 4.5 0 0 0-1.2 3.1c0 4.5 2.7 5.5 5.3 5.8a3 3 0 0 0-.8 2.3V21"/>,
    spark: <path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z"/>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

type Entry = { title: string; mark?: string; description: string; stack?: string[]; github?: string; demo?: string }
const skills: Entry[] = [
  { title: 'Python', mark: 'Py', description: 'A tool I reach for when prototyping ideas, working with data, and building AI-assisted workflows.' },
  { title: 'TypeScript', mark: 'TS', description: 'I use type safety to make frontends easier to refactor and to catch mismatches between the UI and its data.' },
  { title: 'React', mark: '⚛', description: 'My toolkit for turning interaction ideas into reusable components and responsive interfaces.' },
  { title: 'FastAPI', mark: 'ϟ', description: 'A lightweight way to connect Python services to the web with typed requests and documented endpoints.' },
  { title: 'AI Development', mark: '✧', description: 'I’m interested in making AI useful through clear interfaces, thoughtful workflows, and honest feedback.' },
  { title: 'Three.js', mark: '◇', description: 'A playground for exploring 3D scenes, lighting, spatial interactions, and dimensional interfaces.' },
  { title: 'Git', mark: '⌘', description: 'Version control for trying ideas, tracking decisions, and collaborating without losing the thread.' },
  { title: 'CSS', mark: '#', description: 'I use CSS to shape layouts, visual materials, and motion that adapts across screens.' },
  { title: 'HTML', mark: '<>', description: 'The semantic foundation for interfaces that work with keyboards, screen readers, and the wider web.' },
  { title: 'JavaScript', mark: 'JS', description: 'The language I use to turn static ideas into working interactions, prototypes, and web experiences.' },
]
const hackathons: Entry[] = [
  { title: 'Hackathon Name', mark: '01', description: 'A space for the problem the team tackled, the project we shipped, and what I contributed under the clock.', stack: ['Year TBD', 'Achievement TBD', 'Role TBD'] },
  { title: 'Project Name', mark: '02', description: 'A space for the demo, technologies used, and lessons from building with a team.', stack: ['Year TBD', 'Team TBD', 'Technologies TBD'] },
]
const projects: Entry[] = [
  { title: 'SCAMTRACE', mark: 'ST', description: 'A concept for making suspicious messages easier to assess and report.', stack: ['React', 'FastAPI', 'Python'] },
  { title: 'MediGuard', mark: 'MG', description: 'A concept for organizing personal health information in one clear interface.', stack: ['TypeScript', 'React', 'Python'] },
  { title: 'HackathonSOS', mark: 'SOS', description: 'A concept for helping hackathon teams coordinate work and get unstuck when time is short.', stack: ['React', 'TypeScript', 'CSS'] },
  { title: 'Life Map AI', mark: 'LM', description: 'A concept for mapping goals, milestones, and next steps with AI assistance.', stack: ['React', 'Python', 'AI'] },
]
const orbits = [
  { id: 'skills', name: 'Skills', label: 'Technical toolkit', color: '#8cdeec', icon: 'code', items: skills, radius: 291, minor: 99, tilt: -0.31, depth: 124, speed: 0.086, phases: [3.1, 3.61, 4.17, 5.13, 5.77, 0.12, 0.74, 1.39, 1.98, 2.53] },
  { id: 'hackathons', name: 'Hackathons', label: 'Teams & milestones', color: '#ffc083', icon: 'trophy', items: hackathons, radius: 365, minor: 147, tilt: 0.245, depth: 150, speed: -0.069, phases: [0.65, 4.25] },
  { id: 'projects', name: 'Projects', label: 'Selected builds', color: '#d3bbff', icon: 'layers', items: projects, radius: 431, minor: 178, tilt: -0.115, depth: 188, speed: 0.055, phases: [2.42, 3.88, 5.78, 1.55] },
] as const
const nav = ['Home', 'About', 'Skills', 'Hackathons', 'Projects', 'Contact']
const glass = 'border border-white/18 bg-[linear-gradient(155deg,#ffffff17,transparent_46%),linear-gradient(0deg,#141318a6,#1c192097)] shadow-[inset_0_1px_1px_#ffffff21,0_12px_30px_#0005] backdrop-blur-xl'
const pill = `${glass} inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium transition hover:-translate-y-0.5 hover:border-[#f4c38f]/65 hover:text-[#ffdbb1]`
const eyebrow = 'font-mono text-sm uppercase tracking-[0.16em]'

type Orbit = (typeof orbits)[number]
type Detail = { item: Entry; orbit: Orbit }
const TAU = Math.PI * 2
function position(o: Orbit, t: number) {
  const x = Math.cos(t) * o.radius
  const y = Math.sin(t) * o.minor
  const z = Math.sin(t) * o.depth
  const p = 940 / (940 - z)
  return { x: 480 + (x * Math.cos(o.tilt) - y * Math.sin(o.tilt)) * p, y: 320 + (x * Math.sin(o.tilt) + y * Math.cos(o.tilt)) * p, z, p }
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
    {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.size} fill={i % 4 === 0 ? '#ffc085' : '#d5e7fb'} opacity={s.opacity}/>)}
    {[[307, 232], [1005, 155], [1143, 611], [605, 673], [833, 109], [478, 399], [1290, 235]].map(([x, y], i) => <path key={i} d={`M${x - 5} ${y}h10m-5-5v10`} stroke="#ffd9ae" strokeWidth=".7" opacity=".55"/>)}
  </svg>
}
function Tracks({ front, active }: { front: boolean; active: string | null }) {
  return <svg aria-hidden="true" viewBox="0 0 960 660" className={`pointer-events-none absolute inset-0 h-full w-full ${front ? 'z-[25]' : 'z-0'}`}>
    <defs>
      {orbits.map(o => <linearGradient key={o.id} id={`beam-${o.id}-${front}`} x1="0%" y1="0%" x2="100%" y2="90%">
        <stop stopColor={o.color} stopOpacity=".22"/><stop offset=".22" stopColor={o.color} stopOpacity=".85"/><stop offset=".52" stopColor={o.color} stopOpacity={front ? '.42' : '.12'}/><stop offset=".8" stopColor="#fff3dd" stopOpacity=".95"/><stop offset="1" stopColor={o.color} stopOpacity=".35"/>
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
        <path d={d} fill="none" stroke={o.color} strokeWidth={front ? 11 : 7} opacity=".19" style={{ filter: 'blur(6px)' }}/>
        <path d={d} fill="none" stroke={o.color} strokeWidth="3.5" opacity={front ? '.20' : '.15'}/>
        <path d={d} fill="none" stroke={`url(#beam-${o.id}-${front})`} strokeWidth={front ? '1.5' : '1.05'}/>
        {[.17, .36, .71, .89].map((f, i) => {
          const p = position(o, (front ? 0 : Math.PI) + f * Math.PI)
          return <g key={f}><circle cx={p.x} cy={p.y} r={i === 2 ? 5 : 2.5} fill={o.color} opacity=".43" style={{ filter: 'blur(3px)' }}/><circle cx={p.x} cy={p.y} r={i === 2 ? 2.25 : 1.15} fill={o.color}/></g>
        })}
      </g>
    })}
  </svg>
}

function Scene({ paused, setDetail, active, setActive }: { paused: boolean; setDetail: (d: Detail) => void; active: string | null; setActive: (id: string | null) => void }) {
  const scene = useRef<HTMLDivElement>(null)
  const nodes = useRef<(HTMLButtonElement | null)[][]>([[], [], []])
  const elapsed = useRef(0)
  const hover = useRef(false)
  const [portraitFailed, setPortraitFailed] = useState(false)
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const compact = window.matchMedia('(max-width: 1023px)')
    let frame = 0
    let last = 0
    const tick = (time: number) => {
      if (!motion.matches && !compact.matches && !paused && !hover.current && !scene.current?.contains(document.activeElement)) {
        elapsed.current += last ? Math.min(time - last, 40) / 1000 : 0
      }
      last = time
      orbits.forEach((o, i) => o.items.forEach((_, j) => {
        const node = nodes.current[i][j]
        if (!node) return
        const p = position(o, o.phases[j] + elapsed.current * o.speed)
        node.style.left = `${p.x / 9.6}%`
        node.style.top = `${p.y / 6.6}%`
        node.style.zIndex = String(p.z >= 0 ? 26 + Math.round(p.z / 32) : 2 + Math.round((p.z + 188) / 36))
        node.style.setProperty('--node-scale', String(Math.max(.82, Math.min(1.17, p.p))))
        node.style.setProperty('--node-opacity', p.z < 0 ? '.86' : '1')
      }))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [paused])
  return <div ref={scene} className="pointer-events-none absolute left-1/2 top-[25px] aspect-[960/660] w-[min(102%,1040px)] -translate-x-1/2 sm:top-[5px] lg:top-1/2 lg:w-[min(73.7vw,1090px)] lg:-translate-y-1/2" style={{ translate: 'var(--px, 0px) var(--py, 0px)' }}>
    <div className="absolute inset-[8%_17%_7%] bg-[radial-gradient(ellipse_at_53%_48%,#b97a4a34,transparent_67%)]"/>
    <Tracks front={false} active={active}/>
    <div className="absolute left-1/2 top-[12%] z-20 h-[75%] w-[28.7%] -translate-x-[49%] [mask-image:linear-gradient(#000_0%,#000_73%,transparent_100%)] lg:w-[28%]">
      {portraitFailed ? <div className="grid h-[70%] place-content-center rounded-full border border-white/20 bg-[#252025] text-center text-sm text-[#f4c38f]">Portrait unavailable</div> : <img src="/portrait.webp" fetchPriority="high" alt="Developer wearing sunglasses and a dark green sweater" onError={() => setPortraitFailed(true)} className="w-full max-w-none drop-shadow-[0_0_22px_#edb57d55]"/>}
    </div>
    <Tracks front active={active}/>
    {orbits.map((o, i) => o.items.map((item, j) => {
      const p = position(o, o.phases[j])
      return <button key={item.title} ref={node => { nodes.current[i][j] = node }} type="button" onPointerEnter={() => { hover.current = true; setActive(o.id) }} onPointerLeave={() => { hover.current = false; setActive(null) }} onFocus={() => setActive(o.id)} onBlur={() => setActive(null)} onClick={() => setDetail({ item, orbit: o })} className={`${glass} group pointer-events-auto absolute hidden min-h-[48px] -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-xl px-2.5 text-[14px] leading-none transition-[border-color,box-shadow,opacity] hover:border-[var(--accent)] hover:shadow-[0_0_24px_color-mix(in_srgb,var(--accent),transparent_70%)] focus-visible:border-[var(--accent)] lg:flex`} style={{ '--accent': o.color, left: `${p.x / 9.6}%`, top: `${p.y / 6.6}%`, scale: 'var(--node-scale, 1)', opacity: active && active !== o.id ? .65 : 'var(--node-opacity, 1)' } as CSSProperties}>
        <span className="grid size-[24px] place-items-center rounded-[6px] bg-white/8 font-mono text-sm text-[var(--accent)]">{o.id === 'hackathons' ? <Icon name="trophy" size={15}/> : o.id === 'projects' ? <Icon name="layers" size={15}/> : item.mark}</span>
        <span>{item.title}</span>
        {o.id === 'projects' && <span className={`${glass} invisible absolute top-full left-1/2 mt-2 w-48 -translate-x-1/2 rounded-xl p-2 text-left whitespace-normal group-hover:visible group-focus-visible:visible`}><ProjectArt item={item} /><span className="mt-2 block leading-snug">{item.description}</span></span>}
      </button>
    }))}
  </div>
}

function ProjectArt({ item }: { item: Entry }) {
  const n = projects.indexOf(item)
  const color = ['#87e8d8', '#86bcff', '#ffc17e', '#d9abff'][n] ?? '#d9abff'
  return <svg role="img" aria-label={`${item.title} abstract concept preview`} viewBox="0 0 480 230" className="block w-full rounded-xl border border-white/10 bg-[#0c0c13]" style={{ color }}>
    <path d="M0 30h480M0 80h480M0 130h480M0 180h480M40 0v230M90 0v230M140 0v230M190 0v230M240 0v230M290 0v230M340 0v230M390 0v230M440 0v230" stroke="currentColor" opacity=".12"/>
    <circle cx="241" cy="115" r="76" fill="currentColor" opacity=".09"/>
    <circle cx="241" cy="115" r="85" fill="none" stroke="currentColor" opacity=".55" strokeDasharray="1 7"/>
    {n === 0 ? <><path d="M242 58 286 76v40c0 26-21 47-44 57-24-10-44-31-44-57V76Z" fill="none" stroke="currentColor" strokeWidth="2"/><path d="m222 114 14 14 27-33" stroke="currentColor" fill="none" strokeWidth="2"/></>
      : n === 1 ? <path d="M161 116h43l16-27 21 53 18-43 14 17h47" stroke="currentColor" fill="none" strokeWidth="2"/>
      : n === 2 ? <><path d="m241 59 55 31v53l-55 30-55-30V90Z m-55 31 55 31 55-31m-55 31v52" stroke="currentColor" fill="none" strokeWidth="2"/><circle cx="241" cy="121" r="6" fill="currentColor"/></>
      : <><path d="M214 154q-48-50 12-77t52 44q-2 31-31 29" stroke="currentColor" fill="none" strokeWidth="2" strokeDasharray="6 5"/><circle cx="214" cy="154" r="5" fill="currentColor"/><circle cx="247" cy="150" r="8" fill="currentColor"/><circle cx="247" cy="150" r="16" fill="none" stroke="currentColor"/></>}
    <text x="19" y="29" fontSize="16" fill="currentColor" fontFamily="monospace">FIG. 0{n + 1}</text>
    <text x="461" y="208" textAnchor="end" fontSize="16" fill="currentColor" fontFamily="monospace">{item.mark} / CONCEPT</text>
  </svg>
}

function DetailDialog({ detail, close }: { detail: Detail | null; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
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
  return <dialog ref={dialog} aria-labelledby="detail-title" onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }} className={`${glass} fixed inset-0 m-auto max-h-[88dvh] w-[min(92vw,580px)] overflow-auto rounded-3xl p-0 text-[#f6f0e7] backdrop:bg-black/72 backdrop:backdrop-blur-sm`}>
    {detail && <div className="p-6 sm:p-8">
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className={eyebrow} style={{ color: detail.orbit.color }}>{detail.orbit.name} / Details</span>
        <button ref={closeButton} aria-label="Close details" className={`${glass} grid size-11 shrink-0 place-content-center rounded-full`} onClick={close}><Icon name="close"/></button>
      </div>
      {detail.orbit.id === 'projects' && <ProjectArt item={detail.item}/>}
      <h2 id="detail-title" className="mt-4 text-3xl font-semibold">{detail.item.title}</h2>
      <p className="mt-3 text-base leading-relaxed text-[#d3c9c1]">{detail.item.description}</p>
      {detail.item.stack && <div className="mt-5 flex flex-wrap gap-2">{detail.item.stack.map(s => <span className="rounded-full border border-white/20 bg-white/6 px-3 py-1 text-sm" key={s}>{s}</span>)}</div>}
      {detail.orbit.id === 'projects' && <div className="mt-6 flex flex-wrap gap-2">
        {([{ name: 'GitHub', url: detail.item.github, icon: 'github' }, { name: 'Live demo', url: detail.item.demo, icon: 'arrow' }] as const).map(link => link.url ? <a key={link.name} href={link.url} target="_blank" rel="noreferrer" className={pill}><Icon name={link.icon} size={16}/>{link.name}</a> : <span key={link.name} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-sm text-[#d3c9c1]"><Icon name={link.icon} size={16}/>{link.name} not yet added</span>)}
      </div>}
    </div>}
  </dialog>
}

function SectionHeading({ num, label, title, children }: { num: string; label: string; title: string; children?: React.ReactNode }) {
  return <div className="mb-8 max-w-2xl sm:mb-10">
    <p className={`${eyebrow} mb-3 text-[#efb984]`}>{num} <span className="mx-2 text-[#a59185]">/</span> {label}</p>
    <h2 className="text-4xl leading-[1.04] font-semibold tracking-[-0.065em] sm:text-6xl">{title}</h2>
    {children && <p className="mt-4 max-w-xl text-base leading-relaxed text-[#c9c0bb]">{children}</p>}
  </div>
}

export default function App() {
  const [current, setCurrent] = useState('home')
  const [active, setActive] = useState<string | null>(null)
  const [detail, setDetail] = useState<Detail | null>(null)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [reduced, setReduced] = useState(paused)
  const stage = useRef<HTMLElement>(null)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => { setReduced(query.matches); setPaused(query.matches) }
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
  function parallax(event: ReactPointerEvent<HTMLElement>) {
    if (paused || event.pointerType !== 'mouse') return
    const el = event.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty('--px', `${((event.clientX - r.left) / r.width - .5) * 17}px`)
    el.style.setProperty('--py', `${((event.clientY - r.top) / r.height - .5) * 12}px`)
  }
  return <div className="min-h-screen overflow-x-clip bg-[#09090c] text-[#f6f0e7]">
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 pt-4 sm:px-9 sm:pt-6 lg:px-[4.15vw]">
      <a href="#home" className="pointer-events-auto hidden min-h-11 items-center gap-2.5 text-sm font-semibold tracking-[.19em] sm:inline-flex" aria-label="Orbital home">
        <span className={`${glass} grid size-10 place-content-center rounded-full text-[#ffcc98]`}><Icon name="orbit" size={21}/></span> ORBITAL<span className="-ml-2 text-[#efb984]">.</span>
      </a>
      <nav aria-label="Main navigation" className={`${glass} pointer-events-auto mx-auto flex w-max max-w-full items-center gap-0.5 rounded-full p-1 sm:fixed sm:top-6 sm:left-1/2 sm:-translate-x-1/2 sm:gap-1`}>
        {nav.map(name => { const id = name.toLowerCase(); return <a key={id} href={`#${id}`} aria-current={current === id ? 'location' : undefined} className={`flex min-h-11 items-center rounded-full px-1.5 text-sm transition sm:px-3 lg:px-4 ${current === id ? 'bg-[#ffe4c722] text-[#fff6e9] shadow-[inset_0_1px_1px_#ffffff45,0_0_18px_#d9974f12]' : 'text-[#d2c9c2] hover:bg-white/10 hover:text-white'}`}>{name}</a> })}
      </nav>
      <div className="hidden min-h-11 items-center gap-2.5 font-mono text-xs tracking-[.13em] text-[#e2c6ae] lg:flex"><span className="size-1.5 rounded-full bg-[#edb781] shadow-[0_0_10px_#ffb678]"/> SIGNAL ONLINE</div>
    </header>
    <main>
      <section ref={stage} id="home" aria-label="Orbital portfolio introduction" onPointerMove={parallax} onPointerLeave={() => { stage.current?.style.setProperty('--px', '0px'); stage.current?.style.setProperty('--py', '0px') }} className="relative isolate flex min-h-[max(720px,100svh)] flex-col overflow-hidden border-b border-[#e6b18629] bg-[radial-gradient(ellipse_at_50%_54%,#302019_0%,#160f12_33%,#09090d_68%)] lg:block lg:min-h-[max(755px,100svh)]">
        <Starfield/>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#09090d_0%,transparent_29%,transparent_70%,#09090d_100%)]"/>
        <div className="relative mt-[78px] aspect-[960/615] min-h-[220px] sm:mt-[90px] lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto">
          <Scene paused={paused || !!detail} setDetail={setDetail} active={active} setActive={setActive}/>
        </div>
        <div className="relative z-[34] mx-6 -mt-1 w-fit max-w-[calc(100%-3rem)] sm:mx-10 lg:pointer-events-none lg:absolute lg:top-1/2 lg:left-[4.15vw] lg:mx-0 lg:w-[28vw] lg:max-w-[380px] lg:-translate-y-[47%]">
          <div className={`${glass} ${eyebrow} inline-flex items-center gap-2.5 rounded-full px-3 py-2 text-[#f2c59e]`}><span className="size-1.5 rounded-full bg-[#f2b077] shadow-[0_0_9px_#ffac70]"/> Independent developer</div>
          <h1 className="mt-5 text-[clamp(3.6rem,7.8vw,5.25rem)] leading-[.91] font-semibold tracking-[-.088em] lg:text-[clamp(3.9rem,5.85vw,6.25rem)]">Developer<br/><span className="bg-[linear-gradient(165deg,#fce7d0,#e9ab75_78%)] bg-clip-text text-transparent">in orbit.</span></h1>
          <p className="mt-5 max-w-[285px] text-[15px] leading-relaxed text-[#d4c8bf] sm:text-base">I build at the intersection of code, AI, and interactive design.</p>
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <a href="#projects" className={`${pill} pointer-events-auto border-[#edb08065] text-[#ffe0c3]`}>Explore My Work <Icon name="arrow" size={17}/></a>
            <a href="/cv-draft.txt" download className={`${pill} pointer-events-auto`} title="Download draft CV"><Icon name="download" size={16}/> CV</a>
          </div>
        </div>
        <aside aria-label="Orbit index" className="relative z-[35] mx-6 mt-8 sm:mx-10 lg:absolute lg:top-1/2 lg:right-[4.15vw] lg:mx-0 lg:mt-0 lg:w-[min(15.5vw,222px)] lg:-translate-y-[45%]">
          <div className={`${eyebrow} mb-3 flex items-center gap-2 text-[#e1c9b5]`}><span className="h-px w-5 bg-[#d9a879]"/> Orbit index</div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
            {orbits.map((o, i) => <a key={o.id} href={`#${o.id}`} onPointerEnter={() => setActive(o.id)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(o.id)} onBlur={() => setActive(null)} className={`${glass} group flex min-h-[63px] items-center gap-2.5 rounded-[15px] px-3 py-2.5 transition hover:-translate-y-0.5 hover:border-[var(--accent)]`} style={{ '--accent': o.color } as CSSProperties}>
              <span className="grid size-9 shrink-0 place-content-center rounded-xl border border-[color-mix(in_srgb,var(--accent),transparent_75%)] bg-[color-mix(in_srgb,var(--accent),transparent_91%)] text-[var(--accent)]"><Icon name={o.icon} size={17}/></span>
              <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{o.name}</span><span className="block text-sm leading-snug text-[#ccc1ba]">{o.label}</span></span>
              <span className="font-mono text-xs text-[var(--accent)]">0{i + 1}</span>
            </a>)}
          </div>
        </aside>
        <div className="relative z-[36] mx-6 mt-8 flex min-h-[65px] items-center justify-between gap-3 border-t border-[#e8b48b35] sm:mx-10 lg:absolute lg:inset-x-[4.15vw] lg:bottom-0 lg:mx-0">
          <span className="hidden items-center gap-2.5 font-mono text-xs tracking-[.13em] text-[#dac3b2] lg:flex"><Icon name="orbit" size={17}/> ORBITAL SYSTEM <span className="text-[#f1b781]">/ 01</span></span>
          <a href="#about" className={`${eyebrow} inline-flex min-h-11 items-center gap-2 text-[#e1c7b0] hover:text-white lg:absolute lg:left-1/2 lg:-translate-x-1/2`}><Icon name="down" size={16}/> Scroll to explore</a>
          <button type="button" disabled={reduced} aria-pressed={paused} onClick={() => { if (stage.current) { stage.current.style.setProperty('--px', '0px'); stage.current.style.setProperty('--py', '0px') }; setPaused(v => !v) }} className={`${pill} !px-3 disabled:cursor-default max-lg:hidden`}><Icon name={paused ? 'play' : 'pause'} size={16}/>{reduced ? 'Reduced motion' : paused ? 'Resume motion' : 'Pause motion'}</button>
        </div>
      </section>
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-[4.15vw]">
        <section id="about" className="scroll-mt-24 border-b border-white/12 py-18 sm:py-24">
          <div className={`${glass} relative isolate overflow-hidden rounded-[30px] p-7 sm:p-12`}>
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,#91563745,transparent_65%)]"/>
            <SectionHeading num="00" label="About me" title="Curiosity is my starting point.">I’m a creative developer interested in technology, AI, and interactive digital experiences. I like taking ideas from a rough sketch to something you can actually use, explore, and learn from.</SectionHeading>
            <div className="flex flex-wrap gap-3"><a href="#projects" className={pill}>View Projects <Icon name="arrow" size={17}/></a><a href="#contact" className={pill}>Contact Me <Icon name="mail" size={17}/></a></div>
          </div>
        </section>
        <section id="skills" className="scroll-mt-24 border-b border-white/12 py-18 sm:py-24">
          <SectionHeading num="01" label="Skills" title="My technical toolkit.">Select a skill to see where it fits in my work.</SectionHeading>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {skills.map(item => <button key={item.title} className={`${glass} flex min-h-[66px] items-center gap-2.5 rounded-2xl p-3 text-left text-sm transition hover:border-[#8cdeec] hover:text-[#b7ecf5] sm:px-4`} onClick={() => setDetail({ orbit: orbits[0], item })}><span className="grid size-8 shrink-0 place-content-center rounded-lg bg-[#8cdeec18] font-mono text-[#8cdeec]">{item.mark}</span>{item.title}</button>)}
          </div>
        </section>
        <section id="hackathons" className="scroll-mt-24 border-b border-white/12 py-18 sm:py-24">
          <SectionHeading num="02" label="Hackathons" title="Building against the clock.">A timeline for team projects, milestones, and lessons learned. The entries below are placeholders.</SectionHeading>
          <ol className="space-y-4 border-l border-[#ffc08350] pl-5 sm:pl-8">
            {hackathons.map(item => <li key={item.title} className="relative"><span className="absolute top-7 -left-[25px] size-[9px] rounded-full bg-[#ffc083] shadow-[0_0_12px_#ffc083] sm:-left-[37px]"/><button onClick={() => setDetail({ orbit: orbits[1], item })} className={`${glass} flex w-full items-center gap-4 rounded-2xl p-4 text-left transition hover:border-[#ffc083] sm:p-5`}><Icon name="trophy"/><span className="flex-1"><span className="block text-lg font-medium">{item.title}</span><span className="text-sm text-[#d0c4ba]">{item.stack?.join(' · ')}</span></span><Icon name="arrow"/></button></li>)}
          </ol>
        </section>
        <section id="projects" className="scroll-mt-24 border-b border-white/12 py-18 sm:py-24">
          <SectionHeading num="03" label="Projects" title="Selected builds.">Four project concepts, each with a visual preview and a proposed stack.</SectionHeading>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((item, i) => <button key={item.title} onClick={() => setDetail({ orbit: orbits[2], item })} className={`${glass} group rounded-[25px] p-3 text-left transition hover:-translate-y-1 hover:border-[#d3bbff] sm:p-4`}>
              <ProjectArt item={item}/>
              <div className="flex items-center justify-between gap-3 px-2 pt-4 pb-2"><div><div className={`${eyebrow} mb-1 text-[#d3bbff]`}>0{i + 1} / Concept</div><h3 className="text-2xl font-semibold tracking-tight">{item.title}</h3><p className="mt-1 text-sm text-[#d2c7c0]">{item.description}</p></div><span className={`${glass} grid size-11 shrink-0 place-content-center rounded-full group-hover:text-[#d3bbff]`}><Icon name="arrow"/></span></div>
            </button>)}
          </div>
        </section>
        <section id="contact" className="scroll-mt-24 py-18 sm:py-24">
          <div className={`${glass} rounded-[30px] p-7 sm:p-12`}>
            <SectionHeading num="04" label="Contact" title="Let’s build something.">I’m interested in creative projects, collaborative builds, and conversations about what comes next.</SectionHeading>
            <p className="mb-4 text-sm text-[#d2c7c0]">Email, GitHub, and social links haven’t been added yet.</p>
            <a href="/cv-draft.txt" download className={pill}><Icon name="download" size={17}/> Download CV draft</a>
          </div>
        </section>
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 py-6 text-sm text-[#c9c0bb]"><span>© {new Date().getFullYear()} Orbital Portfolio</span><a href="#home" className={`${pill} gap-2`}>Back to orbit <Icon name="arrow" size={16}/></a></footer>
      </div>
    </main>
    <DetailDialog detail={detail} close={() => { setDetail(null); setActive(null) }}/>
  </div>
}
