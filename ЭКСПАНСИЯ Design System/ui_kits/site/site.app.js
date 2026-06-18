/* ЭКСПАНСИЯ — landing UI kit. Renders against the real design-system CSS
   (styles.css → core.css). Production sites should mount the bundled
   components from window.DesignSystem_952502; here we use their classes
   directly so the kit previews standalone. */

const { useState, useEffect } = React;

/* ---- Brand wordmark (mirrors brand/Logo.jsx) ---- */
function Logo({ size = 26, lang = 'ru' }) {
  const en = lang === 'en';
  const head = en ? 'EXPANS' : 'ЭКСПАНС';
  const ii = en ? 'I' : 'И';
  const tail = en ? 'A' : 'Я';
  return (
    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: size,
      letterSpacing: '-0.04em', textTransform: 'uppercase', lineHeight: 1, whiteSpace: 'nowrap',
      color: 'var(--text-strong)', display: 'inline-flex', alignItems: 'baseline', userSelect: 'none' }}>
      {head}
      <span style={{ position: 'relative', zIndex: 1, marginLeft: '0.34em' }}>
        <span aria-hidden="true" style={{ position: 'absolute', left: '-0.34em', top: '-0.05em', color: 'var(--orange-500)', zIndex: -1 }}>{ii}</span>
        {ii}
      </span>
      {tail}
    </span>
  );
}

function Icon({ name, size = 16, color, style }) {
  return <i data-lucide={name} style={{ width: size, height: size, color, ...style }} />;
}

/* ---- Nav ---- */
function Nav({ onAccess }) {
  return (
    <nav className="nav">
      <div className="wrap nav__in">
        <a href="#top"><Logo /></a>
        <div className="nav__links">
          <a href="#research">Исследования</a>
          <a href="#publications">Публикации</a>
          <a href="#lab">Лаборатория</a>
          <a href="#careers">Карьера</a>
        </div>
        <button className="exp-btn exp-btn--accent exp-btn--sm" onClick={onAccess}>
          Запросить доступ
        </button>
      </div>
    </nav>
  );
}

/* ---- Hero ---- */
function Hero({ onAccess }) {
  return (
    <header className="hero" id="top">
      <div className="hero__grid" />
      <span className="corner corner--tr wrap" style={{ left: 'auto', right: 'var(--gutter)', maxWidth: 'none' }}>R&amp;D · LAB-02 · МОСКВА</span>
      <div className="wrap hero__in">
        <span className="exp-label"><span className="exp-label__tick">▍</span>Фронтир-лаборатория · путь к AGI</span>
        <h1>Машины,&nbsp;что понимают мир</h1>
        <p className="lead">ЭКСПАНСИЯ — исследовательская лаборатория на фронтире мировых моделей,
          воплощённого интеллекта и вычислительной инженерии. Мы строим системы, которые понимают
          физический мир — и действуют в нём.</p>
        <div className="hero__cta">
          <button className="exp-btn exp-btn--accent exp-btn--lg" onClick={onAccess}>
            Запросить доступ <Icon name="arrow-right" size={18} />
          </button>
          <a className="exp-btn exp-btn--secondary exp-btn--lg" href="#research">Читать исследование</a>
        </div>
      </div>
    </header>
  );
}

/* ---- Research ---- */
const AREAS = [
  { no: '01', t: 'Мировые модели', d: 'Обучаемые модели динамики реальности: предсказание, планирование и симуляция физического мира в латентном пространстве.', tag: 'World Models', status: 'Активно' },
  { no: '02', t: 'Воплощённый ИИ', d: 'Агенты, которые воспринимают, рассуждают и действуют в реальной среде — от манипуляции до автономной навигации.', tag: 'Embodied AI', status: 'Активно' },
  { no: '03', t: 'Вычислительная инженерия', d: 'Инфраструктура обучения на пределе масштаба: распределённый трейнинг, инференс и собственные ускорители.', tag: 'Compute', status: 'Набор' },
];

