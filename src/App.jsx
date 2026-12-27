import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Mail, MapPin, Pause, Phone, Play, Sparkles, X } from 'lucide-react'
import { readIdentityPage } from './identityRoute'
import { resetPointer, trackPointer, usePageMotion } from './motion'

const IdentityManual = lazy(() => import('./IdentityManual'))

const projects = [
  {
    no: '01',
    title: '设计学院视觉识别系统',
    en: 'School of Design · Visual Identity System',
    tags: ['品牌识别', '标志系统', '54 页 VI 手册'],
    image: '/assets/identity-cover.jpg',
    description: '湖州学院设计学院视觉识别系统手册，共 54 页，包含基础规范与应用设计。',
    type: '课程项目',
    className: 'project--wide',
  },
  {
    no: '02',
    title: '余香秘匣',
    en: 'Sustainable Packaging Design',
    tags: ['绿色包装', '材料探索', '盲盒设计'],
    image: '/assets/green-effect.jpg',
    gallery: ['/assets/green-effect.jpg', '/assets/green-effect-2.jpg', '/assets/green-package.jpg', '/assets/ai-toy.jpg', '/assets/green-board.jpg'],
    description: '以可持续为核心的废弃材料包装设计。探索回收纸箱、树皮与咖啡渣的材质表达，并结合盲盒结构展示设计方案。',
    type: '包装设计',
    className: 'project--tall',
  },
  {
    no: '03',
    title: '一茶一饭',
    en: 'Experimental Typography',
    tags: ['字体设计', '文字造型', '系列设计'],
    image: '/assets/type-tea-1.jpg',
    gallery: ['/assets/type-tea-1.jpg', '/assets/type-tea-2.jpg', '/assets/type-tea-3.jpg'],
    description: '围绕日常饮食主题展开的系列字体设计，探索汉字结构、笔画节奏与画面构成。',
    type: '字体设计',
    className: 'project--tall project--contained',
  },
  {
    no: '04',
    title: '虞美人',
    en: 'Illustrated Poster Series',
    tags: ['插画海报', '系列视觉', '图形表达'],
    image: '/assets/poppy-1.jpg',
    gallery: ['/assets/poppy-1.jpg', '/assets/poppy-3.jpg', '/assets/poppy-4.jpg'],
    description: '以虞美人为主题的系列插画海报，探索植物形态、色彩和版面之间的关系。',
    type: '插画海报',
    className: 'project--wide project--contained',
  },
  {
    no: '05',
    title: '书籍设计展板',
    en: 'Editorial Book Design',
    tags: ['书籍设计', '版式设计', '印刷视觉'],
    image: '/assets/book-board.jpg',
    description: '书籍设计展板展示，关注封面、内页与整体版式的视觉关系。',
    type: '书籍设计',
    className: 'project--tall project--contained',
  },
  {
    no: '06',
    title: '茶主题标志设计',
    en: 'Tea Brand Logo',
    tags: ['标志设计', '品牌视觉', '图形设计'],
    image: '/assets/logo-cha.jpg',
    gallery: ['/assets/logo-cha.jpg', '/assets/logo-cha-2.jpg'],
    description: '围绕茶主题展开的标志图形设计，展示标志造型与视觉应用。',
    type: '标志设计',
    className: 'project--wide',
  },
]

const strengths = [
  {
    no: 'A',
    title: '品牌视觉构建',
    en: 'Brand Systems',
    text: '从品牌调性出发，建立标志、色彩、版式与应用之间的一致视觉语言。',
  },
  {
    no: 'B',
    title: 'AI 协同创意',
    en: 'AI Co-creation',
    text: '把生成式工具纳入概念发散、视觉探索与迭代流程，让创意更快落地。',
  },
  {
    no: 'C',
    title: '电商视觉表达',
    en: 'E-commerce Visuals',
    text: '理解详情页、海报与包装的商业目标，兼顾信息效率、审美与转化。',
  },
  {
    no: 'D',
    title: '细节与执行',
    en: 'Craft & Delivery',
    text: '熟悉 Photoshop、Illustrator 与设计落地流程，注重秩序、细节和沟通。',
  },
]

