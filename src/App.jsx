/* global __LOGOS__ */
import { useEffect, useRef, useState } from 'react'
import { STUDIO, WORK } from './data.js'
import { SEO } from './seo.js'
import { PAGES, PACKAGES } from './pages.js'
import { siWhatsapp } from 'simple-icons'
const CATS = { wed: 'Weddings', grad: 'Graduation', culture: 'Culture Wear', uniform: 'Corporate Uniforms', gents: 'Gentlemen', ladies: 'Ladies' }
const GENDERS = { m: 'Gentlemen', f: 'Ladies' }
const FEATURED = [68, 50, 16, 12, 41, 60].map(id => WORK.find(w => w.id === id))
const NAV = [['story','Atelier'],['collections','Collections'],['heritage','Gents & Ladies'],['cloth','Cloth Vault'],['process','Process']]
// [file name in public/images/partners, brand name]
const BRANDS = [['canalbox', 'Canal Box'], ['freedom-bus', 'Freedom Bus'], ['serena', 'Lake Victoria Serena Golf Resort'], ['global-link', 'Global Link Fabricators']]
function Partners() {
  const set = copy => <ul aria-hidden={copy || undefined}>{[0, 1].flatMap(n => BRANDS.map(([id, name]) => {
    const file = __LOGOS__.find(f => f.replace(/\.\w+$/, '') === id)
    return <li key={id + n} className={n ? 'dup' : undefined} aria-hidden={n ? true : undefined}>{file ? <img src={`/images/partners/${file}`} alt={name}/> : name}</li>
  }))}</ul>
  return <section className="partners" aria-labelledby="partners"><h2 id="partners">Brands we have collaborated with</h2>
    <div className="marquee"><div>{set(false)}{set(true)}</div></div></section>
}
const wa = text => `https://wa.me/${STUDIO.whatsapp}?text=${encodeURIComponent(text)}`
const WhatsAppIcon = () => <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d={siWhatsapp.path}/></svg>
const CLOTHS = [[0, 'Blues and greys', 'Deep, dependable shades for work and evenings.'], [1, 'Business shades', 'Navy, blue and neutral suiting.'], [2, 'Deep tones', 'Rich, darker shades of suiting.'], [6, 'Bold colours', 'For looks that want to be noticed.'], [8, 'The bright book', 'Reds, purples, blues and yellows.'], [7, 'Greys and whites', 'Calm, versatile neutrals.']]
const Crest = () => <svg viewBox="0 0 64 72" width="40" aria-hidden="true"><path fill="#d49a2c" d="M32 9c-6-9-14 1-20-4 2 11 14 11 20 6 6 5 18 5 20-6-6 5-14-5-20 4ZM8 28l24 42-6-46ZM56 28 32 70l6-46Z"/><path fill="#d72638" d="m21 17 11 5 11-5v12l-11-5-11 5Z"/></svg>
const Photo = ({ p }) => <img className="art" src={`/images/work/${p.id}.webp`} alt={p.name} loading="lazy" decoding="async"/>
const COVERS = { wed: 68, grad: 41, culture: 12, uniform: 104, gents: 16, ladies: 60 }
function Film() {
  const video = useRef(null), [paused, setPaused] = useState(false)
  useEffect(() => {
    const v = video.current
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) { v.pause(); return }
    const io = new IntersectionObserver(([e]) => e.isIntersecting ? v.play().catch(() => {}) : v.pause(), { threshold: .25 })
    io.observe(v)
    return () => io.disconnect()
  }, [paused])
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  return <figure className="film"><video ref={video} src="/media/atelier.mp4" poster="/media/atelier.jpg" muted loop playsInline preload="none" controls={still} onClick={() => !still && setPaused(!paused)} aria-label="A jacket and waistcoat being dressed on a mannequin in the studio"/></figure>
}
const Pager = ({ n, at, set, label }) => <div className="pager" role="group" aria-label={label}>
  <button aria-label="Previous" onClick={() => set((at + n - 1) % n)}>&lt;</button>
  {Array.from({ length: n }, (_, i) => <button key={i} aria-pressed={i === at} onClick={() => set(i)}>{i + 1}</button>)}
  <button aria-label="Next" onClick={() => set((at + 1) % n)}>&gt;</button></div>