function Research() {
  return (
    <section className="band" id="research">
      <div className="wrap">
        <div className="head">
          <div>
            <span className="exp-label"><span className="exp-label__tick">▍</span>Исследовательская программа</span>
            <h2>Три фронтира,<br/>одна траектория</h2>
          </div>
          <p>Мы концентрируемся на направлениях, где фундаментальный прорыв напрямую приближает универсальный интеллект.</p>
        </div>
        <div className="rgrid">
          {AREAS.map(a => (
            <article key={a.no} className="exp-card exp-card--hard exp-card--interactive rcard">
              <span className="rcard__no">{a.no} / 03</span>
              <h3>{a.t}</h3>
              <p>{a.d}</p>
              <div className="rcard__foot">
                <span className="exp-badge">{a.tag}</span>
                <span>{a.status} <span className="arr" style={{ display: 'inline-flex' }}><Icon name="arrow-up-right" size={14} /></span></span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- Telemetry band ---- */
const STATS = [
  { n: '48', s: 'Исследователей' },
  { n: '12', s: 'Публикаций / год' },
  { n: '5K', s: 'GPU в кластере', em: true },
  { n: '99.98', s: '% uptime обучения' },
];
function Telemetry() {
  return (
    <section className="band band--dark exp-dark" id="lab">
      <div className="wrap">
        <div className="head" style={{ marginBottom: 56 }}>
          <div>
            <span className="exp-label"><span className="exp-label__tick">▍</span>Телеметрия лаборатории</span>
            <h2 style={{ color: '#fff' }}>Масштаб как<br/>исследовательский инструмент</h2>
          </div>
          <p style={{ color: 'var(--ink-400)' }}>Собственная вычислительная инфраструктура — условие работы на фронтире, а не статья расходов.</p>
        </div>
        <div className="telem">
          {STATS.map((x, i) => (
            <div className="telem__cell" key={i}>
              <div className="telem__n">{x.em ? <em>{x.n}</em> : x.n}</div>
              <div className="telem__l">{x.s}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- Publications ---- */
const PUBS = [
  { d: '2026.05', t: 'Latent World Models for Long-Horizon Planning', tag: 'World Models' },
  { d: '2026.03', t: 'Sim-to-Real Transfer без разметки среды', tag: 'Embodied AI' },
  { d: '2026.01', t: 'Масштабирование инференса на собственных ускорителях', tag: 'Compute' },
  { d: '2025.11', t: 'Эмерджентное планирование в воплощённых агентах', tag: 'Embodied AI' },
];
function Publications() {
  return (
    <section className="band" id="publications" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="head">
          <div>
            <span className="exp-label"><span className="exp-label__tick">▍</span>Публикации</span>
            <h2>Последние работы</h2>
          </div>
          <a className="exp-btn exp-btn--ghost exp-btn--sm" href="#">Все публикации <Icon name="arrow-right" size={15} /></a>
        </div>
        <div>
          {PUBS.map((p, i) => (
            <a className="pub" href="#" key={i}>
              <span className="pub__date">{p.d}</span>
              <span className="pub__title">{p.t}</span>
              <span className="pub__tag exp-badge">{p.tag}</span>
              <span className="pub__arr"><Icon name="arrow-up-right" size={18} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- CTA band ---- */
function CtaBand({ onAccess }) {
  return (
    <section className="cta-band" id="careers">
      <div className="wrap cta-band__in">
        <h2>Работайте на<br/>фронтире</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 420 }}>
          <p style={{ margin: 0, color: 'var(--ink-900)', fontSize: 17, lineHeight: 1.5, fontWeight: 500 }}>
            Мы ищем исследователей и инженеров, готовых ставить и решать задачи, у которых ещё нет учебника.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="exp-btn exp-btn--primary exp-btn--lg" onClick={onAccess}>Открытые позиции</button>
            <a className="exp-btn exp-btn--secondary exp-btn--lg" href="#" style={{ borderColor: 'var(--ink-900)' }}>Написать нам</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- Footer ---- */
function Footer() {
  return (
    <footer className="exp-dark">
      <div className="wrap">
        <div className="foot__top">
          <div style={{ maxWidth: 320 }}>
            <Logo size={30} />
            <p style={{ color: 'var(--ink-400)', fontSize: 14, lineHeight: 1.55, marginTop: 18 }}>
              Исследовательская лаборатория мировых моделей, воплощённого интеллекта и пути к AGI.
            </p>
          </div>
          <div className="foot__cols">
            <div className="foot__col"><h4>Исследования</h4><a href="#">Мировые модели</a><a href="#">Воплощённый ИИ</a><a href="#">Вычисления</a></div>
            <div className="foot__col"><h4>Лаборатория</h4><a href="#">О нас</a><a href="#">Публикации</a><a href="#">Карьера</a></div>
            <div className="foot__col"><h4>Контакт</h4><a href="#">press@expansia.ai</a><a href="#">research@expansia.ai</a><a href="#">Москва</a></div>
          </div>
        </div>
        <div className="foot__bottom">
          <span>© 2026 ЭКСПАНСИЯ / EXPANSIA</span>
          <span>R&amp;D · LAB-02 · 55.7558° N, 37.6173° E</span>
        </div>
      </div>
    </footer>
  );
}

/* ---- Access modal ---- */
function AccessModal({ onClose }) {
  const [sent, setSent] = useState(false);
  return (
    <div className="ov" onClick={onClose}>
      <div className="modal" style={{ position: 'relative' }} onClick={e => e.stopPropagation()}>
        <button className="modal__x" onClick={onClose} aria-label="Закрыть">×</button>
        {sent ? (
          <div style={{ textAlign: 'center', padding: '20px 4px' }}>
            <div style={{ width: 52, height: 52, background: 'var(--orange-500)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--ink-900)', marginBottom: 18 }}>
              <Icon name="check" size={26} color="var(--ink-900)" />
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, margin: '0 0 8px', letterSpacing: '-.02em' }}>Заявка отправлена</h3>
            <p style={{ color: 'var(--ink-500)', fontSize: 14, lineHeight: 1.5, margin: 0 }}>Мы свяжемся с вами по рабочей почте в течение нескольких дней.</p>
          </div>
        ) : (
          <React.Fragment>
            <span className="exp-label"><span className="exp-label__tick">▍</span>Доступ к лаборатории</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 26, margin: '12px 0 22px', letterSpacing: '-.02em' }}>Запросить доступ</h3>
            <form onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="exp-field"><label className="exp-field__label">Имя</label><input className="exp-input" required placeholder="Имя Фамилия" /></div>
              <div className="exp-field"><label className="exp-field__label">Рабочая почта</label><input className="exp-input" type="email" required placeholder="you@company.com" /></div>
              <div className="exp-field"><label className="exp-field__label">Направление интереса</label><input className="exp-input" placeholder="World Models / Embodied AI / Compute" /></div>
              <label className="exp-check" style={{ marginTop: 4 }}>
                <input type="checkbox" required />
                <span className="exp-check__box"><svg viewBox="0 0 20 20" fill="none"><path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeLinecap="square" /></svg></span>
                <span className="exp-check__label">Согласен на обработку данных</span>
              </label>
              <button type="submit" className="exp-btn exp-btn--accent exp-btn--md" style={{ marginTop: 6 }}>Отправить заявку</button>
            </form>
          </React.Fragment>
        )}
      </div>
    </div>
  );
}

/* ---- App ---- */
function App() {
  const [access, setAccess] = useState(false);
  const open = () => setAccess(true);
  useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  return (
    <React.Fragment>
      <Nav onAccess={open} />
      <Hero onAccess={open} />
      <Research />
      <Telemetry />
      <Publications />
      <CtaBand onAccess={open} />
      <Footer />
      {access && <AccessModal onClose={() => setAccess(false)} />}
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
