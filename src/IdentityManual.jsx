import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, List, Maximize2, Minimize2, X } from 'lucide-react'
import './identity-manual.css'

const basic = [
  '标志释义', '标志标准制图', '标志比例制图', '标志网格制图',
  '标志使用大小规范', '标志反白稿、墨稿', '标志中文字体',
  '标志排列组合（一）', '标志排列组合（二）', '标准字排列组合',
  '标志标准色彩', '标志辅助色彩', '标志错误示范',
  '色彩解说一', '色彩解说二', '印刷专用字体', '英文印刷专用字体',
  '辅助图形', '辅助图形（底纹）1', '辅助图形（底纹）2',
  '辅助图形规范使用一', '辅助图形规范使用二', '辅助图形规范使用三',
]
const applications = [
  '明信片', '国内信封', '员工牌', '胸牌', '纸杯', '笔记本',
  '手提袋一', '手提袋二', '筷子', '餐巾纸', '遮阳伞', '笔',
  '便利贴', '校园卡', '公共设施标牌', '户外灯箱', '台灯',
  '户外广告', '钥匙扣', '帆布包', '双肩书包', '徽章',
  '日历', '礼盒', 'U 盘', '鸭舌帽',
]
const pages = [
  '封面', '基础部分目录', '应用部分目录', '基础部分',
  ...basic, '应用部分', ...applications,
]
const pad = page => String(page).padStart(2, '0')
const imagePath = (page, folder) => `/assets/identity/${folder}/page-${pad(page)}.jpg`
const sectionFor = page => page < 4 ? '序页' : page < 28 ? '基础部分' : '应用部分'
const filters = [
  { id: 'all', label: '全部', start: 1, end: 54 },
  { id: 'basic', label: '基础', start: 4, end: 27 },
  { id: 'application', label: '应用', start: 28, end: 54 },
]

export default function IdentityManual({ page, onPageChange, onExit }) {
  const dialog = useRef(null)
  const stage = useRef(null)
  const list = useRef(null)
  const activeItem = useRef(null)
  const [filter, setFilter] = useState('all')
  const [zoomed, setZoomed] = useState(false)
  const [showIndex, setShowIndex] = useState(false)
  const currentFilter = filters.find(item => item.id === filter)

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [])

  useEffect(() => {
    setZoomed(false)
    if (stage.current) stage.current.scrollTo(0, 0)
    if (page < currentFilter.start || page > currentFilter.end) {
      setFilter('all')
      return
    }
    const container = list.current
    const item = activeItem.current
    if (container && item) {
      const top = item.offsetTop
      if (top < container.scrollTop || top + item.offsetHeight > container.scrollTop + container.clientHeight) {
        container.scrollTop = top
      }
    }
  }, [page, filter, currentFilter])

  function goTo(next) {
    if (next < 1 || next > 54) return
    onPageChange(next)
    setShowIndex(false)
  }
  function changeFilter(item) {
    setFilter(item.id)
    if (page < item.start || page > item.end) onPageChange(item.start)
  }

  return (
    <dialog ref={dialog} className="manual" aria-labelledby="manual-title"
      onCancel={event => { event.preventDefault(); onExit() }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          goTo(page + (event.key === 'ArrowRight' ? 1 : -1))
        }
      }}>
      <header className="manual__header">
        <button className="manual__back" onClick={onExit} aria-label="返回作品集"><ArrowLeft size={20} /><span>返回作品集</span></button>
        <div className="manual__title">
          <span>01 / VISUAL IDENTITY</span>
          <h1 id="manual-title">设计学院视觉识别系统</h1>
        </div>
        <a className="manual__pdf" href="/assets/identity/visual-identity-manual.pdf" target="_blank" rel="noreferrer">
          原始 PDF <ExternalLink size={16} />
        </a>
        <button className="manual__index-toggle" onClick={() => setShowIndex(!showIndex)} aria-expanded={showIndex} aria-label="切换页面目录"><List size={20} /></button>
        <button className="manual__close" onClick={onExit} aria-label="关闭手册"><X size={20} /></button>
      </header>
      <div className="manual__layout">
        <aside className={`manual__sidebar ${showIndex ? 'manual__sidebar--open' : ''}`} aria-label="手册页面目录">
          <div className="manual__sidebar-head">
            <span>CONTENTS</span>
            <div className="manual__filters">
              {filters.map(item => <button key={item.id} aria-pressed={filter === item.id} onClick={() => changeFilter(item)}>{item.label}</button>)}
            </div>
          </div>
          <div className="manual__list" ref={list}>
            {pages.map((title, index) => {
              const number = index + 1
              if (number < currentFilter.start || number > currentFilter.end) return null
              return <button key={number} ref={number === page ? activeItem : null}
                className={number === page ? 'manual__item manual__item--active' : 'manual__item'}
                aria-current={number === page ? 'page' : undefined} onClick={() => goTo(number)}>
                <img src={imagePath(number, 'thumbs')} alt="" loading="lazy" />
                <span><small>{pad(number)} / 54</small>{title}</span>
              </button>
            })}
          </div>
        </aside>
        <section className="manual__reader" aria-label="手册阅读区">
          <div className={`manual__stage ${zoomed ? 'manual__stage--zoomed' : ''}`} ref={stage}>
            <img key={page} src={imagePath(page, 'pages')} alt={`第 ${page} 页，${pages[page - 1]}`} />
          </div>
          <footer className="manual__toolbar">
            <div className="manual__page-label" aria-live="polite"><span>{sectionFor(page)}</span><strong>{pages[page - 1]}</strong></div>
            <div className="manual__paging">
              <button onClick={() => goTo(page - 1)} disabled={page === 1} aria-label="上一页"><ArrowLeft size={19} /></button>
              <span>{pad(page)} / 54</span>
              <button onClick={() => goTo(page + 1)} disabled={page === 54} aria-label="下一页"><ArrowRight size={19} /></button>
            </div>
            <button className="manual__zoom" onClick={() => setZoomed(!zoomed)} aria-pressed={zoomed}>
              {zoomed ? <Minimize2 size={17} /> : <Maximize2 size={17} />}{zoomed ? '适应窗口' : '放大'}
            </button>
          </footer>
        </section>
      </div>
    </dialog>
  )
}