function StrengthMark({ index }) {
  return (
    <svg className="strength-mark" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      {Array.from({ length: 7 }, (_, n) => index === 'A'
        ? <rect key={n} x={8 + n * 5} y={8 + n * 5} width={84 - n * 10} height={84 - n * 10} />
        : index === 'B'
          ? <ellipse key={n} cx="50" cy="50" rx={40 - n * 4} ry="16" transform={`rotate(${n * 25} 50 50)`} />
          : index === 'C'
            ? <path key={n} d={`M 10 ${20 + n * 10} H 90`} />
            : <circle key={n} cx="50" cy="50" r={40 - n * 5} />)}
    </svg>
  )
}

function SectionHeading({ english, chinese }) {
  return <div className="section-title">
    <h2><span className="section-title__mask"><span className="section-title__word">{english}</span></span></h2>
    <span className="section-title__cn">{chinese}</span>
  </div>
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <a href="#top" className="brand" aria-label="回到首页">
        <span>GXY</span><i /><small>DESIGN PORTFOLIO</small>
      </a>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="打开导航" aria-expanded={open}>
        <span /> <span />
      </button>
      <nav className={open ? 'nav nav--open' : 'nav'}>
        <a href="#about" onClick={() => setOpen(false)}>关于</a>
        <a href="#work" onClick={() => setOpen(false)}>项目</a>
        <a href="#strengths" onClick={() => setOpen(false)}>能力</a>
        <a className="nav__contact" href="#contact" onClick={() => setOpen(false)}>联系</a>
      </nav>
      <a className="contact-pill" href="#contact">
        联系我 <ArrowUpRight size={16} strokeWidth={1.6} />
      </a>
    </header>
  )
}

function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null)
  const [index, setIndex] = useState(0)
  const images = project.gallery || [project.image]

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [])

  return (
    <dialog ref={dialog} className="project-dialog" onClose={onClose}
      onClick={event => { if (event.target === event.currentTarget) dialog.current.close() }}
      aria-labelledby="dialog-title">
      <div className="dialog__inner">
        <button className="dialog__close" onClick={() => dialog.current.close()} aria-label="关闭项目详情"><X size={22} /></button>
        <div className="dialog__image"><img key={index} src={images[index]} alt={`${project.title}，图 ${index + 1}`} /></div>
        <div className="dialog__body">
          <span className="dialog__type">{project.no} / {project.type}</span>
          <h2 id="dialog-title">{project.title}</h2>
          <p>{project.description}</p>
          {images.length > 1 && <div className="dialog__controls">
            <button onClick={() => setIndex((index + images.length - 1) % images.length)} aria-label="上一张"><ArrowLeft size={18} /></button>
            <span>{index + 1} / {images.length}</span>
            <button onClick={() => setIndex((index + 1) % images.length)} aria-label="下一张"><ArrowRight size={18} /></button>
          </div>}
        </div>
      </div>
    </dialog>
  )
}