const Head = ({ script, title }) => <header className="head"><p className="script">{script}</p><h2>{title}</h2></header>
export default function App() {
  const [menu, setMenu] = useState(false), [gender, setGender] = useState(() => new URLSearchParams(location.search).get('for')), [limit, setLimit] = useState(8), [spot, setSpot] = useState(0)
  const [url, setUrl] = useState(location.pathname + location.hash), [solid, setSolid] = useState(false), [open, setOpen] = useState(null)
  const [form, setForm] = useState({ name: '', contact: '', section: 'Gentlemen', date: '', notes: '' }), [dossier, setDossier] = useState(''), [copied, setCopied] = useState('')
  const dialog = useRef(null), tiles = useRef(null)
  const [swatch, setSwatch] = useState(0)
  const slide = way => tiles.current.scrollBy({ left: way * tiles.current.clientWidth * .8, behavior: 'smooth' })
  const [auto] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches), [held, setHeld] = useState(false)
  useEffect(() => {
    if (!auto || held) return
    const t = setTimeout(() => setSpot(n => (n + 1) % FEATURED.length), 4500)
    return () => clearTimeout(t)
  }, [spot, auto, held])
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => { setScrolled(scrollY > 600); setSolid(scrollY > 10) }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  const show = p => { setOpen(p); dialog.current.showModal() }
  const [path, hash] = url.split('#')
  const match = path.match(/^\/collections(?:\/(\w+))?\/?$/), cat = match ? (PAGES[match[1]] ? match[1] : 'all') : null, page = cat && PAGES[cat]
  const count = g => WORK.filter(w => (cat === 'all' || w.cat === cat) && (w.g === g || w.g === 'b')).length
  const who = cat === 'ladies' ? 'f' : cat === 'gents' ? 'm' : gender || (count('f') > count('m') ? 'f' : 'm')
  const shown = WORK.filter(w => (cat === 'all' || w.cat === cat) && (w.g === who || w.g === 'b'))
  const sync = () => { setUrl(location.pathname + location.hash); setGender(new URLSearchParams(location.search).get('for')); setLimit(8); setMenu(false) }
  const visit = href => { history.pushState(null, '', href); sync() }
  const go = id => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); else visit(`/#${id}`) }
  useEffect(() => { addEventListener('popstate', sync); return () => removeEventListener('popstate', sync) })
  useEffect(() => {
    // Fade each lazy image in once it is on screen and decoded.
    const io = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return
      io.unobserve(target)
      const reveal = () => { target.dataset.in = '1' }
      target.decode().then(reveal, reveal)
    }))
    document.querySelectorAll('img[loading=lazy]:not([data-in])').forEach(img => io.observe(img))
    return () => io.disconnect()
  })
  useEffect(() => { dialog.current.close() }, [url])
  useEffect(() => {
    document.title = SEO[cat ? (cat === 'all' ? '/collections' : `/collections/${cat}`) : '/'][0]
    if (hash) document.getElementById(hash)?.scrollIntoView(); else scrollTo(0, 0)
  }, [url, hash, page])
  const click = e => {
    const a = e.target.closest('a'), href = a?.getAttribute('href')
    if (!href?.startsWith('/') || a.target || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault(); visit(href)
  }
  const similar = () => { dialog.current.close(); setDossier(''); setForm(f => ({ ...f, section: open.g === 'f' ? 'Ladies' : 'Gentlemen', notes: `I would like a cut similar to the ${open.name} (${CATS[open.cat]}, photo ${open.id}).` })); go('book') }
  const field = k => ({ id: k, value: form[k], onChange: e => { setForm({ ...form, [k]: e.target.value }); setDossier(''); setCopied('') } })
  const submit = e => { e.preventDefault(); setDossier(`PRIVATE FITTING INQUIRY\nName: ${form.name}\nContact: ${form.contact}\nSection: ${form.section}\nPreferred date: ${form.date || 'Flexible'}\nNotes: ${form.notes || 'None'}`) }
  const copy = () => navigator.clipboard.writeText(dossier).then(() => setCopied('Copied'), () => setCopied('Copy failed. Select the text and copy it.'))
  const s = FEATURED[spot]
  const book = <button className="btn" onClick={() => go('book')}>Book Fitting</button>
  return <div onClick={click}>
    <nav className={solid || menu ? 'solid' : page ? '' : 'light'}>
      <a className="brand" href="/"><Crest/><span><b>Suits by Andrew</b><i className="script">Bespoke luxury hub</i></span></a>
      <button className="burger" aria-expanded={menu} aria-label="Menu" onClick={() => setMenu(!menu)}>☰</button>
      <div className={menu ? 'links open' : 'links'}>{NAV.map(([id, t]) => <a key={id} href={`/#${id}`}>{t}</a>)}<a href={`https://wa.me/${STUDIO.whatsapp}`}>WhatsApp us</a><a className="cta" href="/#book">Book Fitting</a></div>
    </nav>
    <main id="top">
      {page ? <>
        <header className="banner"><img src={`/images/work/${page.cover}.webp`} alt={`${page.title} by Suits by Andrew, Kampala`}/><div><a href="/#collections">← Collections</a><h1>{page.title}</h1><p className="serif">{page.lead}</p></div></header>
        <section><div className="intro">{page.text.map(t => <p key={t}>{t}</p>)}<p><b>Good to know:</b> {page.tip}</p></div>
          {cat === 'wed' && <div className="packs"><h2>Wedding packages</h2><div className="three">{PACKAGES.map(([n, price, what]) => <article key={n} className="card"><h3>{n} package</h3><p className="price">{price}</p><p>{what}</p><a className="btn" href={wa(`Hello, I am interested in the ${n} wedding package (${price}).`)} target="_blank" rel="noreferrer">Ask about {n}</a></article>)}</div></div>}
          {cat !== 'gents' && cat !== 'ladies' && <div className="who" role="group" aria-label="Who are you dressing?">{Object.entries(GENDERS).map(([k, t]) => <button key={k} aria-pressed={who === k} onClick={() => { setGender(k); setLimit(8) }}>{t}</button>)}</div>}
          <div className="grid">{shown.slice(0, limit).map(p => <button key={p.id} className="card piece" onClick={() => show(p)}><Photo p={p}/><span className="serif">{p.name}</span><small>{CATS[p.cat]}</small></button>)}</div>
          {!shown.length && <p className="count">No photos here yet. Ask us about this at your fitting.</p>}
          <div className="row mid">{shown.length > limit && <button className="btn ghost" onClick={() => setLimit(limit + 8)}>Show more</button>}{book}</div>
          <nav aria-label="Other collections" className="others">{Object.entries(PAGES).filter(([k]) => k !== cat).map(([k, p]) => <a key={k} href={k === 'all' ? '/collections' : `/collections/${k}`}>{p.title}</a>)}</nav></section>
      </> : <>
      <div className="hero"><img className="face" src="/images/hero-suits.webp" alt="Two men in tailored navy and blue three-piece suits" fetchPriority="high"/><div><h1>Cut for one person. <em>You</em></h1><hr/><p className="script big">Bespoke luxury hub</p><p>Tuxedos, executive suits and bridal tailoring for gentlemen and ladies, made in Kampala.</p><div className="row">{book}<button className="btn ghost" onClick={() => go('collections')}>View collections</button></div></div>
        </div>
      <section className="ivory three">{[['Gentlemen’s Bespoke','Suits and tuxedos drafted to your posture.','m'],['Ladies’ Couture Tailoring','Power suits, ceremony and bridal pieces.','f'],['32-Point Individual Pattern','Your own pattern from 32 measurements.','cloth']].map(([t, d, to], i) => <article key={t} className="card"><span className="num">0{i + 1}</span><h3>{t}</h3><p>{d}</p><a className="link" href={to === 'cloth' ? '/#cloth' : `/collections/${to === 'f' ? 'ladies' : 'gents'}`}>Explore {t}</a></article>)}</section>
      <section id="story" className="story"><Film/>
        <div><span className="ghosttext" aria-hidden="true">ATELIER</span><Head script="Inside the atelier" title="Chalk, pins and a very honest mirror"/>
          <p>Behind a green wall and a golden curtain, nothing is rushed out of the door. A shirt goes on the form, then the waistcoat, then the jacket, and everyone steps back to look. If a lapel sulks or a sleeve runs long, it goes back to the table.</p>
          <ol className="steps"><li><b>The chalk</b><span>Your measurements become lines on cloth.</span></li><li><b>The pins</b><span>We shape the fit to the way you actually stand.</span></li><li><b>The mirror</b><span>You see it, you move in it, and you have the last word.</span></li></ol>{book}</div></section>
      <section><Head script="Portfolio" title="Featured spotlight"/>
        <div className="spot" onPointerEnter={e => e.pointerType === 'mouse' && setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}><button className="plain" onClick={() => show(s)} aria-label={`Open ${s.name}`}><Photo key={s.id} p={s}/></button><div><p className="script">{CATS[s.cat]}</p><h3 className="serif">{s.name}</h3><Pager n={FEATURED.length} at={spot} set={setSpot} label="Spotlight"/></div></div>
        </section>
      <section id="collections"><div className="intro"><p className="script">The collections</p><h2>Something made for every version of you</h2><p>The one who says “I do”. The one crossing the graduation stage, honouring family at a ceremony, or simply walking into Monday’s meeting. Pick a door and step inside.</p></div>
        <div className="tilewrap">{[[-1, 'prev', 'Previous collections', 'M15 4 7 12l8 8'], [1, 'next', 'More collections', 'M9 4l8 8-8 8']].map(([way, side, label, d]) => <button key={side} className={`arrow ${side}`} aria-label={label} onClick={() => slide(way)}><svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg></button>)}
        <div className="occasions" ref={tiles}>{Object.entries(COVERS).map(([k, id]) => <a key={k} href={`/collections/${k}`}><img src={`/images/work/${id}.webp`} alt="" loading="lazy"/><span>{CATS[k]}<em>Explore <b aria-hidden="true">→</b></em></span></a>)}</div></div>
        <div className="row mid"><a className="btn ghost" href="/collections">See all collections</a></div></section>
      <section id="heritage" className="ivory"><Head script="Dual heritage" title="Two pattern blocks, one standard"/><div className="two">{[['m','Gentlemen','Chest, shoulder slope and drop set the block. Canvas is shaped to hold a clean front.'],['f','Ladies','Bust, waist and hip are drafted separately, with shaping seams placed for your figure.']].map(([k, g, d]) => <article key={g} className="card"><h3 className="serif">{g}</h3><p>{d}</p><a className="link" href={`/collections/${k === 'f' ? 'ladies' : 'gents'}`}>See {g.toLowerCase()} commissions</a></article>)}</div></section>
      <section id="cloth"><Head script="Craft and cloth" title="What sits under the surface"/><div className="two"><ul className="pillars">{[['Floating horsehair canvas','Moves with you and keeps its shape.'],['Individual drafting','No stock sizes.'],['Hand-padstitched lapels','A soft roll that lasts.'],['Surgeon cuffs','Working buttonholes at the sleeve.']].map(([t, d]) => <li key={t}><b>{t}</b> {d}</li>)}</ul>
        <div><img className="preview" src={`/images/fabrics/${CLOTHS[swatch][0]}.webp`} alt={`Fabric swatch book: ${CLOTHS[swatch][1]}`} loading="lazy"/><div className="row">{CLOTHS.map(([id, t], i) => <button key={id} className="dot" style={{ backgroundImage: `url(/images/fabrics/${id}.webp)` }} aria-label={t} aria-pressed={i === swatch} onClick={() => setSwatch(i)}/>)}</div><h3 className="serif">{CLOTHS[swatch][1]}</h3><p>{CLOTHS[swatch][2]}</p></div></div></section>
      <section id="design" className="ivory"><Head script="Make it yours" title="Pick your details"/><div className="strip"><figure><img src="/images/guides/1.webp" alt="Step 1, choose your fabric: wool, or linen and cotton" loading="lazy"/></figure>{[[93, 'Jacket style'], [88, 'Lapel shape'], [94, 'Lapel embroidery'], [87, 'Cuff details'], [86, 'Waistcoat style']].map(([id, t]) => <figure key={id}><img src={`/images/guides/${id}.webp`} alt={`${t} guide`} loading="lazy"/></figure>)}</div></section>
      <section id="process" className="ivory"><Head script="The process" title="Four steps to your garment"/><ol className="four">{[['Consult and measure','Style, cloth and 32 measurements.'],['Draft and cut','Your pattern is drawn and cloth cut.'],['First fitting','We adjust balance and line.'],['Finish and collect','Handwork, pressing and final check.']].map(([t, d], i) => <li key={t} className="card"><span className="num">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol></section>
      <Partners/>
      <section id="book" className="book"><div className="info"><p className="script big">Private fittings</p><h2>Visit our showroom</h2><p>{STUDIO.hours}</p><p><a href={`tel:${STUDIO.phone.replaceAll(' ', '')}`}>{STUDIO.phone}</a></p><p><a href={`https://wa.me/${STUDIO.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp: {STUDIO.whatsappText}</a></p><p><a href={`mailto:${STUDIO.email}`}>Email: {STUDIO.email}</a></p><p>{STUDIO.location}</p></div>
        <div><form onSubmit={submit}><label htmlFor="name">Name</label><input required autoComplete="name" {...field('name')}/><label htmlFor="contact">Phone or email</label><input required {...field('contact')}/><label htmlFor="section">Section</label><select {...field('section')}><option>Gentlemen</option><option>Ladies</option></select><label htmlFor="date">Preferred date</label><input type="date" {...field('date')}/><label htmlFor="notes">What should we make?</label><textarea rows="4" {...field('notes')}/><button className="btn">Prepare my inquiry</button></form>
          {dossier && <div role="status"><pre>{dossier}</pre><p>Your inquiry is not sent yet. Send it on WhatsApp or by email.</p><div className="row"><a className="btn" href={`https://wa.me/${STUDIO.whatsapp}?text=${encodeURIComponent(dossier)}`} target="_blank" rel="noreferrer">Send on WhatsApp</a><button className="btn" onClick={copy}>Copy</button><a className="btn" href={`mailto:${STUDIO.email}?subject=${encodeURIComponent('Fitting inquiry: ' + form.name)}&body=${encodeURIComponent(dossier)}`}>Open email</a><span>{copied}</span></div></div>}</div></section>
      </>}
    </main>
    <footer><div><Crest/><h2>Suits by Andrew</h2><p className="script big">Bespoke luxury hub</p></div>
      <div className="gold"><h2>Wear something made for you.</h2><div className="three"><div><b>Explore</b>{NAV.slice(0, 3).map(([id, t]) => <a key={id} href={`/#${id}`}>{t}</a>)}</div><div><b>Specialties</b><span>Tuxedos</span><span>Executive suits</span><span>Bridal and ceremonial</span></div><div><b>Appointments</b><a href="https://www.instagram.com/suits_by_andrew/" target="_blank" rel="noreferrer">Instagram</a><span>{STUDIO.hours}</span><a href={`https://wa.me/${STUDIO.whatsapp}`}>WhatsApp {STUDIO.whatsappText}</a><a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a><a href="/#book">Book Fitting</a></div></div><p className="copy">© {new Date().getFullYear()} Suits by Andrew</p></div></footer>
    {scrolled && <a className="wa" href={`https://wa.me/${STUDIO.whatsapp}`}><WhatsAppIcon/> WhatsApp</a>}
    <button hidden={!scrolled} className="top" aria-label="Back to top" onClick={() => go('top')}>↑</button>
    <dialog ref={dialog} aria-label="Commission dossier" onClick={e => e.target === dialog.current && dialog.current.close()}>{open && <button className="x" aria-label="Close" onClick={() => dialog.current.close()}>✕</button>}{open && <div className="dossier"><Photo p={open}/><div><h3 className="serif">{open.name}</h3><p>{CATS[open.cat]}. Cloth, colour and fit are chosen with you at your fitting.</p><button className="btn" onClick={similar}>Commission a Similar Cut</button><a className="wabtn" href={open && wa(`Hello, I like the ${open.name} look: ${location.origin}/images/work/${open.id}.webp`)} target="_blank" rel="noreferrer"><WhatsAppIcon/> Ask on WhatsApp</a></div></div>}</dialog>
  </div>
}
