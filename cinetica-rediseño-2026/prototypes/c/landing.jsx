// Variation A · Landing page — Institutional / Schneider-like
const { useState: useStateL, useEffect: useEffectL } = React;

function Nav({ t, lang, setLang, onAccess, onNavigate }) {
  const [scrolled, setScrolled] = useStateL(false);
  const [open, setOpen] = useStateL(null);
  useEffectL(() => {
    const el = document.getElementById('scrollroot');
    if (!el) return;
    const h = () => setScrolled(el.scrollTop > 30);
    el.addEventListener('scroll', h);
    return () => el.removeEventListener('scroll', h);
  }, []);
  const links = [
    { id: 'what', label: t.nav.what, sub: ['Obras', 'Eficiencia', 'Gestión', 'Mantenimiento', 'Mediciones'] },
    { id: 'how', label: t.nav.how },
    { id: 'cases', label: t.nav.cases },
    { id: 'news', label: t.nav.news },
    { id: 'contact', label: t.nav.contact },
  ];
  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: scrolled ? 'rgba(10,31,46,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
      transition: 'background .2s, border .2s',
      color: '#fff',
    }}>
      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '18px 56px', display: 'flex', alignItems: 'center', gap: 48 }}>
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('top'); }}><Logo /></a>
        <nav style={{ display: 'flex', gap: 4, marginLeft: 28 }}>
          {links.map(l => (
            <div key={l.id}
              onMouseEnter={() => setOpen(l.id)}
              onMouseLeave={() => setOpen(null)}
              style={{ position: 'relative' }}>
              <button onClick={() => onNavigate(l.id)} style={{
                background: 'transparent', border: 0, color: '#fff', fontSize: 14,
                padding: '10px 16px', cursor: 'pointer', fontWeight: 500, fontFamily: 'inherit',
                opacity: 0.85, transition: 'opacity .15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.opacity = 1; }}
              onMouseLeave={e => { e.currentTarget.style.opacity = 0.85; }}>
                {l.label}
              </button>
              {l.sub && open === l.id && (
                <div style={{
                  position: 'absolute', top: '100%', left: 0, minWidth: 220,
                  background: '#fff', color: 'var(--ink)', padding: 12,
                  boxShadow: '0 20px 50px rgba(0,0,0,0.25)',
                  borderRadius: 2,
                }}>
                  {l.sub.map(s => (
                    <a key={s} href="#" onClick={(e) => { e.preventDefault(); onNavigate(l.id); }}
                      style={{ display: 'block', padding: '10px 12px', fontSize: 13, fontWeight: 500, borderRadius: 2 }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'var(--cream)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
                      {s}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 16 }}>
          <div className="mono" style={{ fontSize: 12, display: 'flex', gap: 2, padding: 3, border: '1px solid rgba(255,255,255,0.2)' }}>
            {['es', 'en'].map(l => (
              <button key={l} onClick={() => setLang(l)} style={{
                background: lang === l ? 'var(--cyan)' : 'transparent',
                color: lang === l ? 'var(--navy)' : '#fff',
                border: 0, padding: '4px 10px', cursor: 'pointer', fontFamily: 'inherit',
                fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em',
              }}>{l}</button>
            ))}
          </div>
          <Btn onClick={onAccess} variant="primary" size="sm" icon={false}>{t.nav.access}</Btn>
        </div>
      </div>
    </header>
  );
}

function Hero({ t, onAccess, onNavigate }) {
  const series = useLiveSeries(40, 1100, 80);
  const live = Math.round(series[series.length - 1]);
  return (
    <section style={{ position: 'relative', background: 'var(--cyan)', color: '#fff', overflow: 'hidden', marginTop: -78, paddingTop: 78 }}>
      <EnergyLines color="rgba(255,255,255,0.42)" density={16} pulseColor="rgba(255,255,255,0.85)" />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 70% 40%, rgba(0,0,0,0.18), transparent 60%)',
        pointerEvents: 'none',
      }} />
      <div style={{ position: 'relative', maxWidth: 1320, margin: '0 auto', padding: '120px 56px 100px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 72, alignItems: 'end' }}>
          <div>
            <div className="mono" style={{ fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#fff', marginBottom: 32 }}>
              <span style={{ display: 'inline-block', width: 8, height: 8, background: '#fff', borderRadius: '50%', marginRight: 10, boxShadow: '0 0 12px rgba(255,255,255,0.8)', animation: 'pulse 2s infinite' }} />
              {t.hero.eyebrow}
            </div>
            <h1 style={{
              fontSize: 'clamp(64px, 9vw, 132px)',
              lineHeight: 0.95,
              fontWeight: 700,
              margin: 0,
              letterSpacing: '-0.04em',
              fontFamily: 'Inter, sans-serif',
            }}>
              <div>{t.hero.title1}</div>
              <div style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--cream)' }}>{t.hero.title2}</div>
            </h1>
            <p style={{ fontSize: 19, lineHeight: 1.5, color: 'rgba(255,255,255,0.75)', maxWidth: 540, marginTop: 36, fontWeight: 400 }}>
              {t.hero.sub}
            </p>
            <div style={{ display: 'flex', gap: 14, marginTop: 44 }}>
              <Btn onClick={() => onNavigate('contact')} variant="primary" size="lg">{t.hero.ctaPrimary}</Btn>
              <Btn onClick={onAccess} variant="secondary" size="lg" icon={false}>{t.hero.ctaSecondary}</Btn>
            </div>
          </div>
          <div style={{
            border: '1px solid rgba(255,255,255,0.12)',
            background: 'var(--navy)',
            color: '#fff',
            padding: 28,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--cyan)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>● {t.hero.live}</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 6 }}>{t.hero.liveSub}</div>
              </div>
              <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>SCADA · 22:14:08</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 8 }}>
              <div className="mono" style={{ fontSize: 38, fontWeight: 500, color: '#fff', letterSpacing: '-0.02em' }}>{live.toLocaleString('es-AR')}</div>
              <div className="mono" style={{ fontSize: 13, color: 'var(--cyan)' }}>MW · ahora</div>
            </div>
            <Sparkline data={series} height={70} width={400} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginTop: 20, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              {[['102', 'Subest.'], ['98.7%', 'Uptime'], ['3', 'Alertas']].map(([k, l]) => (
                <div key={l}>
                  <div className="mono" style={{ fontSize: 18, fontWeight: 500 }}>{k}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Trust strip */}
        <div style={{
          marginTop: 100, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.1)',
          display: 'flex', alignItems: 'center', gap: 48,
        }}>
          <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Clientes a lo largo del país —
          </div>
          <div style={{ display: 'flex', gap: 56, alignItems: 'center', flexWrap: 'wrap', opacity: 0.6 }}>
            {['INDUSTRIA·MX', 'LOGÍSTICA·CO', 'REAL ESTATE', 'CONSUMO·MAS', 'AGRO·PAR', 'PETRO·SUR'].map(c => (
              <div key={c} className="mono" style={{ fontSize: 13, fontWeight: 500, letterSpacing: '0.05em' }}>{c}</div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }`}</style>
    </section>
  );
}

function StatsRow({ t }) {
  return (
    <section style={{ background: 'var(--cream)', padding: '120px 56px' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'end', marginBottom: 80 }}>
          <div>
            <Eyebrow>{t.stats.eyebrow}</Eyebrow>
            <h2 style={{ fontSize: 56, lineHeight: 1.05, fontWeight: 600, margin: 0, letterSpacing: '-0.025em', maxWidth: 600 }}>
              {t.stats.title}
            </h2>
          </div>
          <div style={{ paddingBottom: 8 }}>
            <p style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.6, maxWidth: 420 }}>
              Cada KPI viene de telemetría real de nuestras subestaciones y la gestión de compra de gas y energía de nuestros clientes.
            </p>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, borderTop: '1px solid var(--line-strong)' }}>
          {t.stats.items.map((s, i) => {
            const num = parseInt(s.k.replace(/[^\d]/g, ''), 10);
            const prefix = s.k.startsWith('+') ? '+' : '';
            return (
              <div key={i} style={{
                padding: '40px 32px 40px 0',
                borderRight: i < 3 ? '1px solid var(--line-strong)' : 'none',
                paddingLeft: i === 0 ? 0 : 32,
              }}>
                <div className="mono" style={{
                  fontSize: 64, fontWeight: 500, letterSpacing: '-0.03em', color: 'var(--navy)', lineHeight: 1,
                }}>
                  {prefix}<CountUp value={num} />
                </div>
                <div style={{ marginTop: 18, fontWeight: 600, fontSize: 16 }}>{s.l}</div>
                <div style={{ marginTop: 6, fontSize: 13, color: 'var(--muted)' }}>{s.s}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About({ t }) {
  return (
    <section style={{ background: '#fff', padding: '140px 56px' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 100, alignItems: 'start' }}>
        <div>
          <Eyebrow>{t.about.eyebrow}</Eyebrow>
          <Placeholder label="Equipo en obra · planta industrial" ratio="4/5" dark={true} />
          <div style={{ marginTop: 12 }} className="mono" >
            <span style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.05em' }}>FIG. 01 · TGBT · Cliente confidencial</span>
          </div>
        </div>
        <div style={{ paddingTop: 30 }}>
          <h2 style={{ fontSize: 52, lineHeight: 1.1, fontWeight: 600, margin: 0, letterSpacing: '-0.025em' }}>
            {t.about.title}
          </h2>
          <p style={{ fontSize: 18, lineHeight: 1.6, color: 'var(--ink-2)', marginTop: 36 }}>
            {t.about.body}
          </p>
          <ul style={{ listStyle: 'none', padding: 0, marginTop: 40 }}>
            {t.about.bullets.map((b, i) => (
              <li key={i} style={{
                display: 'flex', gap: 20, padding: '20px 0',
                borderTop: '1px solid var(--line)',
                borderBottom: i === t.about.bullets.length - 1 ? '1px solid var(--line)' : 'none',
              }}>
                <span className="mono" style={{ fontSize: 12, color: 'var(--petrol)', minWidth: 32 }}>0{i+1}</span>
                <span style={{ fontSize: 17, fontWeight: 500 }}>{b}</span>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 40 }}>
            <Btn variant="ghost">Conocer al equipo</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

function What({ t }) {
  const [active, setActive] = useStateL(0);
  return (
    <section id="sec-what" style={{ background: 'var(--cyan)', color: '#fff', padding: '140px 56px' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', marginBottom: 80 }}>
          <div style={{ maxWidth: 720 }}>
            <Eyebrow color="#fff">{t.what.eyebrow}</Eyebrow>
            <h2 style={{ fontSize: 56, lineHeight: 1.05, fontWeight: 600, margin: 0, letterSpacing: '-0.025em' }}>
              {t.what.title}
            </h2>
          </div>
          <div className="mono" style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.1em' }}>
            05 ÁREAS · 1 INTERLOCUTOR
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 64 }}>
          {/* Left: list of areas */}
          <div>
            {t.what.cards.map((c, i) => (
              <button key={i} onClick={() => setActive(i)} style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '28px 0', background: 'transparent',
                border: 0, borderTop: '1px solid rgba(255,255,255,0.1)',
                borderBottom: i === t.what.cards.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                color: '#fff', cursor: 'pointer', fontFamily: 'inherit',
                opacity: active === i ? 1 : 0.55,
                transition: 'opacity .2s',
              }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 24 }}>
                  <span className="mono" style={{ fontSize: 13, color: '#fff', opacity: 0.7 }}>{c.tag}</span>
                  <span style={{ fontSize: 24, fontWeight: 500, letterSpacing: '-0.01em' }}>{c.title}</span>
                  <span style={{ marginLeft: 'auto', fontSize: 20, opacity: active === i ? 1 : 0 }}>→</span>
                </div>
              </button>
            ))}
          </div>
          {/* Right: detail of active */}
          <div style={{ position: 'sticky', top: 100, alignSelf: 'start' }}>
            <Placeholder label={t.what.cards[active].title} ratio="16/10" dark={true} />
            <div style={{ marginTop: 32 }}>
              <h3 style={{ fontSize: 30, fontWeight: 500, margin: 0, letterSpacing: '-0.02em' }}>{t.what.cards[active].title}</h3>
              <p style={{ fontSize: 17, lineHeight: 1.55, color: 'rgba(255,255,255,0.7)', marginTop: 16 }}>
                {t.what.cards[active].body}
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 24 }}>
                {t.what.cards[active].items.map(it => (
                  <span key={it} className="mono" style={{
                    fontSize: 11, padding: '7px 12px', border: '1px solid rgba(255,255,255,0.25)',
                    letterSpacing: '0.05em', textTransform: 'uppercase',
                  }}>{it}</span>
                ))}
              </div>
              <div style={{ marginTop: 36 }}>
                <Btn variant="dark">Ver detalle</Btn>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function How({ t }) {
  return (
    <section id="sec-how" style={{ background: 'var(--navy)', color: '#fff', padding: '140px 56px' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 80, marginBottom: 72, alignItems: 'start' }}>
          <div>
            <Eyebrow>{t.how.eyebrow}</Eyebrow>
            <h2 style={{ fontSize: 56, lineHeight: 1.05, fontWeight: 600, margin: 0, letterSpacing: '-0.025em' }}>
              {t.how.title}
            </h2>
          </div>
          <div>
            <p style={{ fontSize: 22, lineHeight: 1.4, color: '#fff', margin: 0, fontWeight: 500, letterSpacing: '-0.01em' }}>
              {t.how.lead}
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: 'rgba(255,255,255,0.75)', marginTop: 24 }}>
              {t.how.body}
            </p>
            <div style={{ marginTop: 28, padding: '20px 24px', borderLeft: '3px solid var(--cyan)', background: 'rgba(245,130,31,0.12)' }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--cyan)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>Nuestra prioridad</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#fff' }}>{t.how.priority.replace('Nuestra prioridad: ', '').replace('Our priority: ', '')}</div>
            </div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.1)' }}>
          {t.how.steps.map((s, i) => (
            <div key={i} style={{ background: 'var(--navy-2)', padding: 36, minHeight: 280, display: 'flex', flexDirection: 'column' }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--petrol)', letterSpacing: '0.1em' }}>{s.n}</div>
              <div style={{ marginTop: 'auto' }}>
                <h3 style={{ fontSize: 22, fontWeight: 600, margin: 0, letterSpacing: '-0.01em' }}>{s.t}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.55, color: 'rgba(255,255,255,0.7)', marginTop: 12, marginBottom: 0 }}>{s.b}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cases({ t }) {
  return (
    <section id="sec-cases" style={{ background: '#fff', padding: '140px 56px' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'end', marginBottom: 80 }}>
          <div>
            <Eyebrow>{t.cases.eyebrow}</Eyebrow>
            <h2 style={{ fontSize: 56, lineHeight: 1.05, fontWeight: 600, margin: 0, letterSpacing: '-0.025em' }}>
              {t.cases.title}
            </h2>
          </div>
          <p style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.6, maxWidth: 420, paddingBottom: 8, margin: 0 }}>
            {t.cases.sub}
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
          {t.cases.items.map((c, i) => (
            <article key={i} style={{ cursor: 'pointer', transition: 'transform .2s' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}>
              <Placeholder label={`${c.sector} · ${c.year}`} ratio="4/3" dark={i % 2 === 0} />
              <div style={{ marginTop: 20 }}>
                <div className="mono" style={{ fontSize: 11, color: 'var(--petrol)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {c.sector} — {c.year}
                </div>
                <h3 style={{ fontSize: 24, fontWeight: 600, margin: '12px 0 10px', letterSpacing: '-0.015em' }}>{c.title}</h3>
                <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.55, margin: 0 }}>{c.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortalTeaser({ t, onAccess }) {
  const series1 = useLiveSeries(50, 1200, 60);
  const series2 = useLiveSeries(50, 800, 50);
  return (
    <section style={{ background: 'var(--navy-2)', color: '#fff', padding: '140px 56px' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 80, alignItems: 'center' }}>
        <div>
          <Eyebrow color="var(--cyan)">{t.portalTeaser.eyebrow}</Eyebrow>
          <h2 style={{ fontSize: 52, lineHeight: 1.05, fontWeight: 600, margin: 0, letterSpacing: '-0.025em' }}>
            {t.portalTeaser.title}
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: 'rgba(255,255,255,0.7)', marginTop: 28 }}>
            {t.portalTeaser.body}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 36 }}>
            {t.portalTeaser.bullets.map(b => (
              <div key={b} className="mono" style={{ fontSize: 12, color: 'var(--cyan)', letterSpacing: '0.05em', padding: '12px 0', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                ✓ {b}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 36 }}>
            <Btn onClick={onAccess} variant="primary" size="lg">{t.portalTeaser.cta}</Btn>
          </div>
        </div>
        <div style={{ background: 'var(--navy)', border: '1px solid rgba(255,255,255,0.08)', padding: 24, position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>● Portal · Demo</div>
            <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>cliente: cliente-demo</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div style={{ border: '1px solid rgba(255,255,255,0.1)', padding: 18 }}>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>Consumo eléctrico</div>
              <div className="mono" style={{ fontSize: 28, fontWeight: 500, marginTop: 6, letterSpacing: '-0.02em' }}>
                {Math.round(series1[series1.length-1]).toLocaleString('es-AR')} <span style={{ fontSize: 13, color: 'var(--cyan)' }}>kWh/h</span>
              </div>
              <Sparkline data={series1} height={50} width={360} />
            </div>
            <div style={{ border: '1px solid rgba(255,255,255,0.1)', padding: 18 }}>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>Consumo gas</div>
              <div className="mono" style={{ fontSize: 28, fontWeight: 500, marginTop: 6, letterSpacing: '-0.02em' }}>
                {Math.round(series2[series2.length-1]).toLocaleString('es-AR')} <span style={{ fontSize: 13, color: 'var(--cyan)' }}>m³/h</span>
              </div>
              <Sparkline data={series2} height={50} width={360} color="#E8A33D" fill="rgba(232,163,61,0.18)" />
            </div>
          </div>
          <div style={{ border: '1px solid rgba(255,255,255,0.1)', padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>Tickets activos</div>
              <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>3 ABIERTOS</div>
            </div>
            {[
              ['T-2841', 'Termografía TGBT B', 'En curso', 'var(--cyan)'],
              ['T-2840', 'Reemplazo capacitores', 'Programado', 'var(--warn)'],
              ['T-2839', 'Auditoría tarifaria Q1', 'En curso', 'var(--cyan)'],
            ].map(([id, t, st, c]) => (
              <div key={id} style={{ display: 'grid', gridTemplateColumns: '80px 1fr 110px', gap: 12, padding: '10px 0', borderTop: '1px solid rgba(255,255,255,0.05)', fontSize: 13 }}>
                <div className="mono" style={{ color: 'rgba(255,255,255,0.5)' }}>{id}</div>
                <div>{t}</div>
                <div className="mono" style={{ fontSize: 11, color: c, letterSpacing: '0.05em', textTransform: 'uppercase', textAlign: 'right' }}>● {st}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function News({ t }) {
  return (
    <section id="sec-news" style={{ background: '#fff', padding: '140px 56px' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', marginBottom: 60 }}>
          <div>
            <Eyebrow>{t.news.eyebrow}</Eyebrow>
            <h2 style={{ fontSize: 48, lineHeight: 1.05, fontWeight: 600, margin: 0, letterSpacing: '-0.025em' }}>
              {t.news.title}
            </h2>
          </div>
          <Btn variant="ghost">Ver todas</Btn>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 40 }}>
          {t.news.items.map((n, i) => (
            <article key={i} style={{ borderTop: '1px solid var(--ink)', paddingTop: 28, cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="mono" style={{ fontSize: 11, color: 'var(--petrol)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{n.tag}</span>
                <span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>{n.date}</span>
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 600, margin: '16px 0 12px', lineHeight: 1.25, letterSpacing: '-0.015em' }}>{n.title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--muted)', margin: 0 }}>{n.body}</p>
              <div style={{ marginTop: 20, fontSize: 13, fontWeight: 600 }}>Leer →</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ t }) {
  return (
    <section id="sec-contact" style={{ background: 'var(--cyan)', color: '#fff', padding: '140px 56px' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 80 }}>
        <div>
          <Eyebrow>{t.contact.eyebrow}</Eyebrow>
          <h2 style={{ fontSize: 48, lineHeight: 1.05, fontWeight: 600, margin: 0, letterSpacing: '-0.025em' }}>
            {t.contact.title}
          </h2>
          <div style={{ marginTop: 60, display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ borderTop: '1px solid var(--line-strong)', paddingTop: 16 }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Dirección</div>
              <div style={{ fontSize: 17, fontWeight: 500, marginTop: 6 }}>{t.contact.address}</div>
            </div>
            <div style={{ borderTop: '1px solid var(--line-strong)', paddingTop: 16 }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Teléfonos</div>
              {t.contact.phones.map(p => (
                <div key={p} className="mono" style={{ fontSize: 16, fontWeight: 500, marginTop: 6 }}>{p}</div>
              ))}
            </div>
            <div style={{ borderTop: '1px solid var(--line-strong)', paddingTop: 16 }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Email</div>
              <a href={`mailto:${t.contact.email}`} className="mono" style={{ fontSize: 16, fontWeight: 500, marginTop: 6, display: 'block' }}>{t.contact.email}</a>
            </div>
          </div>
        </div>
        <form style={{ background: '#fff', padding: 48, border: '1px solid var(--line)' }} onSubmit={(e) => { e.preventDefault(); alert('Demo'); }}>
          <div style={{ marginBottom: 24 }}>
            <Field label={t.contact.name} />
          </div>
          <div style={{ marginBottom: 24 }}>
            <Field label={t.contact.mail} type="email" />
          </div>
          <Field label={t.contact.message} textarea />
          <div style={{ marginTop: 32 }}>
            <Btn variant="dark" size="lg">{t.contact.send}</Btn>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, type = 'text', textarea, mono }) {
  return (
    <label style={{ display: 'block' }}>
      <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>{label}</div>
      {textarea ? (
        <textarea rows={4} style={{
          width: '100%', border: 0, borderBottom: '1px solid var(--line-strong)',
          padding: '10px 0', fontFamily: 'inherit', fontSize: 16, background: 'transparent', resize: 'vertical',
          outline: 'none',
        }} />
      ) : (
        <input type={type} style={{
          width: '100%', border: 0, borderBottom: '1px solid var(--line-strong)',
          padding: '10px 0', fontFamily: mono ? 'JetBrains Mono, monospace' : 'inherit', fontSize: 16, background: 'transparent',
          outline: 'none',
        }} />
      )}
    </label>
  );
}

function Footer({ t, lang }) {
  return (
    <footer style={{ background: 'var(--navy)', color: '#fff', padding: '80px 56px 40px' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: 64, marginBottom: 64 }}>
          <div>
            <Logo />
            <p style={{ fontSize: 28, fontWeight: 300, fontStyle: 'italic', color: 'var(--cyan)', marginTop: 28, lineHeight: 1.2, letterSpacing: '-0.01em' }}>
              {t.footer.tagline}
            </p>
          </div>
          {[
            { t: t.footer.cols.company, l: ['Quiénes somos', 'Equipo', 'Trabajá con nosotros', 'Noticias'] },
            { t: t.footer.cols.services, l: ['Asesoramiento', 'Obras', 'Eficiencia', 'Renovables', 'Mantenimiento'] },
            { t: t.footer.cols.legal, l: ['Términos', 'Privacidad', 'Cookies', 'Compliance'] },
          ].map(col => (
            <div key={col.t}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--cyan)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20 }}>{col.t}</div>
              {col.l.map(li => (
                <a key={li} href="#" style={{ display: 'block', fontSize: 14, color: 'rgba(255,255,255,0.75)', padding: '6px 0' }}>{li}</a>
              ))}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
          <div className="mono">{t.footer.rights}</div>
          <div className="mono">Andonaegui 3555 · CABA · AR</div>
        </div>
      </div>
    </footer>
  );
}

function Landing({ t, lang, setLang, onAccess }) {
  const onNavigate = (id) => {
    const map = { what: 'sec-what', how: 'sec-how', cases: 'sec-cases', news: 'sec-news', contact: 'sec-contact', services: 'sec-what' };
    const target = id === 'top' ? 0 : (document.getElementById(map[id])?.offsetTop ?? 0) - 60;
    document.getElementById('scrollroot')?.scrollTo({ top: target, behavior: 'smooth' });
  };
  return (
    <div id="scrollroot" style={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
      <Nav t={t} lang={lang} setLang={setLang} onAccess={onAccess} onNavigate={onNavigate} />
      <Hero t={t} onAccess={onAccess} onNavigate={onNavigate} />
      <StatsRow t={t} />
      <About t={t} />
      <What t={t} />
      <How t={t} />
      <Cases t={t} />
      <PortalTeaser t={t} onAccess={onAccess} />
      <News t={t} />
      <Contact t={t} />
      <Footer t={t} lang={lang} />
    </div>
  );
}

window.Landing = Landing;