function App() {
  const progress = usePageMotion()
  const [selected, setSelected] = useState(null)
  const [identityPage, setIdentityPage] = useState(readIdentityPage)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData)
  const [videoReady, setVideoReady] = useState(false)
  const [heroVisible, setHeroVisible] = useState(true)
  const [pageVisible, setPageVisible] = useState(!document.hidden)
  const hero = useRef(null)
  const video = useRef(null)
  useEffect(() => {
    const handleHash = () => setIdentityPage(readIdentityPage())
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  function changeIdentityPage(page) {
    window.history.replaceState(null, '', `#identity/${page}`)
    setIdentityPage(page)
  }
  function closeIdentity() {
    window.location.hash = 'work'
    setIdentityPage(null)
  }
  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting), { rootMargin: '80px' })
    if (hero.current) observer.observe(hero.current)
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', onVisibility) }
  }, [])
  useEffect(() => {
    if (!playing || !heroVisible || !pageVisible || videoReady) return
    const timer = window.setTimeout(() => setVideoReady(true), 1800)
    return () => window.clearTimeout(timer)
  }, [playing, heroVisible, pageVisible, videoReady])
  useEffect(() => {
    if (videoReady && playing && heroVisible && pageVisible) video.current?.play().catch(() => {})
    else video.current?.pause()
  }, [videoReady, playing, heroVisible, pageVisible])
  return (
    <div className="site" id="top">
      <div className="reading-progress" ref={progress} aria-hidden="true" />
      <Header />

      <main>
        <section ref={hero} className="hero" onPointerMove={trackPointer} onPointerLeave={resetPointer}>
          <div className="hero__media" aria-hidden="true">
          <video
            ref={video}
            className="hero__video"
            src={videoReady ? '/assets/hero-loop.webm' : undefined}
            preload="none"
            muted
            loop
            playsInline
            poster="/assets/previews/hero-poster.jpg"
            aria-hidden="true"
          />
          </div>
          <div className="hero__texture" />
          <div className="hero__light" aria-hidden="true" />
          <div className="hero__orb" aria-hidden="true" />
          <div className="hero__content frame">
            <div className="hero__eyebrow">
              <span className="status-dot" /> GUO XINYAN / PORTFOLIO
              <span>郭欣妍 · 嘉兴</span>
            </div>
            <h1>
              <span className="hero__line"><b className="hero__word">Visual</b></span>
              <span className="hero__line"><b className="hero__word"><em>Practice.</em></b></span>
            </h1>
            <div className="hero__bottom">
              <p>视觉设计师 / AI 设计师 / 品牌设计师</p>
              <a href="#work" className="scroll-link">
                <span>探索作品</span><ArrowDown size={18} />
              </a>
            </div>
          </div>
          <div className="hero__index">PORTFOLIO / 2026</div>
          <button className="video-toggle" onClick={() => { if (!playing) setVideoReady(true); setPlaying(!playing) }} aria-label={playing ? '暂停背景视频' : '播放背景视频'}>
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
        </section>

        <section className="about section frame" id="about" data-motion-section>
          <div className="section-kicker" data-reveal>
            <span>01</span><span>ABOUT</span>
          </div>
          <SectionHeading english="About" chinese="个人经历" />
          <div className="about__grid">
            <div className="about__portrait-wrap" data-motion-item>
              <img src="/assets/portrait.png" alt="郭欣妍个人头像" className="about__portrait" loading="lazy" decoding="async" />
              <div className="portrait-caption"><span>GUO XINYAN</span><span>VISUAL DESIGN</span></div>
            </div>
            <div className="about__copy" data-motion-item>
              <p className="about__intro">你好，我是郭欣妍。 <span className="about__school">湖州学院在读</span></p>
              <h2>我用清晰的视觉秩序，<br />连接<span>品牌、文化与新工具。</span></h2>
              <p className="about__body">
                视觉传达专业本科在读，关注品牌形象与电商场景中的设计表达。曾参与品牌海报、
                电商详情页、包装刀版以及老字号品牌年轻化、非遗文化视觉活化等项目，熟悉从概念到落地的设计流程。
              </p>
              <div className="about__meta">
                <a href="mailto:3208019184@qq.com"><Mail size={17} /> 3208019184@qq.com</a>
                <a href="tel:18966369799"><Phone size={17} /> 189 6636 9799</a>
                <span><MapPin size={17} /> 浙江 · 嘉兴</span>
              </div>
              <details className="experience">
                <summary>教育与实践经历</summary>
                <p>湖州学院 · 视觉传达本科，大三。曾在传奇设计公司实习，协助品牌海报、电商详情页及包装刀版图设计。也曾担任 UR 导购，参与商品陈列与顾客需求沟通。</p>
              </details>
            </div>
          </div>
          <div className="stats" data-motion-item>
            <div><strong>02</strong><span>年专业学习<br />视觉传达方向</span></div>
            <div><strong>03</strong><span>类商业物料<br />海报 / 详情页 / 包装</span></div>
            <div><strong>06</strong><span>组精选作品<br />品牌 / 包装 / 视觉</span></div>
            <div><strong>03</strong><span>设计方向<br />视觉 / AI / 品牌</span></div>
          </div>
        </section>

        <section className="work section" id="work" data-motion-section>
          <div className="frame">
            <div className="section-kicker" data-reveal><span>02</span><span>SELECTED WORK</span></div>
            <div className="work__heading">
              <SectionHeading english="Selected Work" chinese="精选项目" />
              <p>Selected work across identity,<br />packaging and visual design.</p>
            </div>
          </div>
          <div className="projects frame">
            {projects.map((project) => (
              <article className={`project ${project.className}`} key={project.no} data-motion-item>
                <button className="project__image-wrap" onPointerMove={trackPointer} onPointerLeave={resetPointer} onClick={() => {
                  if (project.no === '01') window.location.hash = 'identity/1'
                  else setSelected(project)
                }} aria-label={`查看${project.title}`}>
                  <span className="project__visual"><img src={project.image.replace('/assets/', '/assets/previews/')} alt={`${project.title}项目视觉`} className="project__image" loading="lazy" decoding="async" /></span>
                  <span className="project__open"><ArrowUpRight size={22} /></span>
                </button>
                <div className="project__info">
                  <span>{project.no}</span>
                  <div><h3>{project.title}</h3><p>{project.en}</p></div>
                  <ul>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                  {project.no === '01' && <a className="project__manual-link" href="#identity/1">浏览完整手册 <ArrowUpRight size={15} /></a>}
                </div>
              </article>
            ))}
          </div>
          <p className="concept-note frame">点击项目图片，查看设计展示与系列作品。</p>
        </section>

        <section className="strengths section" id="strengths" data-motion-section>
          <div className="section-kicker" data-reveal><span>03</span><span>CAPABILITIES</span></div>
          <SectionHeading english="Capabilities" chinese="个人优势" />
          <div className="strengths__title">
            <h2>把审美变成<br /><i>可执行的系统。</i></h2>
            <Sparkles size={32} strokeWidth={1.2} />
          </div>
          <div className="strength-grid">
            {strengths.map((item) => (
              <article className="strength-card" key={item.no} data-motion-item onPointerMove={trackPointer} onPointerLeave={resetPointer}>
                <div className="strength-card__top"><span>{item.no} / 04</span><StrengthMark index={item.no} /></div>
                <div><p>{item.en}</p><h3>{item.title}</h3><span>{item.text}</span></div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contact" data-motion-section>
          <div className="contact__grid" aria-hidden="true" />
          <div className="contact__content frame">
            <SectionHeading english="Get in touch" chinese="联系方式" />
            <span className="contact__kicker">LET'S MAKE SOMETHING MEANINGFUL</span>
            <p className="contact__phrase">一起做点<i>好设计。</i></p>
            <a href="mailto:3208019184@qq.com" className="contact__mail" data-motion-item>
              <span>3208019184@qq.com</span><ArrowUpRight size={24} />
            </a>
          </div>
          <footer className="footer frame">
            <span>© 2026 GUO XINYAN</span>
            <div><a href="tel:18966369799">TEL</a><a href="mailto:3208019184@qq.com">EMAIL</a></div>
            <a href="#top">BACK TO TOP ↑</a>
          </footer>
        </section>
      </main>
      {selected && <ProjectDialog key={selected.no} project={selected} onClose={() => setSelected(null)} />}
      {identityPage !== null && <Suspense fallback={<div className="loading-manual" role="status">正在打开手册…</div>}><IdentityManual page={identityPage} onPageChange={changeIdentityPage} onExit={closeIdentity} /></Suspense>}
    </div>
  )
}

export default App
