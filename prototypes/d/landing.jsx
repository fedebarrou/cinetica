// Variation B · Landing — Data-forward / editorial-technical
const { useState: useStateLB, useEffect: useEffectLB } = React;

function NavB({ t, lang, setLang, onAccess, onNavigate }) {
  const [scrolled, setScrolled] = useStateLB(false);
  useEffectLB(() => {
    const el = document.getElementById('scrollroot');
    if (!el) return;
    const h = () => setScrolled(el.scrollTop > 30);
    el.addEventListener('scroll', h);
    return () => el.removeEventListener('scroll', h);
  }, []);
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: scrolled ? 'rgba(245,241,232,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
      transition: 'background .2s, border .2s',
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '20px 48px', display: 'grid', gridTemplateColumns: 'auto 1fr auto', alignItems: 'center', gap: 32 }}>
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('top'); }}><Logo dark /></a>
        <nav style={{ display: 'flex', gap: 0, justifyContent: 'center' }}>
          {[
            { id: 'what', label: t.nav.what },
            { id: 'how', label: t.nav.how },
            { id: 'cases', label: t.nav.cases },
            { id: 'portal', label: t.nav.access },
            { id: 'news', label: t.nav.news },
            { id: 'contact', label: t.nav.contact },
          ].map((l, i) => (
            <button key={l.id} onClick={() => onNavigate(l.id)} style={{
              background: 'transparent', border: 0, color: 'var(--navy)', fontSize: 13.5,
              padding: '10px 18px', cursor: 'pointer', fontWeight: 500, fontFamily: 'inherit',
              opacity: 0.7, transition: 'opacity .15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.opacity = 1; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = 0.7; }}>
              {l.label}
            </button>
          ))}
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="mono" style={{ fontSize: 12, display: 'flex', gap: 0 }}>
            {['es', 'en'].map((l, i) => (
              <button key={l} onClick={() => setLang(l)} style={{
                background: lang === l ? 'var(--navy)' : 'transparent',
                color: lang === l ? 'var(--cyan)' : 'var(--navy)',
                border: '1px solid ' + (lang === l ? 'var(--navy)' : 'var(--line-strong)'),
                padding: '5px 10px', cursor: 'pointer', fontFamily: 'inherit',
                fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em',
                marginLeft: i ? -1 : 0,
              }}>{l}</button>
            ))}
          </div>
          <button onClick={onAccess} style={{
            background: 'var(--navy)', color: '#fff', border: 0,
            padding: '10px 18px', fontFamily: 'inherit', fontSize: 13.5, fontWeight: 600,
            cursor: 'pointer', display: 'inline-flex', gap: 8, alignItems: 'center',
            borderRadius: 999,
          }}>
            <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: 'var(--cyan)' }} />
            {t.nav.access}
          </button>
        </div>
      </div>
    </header>
  );
}

function HeroB({ t, onAccess, onNavigate }) {
  const series = useLiveSeries(50, 1200, 70);
  const live = Math.round(series[series.length - 1]);
  const gas = useLiveSeries(50, 820, 40);
  return (
    <section style={{ position: 'relative', padding: '40px 48px 80px', background: 'var(--cream)' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {/* Top eyebrow strip */}
        <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--line-strong)', marginBottom: 56, fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          <span><span style={{ display: 'inline-block', width: 8, height: 8, background: 'var(--good)', borderRadius: '50%', marginRight: 8, boxShadow: '0 0 10px var(--good)', verticalAlign: 'middle' }} />Sistemas operativos · 102 / 102 subestaciones</span>
          <span>BUENOS AIRES · 22:14:08 · ART</span>
          <span>{t.hero.eyebrow}</span>
        </div>

        {/* Main hero */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 56, alignItems: 'end' }}>
          <div>
            <h1 style={{
              fontSize: 'clamp(72px, 9.5vw, 148px)',
              lineHeight: 0.95, fontWeight: 500, margin: 0,
              letterSpacing: '-0.045em', color: 'var(--navy)',
            }}>
              <span className="serif" style={{ fontStyle: 'italic', fontWeight: 400 }}>{t.hero.title1}</span>
              <br />
              <span style={{ fontWeight: 700 }}>{t.hero.title2}</span>
            </h1>
            <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'start' }}>
              <p style={{ fontSize: 18, lineHeight: 1.5, color: 'var(--ink-2)', margin: 0 }}>
                {t.hero.sub}
              </p>
              <div>
                <button onClick={() => onNavigate('contact')} style={{
                  background: 'var(--navy)', color: '#fff', border: 0,
                  padding: '16px 24px', fontFamily: 'inherit', fontSize: 14.5, fontWeight: 600,
                  cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  width: '100%', borderRadius: 4, letterSpacing: '0.01em',
                }}>
                  {t.hero.ctaPrimary}
                  <span style={{ marginLeft: 16 }}>→</span>
                </button>
                <button onClick={onAccess} style={{
                  background: 'transparent', color: 'var(--navy)', border: '1px solid var(--line-strong)',
                  padding: '14px 24px', fontFamily: 'inherit', fontSize: 14, fontWeight: 500,
                  cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  width: '100%', borderRadius: 4, marginTop: 10,
                }}>
                  {t.hero.ctaSecondary}
                  <span>↗</span>
                </button>
              </div>
            </div>
          </div>

          {/* Live data hero card */}
          <div style={{ background: 'var(--cyan)', color: '#fff', borderRadius: 8, padding: 28, position: 'relative', overflow: 'hidden' }}>
            <EnergyLines color="rgba(255,255,255,0.42)" density={10} pulseColor="rgba(255,255,255,0.9)" />
            <div style={{ position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 22, alignItems: 'center' }}>
                <div className="mono" style={{ fontSize: 11, color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  <span style={{ display: 'inline-block', width: 7, height: 7, background: '#fff', borderRadius: '50%', marginRight: 8, boxShadow: '0 0 10px rgba(255,255,255,0.8)' }} />
                  GESTIÓN EN VIVO
                </div>
                <div className="mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>SCADA · 1HZ</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <div className="mono" style={{ fontSize: 56, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1 }}>{live.toLocaleString('es-AR')}</div>
                <div className="mono" style={{ fontSize: 13, color: 'var(--cream)' }}>MW</div>
              </div>
              <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 6 }}>
                Demanda agregada · 102 subestaciones
              </div>
              <div style={{ marginTop: 16 }}>
                <Sparkline data={series} height={60} width={400} color="#fff" fill="rgba(255,255,255,0.18)" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 20, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <div>
                  <div className="mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Gas natural · m³/h</div>
                  <div className="mono" style={{ fontSize: 22, fontWeight: 500, marginTop: 4 }}>{Math.round(gas[gas.length-1]).toLocaleString('es-AR')}</div>
                </div>
                <div>
                  <div className="mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Uptime · 30D</div>
                  <div className="mono" style={{ fontSize: 22, fontWeight: 500, marginTop: 4 }}>99.94<span style={{ fontSize: 13, color: 'var(--cream)' }}>%</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service tiles row */}
        <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 1, background: 'var(--line-strong)', border: '1px solid var(--line-strong)' }}>
          {t.what.cards.map((c, i) => (
            <button key={i} onClick={() => onNavigate('what')} style={{
              background: 'var(--cream)', padding: '24px 20px', border: 0, textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit',
              transition: 'background .15s',
              minHeight: 160, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--cream)'; }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--petrol)', letterSpacing: '0.08em' }}>{c.tag}</div>
              <div>
                <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: '-0.01em', lineHeight: 1.2 }}>{c.title}</div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', marginTop: 10, letterSpacing: '0.02em' }}>{c.items[0]} · {c.items[1]}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsB({ t }) {
  const series = useLiveSeries(40, 1100, 50);
  return (
    <section style={{ background: 'var(--paper)', padding: '120px 48px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--line-strong)', marginBottom: 64, fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          <span>02 · {t.stats.eyebrow.replace(/—\s*/,'')}</span>
          <span>YEAR TO DATE · 2026</span>
        </div>
        <h2 className="serif" style={{ fontSize: 80, lineHeight: 0.98, fontWeight: 400, fontStyle: 'italic', margin: 0, letterSpacing: '-0.03em', maxWidth: 1100, color: 'var(--navy)' }}>
          Una operación <span style={{ fontFamily: 'Inter', fontStyle: 'normal', fontWeight: 700 }}>medible</span>, no una promesa.
        </h2>

        <div style={{ marginTop: 72, display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gridTemplateRows: 'auto auto', gap: 16 }}>
          <div style={{ gridRow: '1 / 3', background: 'var(--cyan)', color: '#fff', padding: 36, position: 'relative', overflow: 'hidden' }}>
            <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.85)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{t.stats.items[3].l}</div>
            <div className="mono" style={{ fontSize: 120, fontWeight: 500, letterSpacing: '-0.04em', lineHeight: 1, marginTop: 20, color: '#fff' }}>
              <CountUp value={21000} />
            </div>
            <div className="mono" style={{ fontSize: 14, color: 'rgba(255,255,255,0.85)', marginTop: 4 }}>MWh gestionados / año</div>
            <div style={{ marginTop: 40 }}>
              <Sparkline data={series} height={120} width={700} color="#fff" fill="rgba(255,255,255,0.18)" strokeWidth={2.5} />
            </div>
            <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.25)', display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <div className="mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Fuente</div>
                <div className="mono" style={{ fontSize: 12, marginTop: 4 }}>SCADA + facturación cliente</div>
              </div>
              <div>
                <div className="mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Var YoY</div>
                <div className="mono" style={{ fontSize: 12, marginTop: 4, color: '#fff' }}>+8.3%</div>
              </div>
            </div>
          </div>

          {[0,1,2].map(i => {
            const s = t.stats.items[i];
            const num = parseInt(s.k.replace(/[^\d]/g, ''), 10);
            const prefix = s.k.startsWith('+') ? '+' : '';
            return (
              <div key={i} style={{ background: i === 2 ? 'var(--navy)' : 'var(--cream)', color: i === 2 ? '#fff' : 'var(--navy)', padding: 28, gridColumn: i === 2 ? '2 / 4' : 'auto' }}>
                <div className="mono" style={{ fontSize: 11, color: i === 2 ? 'var(--cyan)' : 'var(--petrol)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{s.l}</div>
                <div className="mono" style={{ fontSize: 60, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1, marginTop: 18 }}>
                  {prefix}<CountUp value={num} />
                </div>
                <div className="mono" style={{ fontSize: 12, color: i === 2 ? 'rgba(255,255,255,0.6)' : 'var(--muted)', marginTop: 10 }}>{s.s}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AboutB({ t }) {
  return (
    <section style={{ background: 'var(--cream)', padding: '120px 48px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--line-strong)', marginBottom: 64, fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          <span>03 · {t.about.eyebrow.replace(/—\s*/,'')}</span>
          <span>CABA · ARGENTINA</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 80, alignItems: 'start' }}>
          <h2 className="serif" style={{ fontSize: 64, lineHeight: 1.05, fontWeight: 400, fontStyle: 'italic', margin: 0, letterSpacing: '-0.025em', color: 'var(--navy)' }}>
            Un equipo multidisciplinario obsesionado con la <span style={{ fontFamily: 'Inter', fontStyle: 'normal', fontWeight: 700 }}>eficiencia</span> de cada kWh.
          </h2>
          <div>
            <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--ink-2)', margin: 0 }}>
              {t.about.body}
            </p>
            <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                ['27', 'años en el mercado'],
                ['62', 'profesionales'],
                ['24/7', 'guardia activa'],
                ['ISO', '50.001 · 9.001'],
              ].map(([k, l]) => (
                <div key={l} style={{ borderTop: '1px solid var(--line-strong)', paddingTop: 14 }}>
                  <div className="mono" style={{ fontSize: 32, fontWeight: 500, letterSpacing: '-0.02em' }}>{k}</div>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
          {[
            { l: 'Sede CABA · sala BT/MT', r: '4/3' },
            { l: 'Equipo de mantenimiento', r: '4/3' },
            { l: 'Subestación cliente · BA-04', r: '4/3' },
          ].map((p, i) => (
            <Placeholder key={i} label={p.l} ratio={p.r} dark={false} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatB({ t }) {
  const [active, setActive] = useStateLB(0);
  return (
    <section id="sec-what" style={{ background: 'var(--paper)', padding: '120px 48px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--line-strong)', marginBottom: 64, fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          <span>04 · {t.what.eyebrow.replace(/—\s*/,'')}</span>
          <span>05 ÁREAS · 1 INTERLOCUTOR</span>
        </div>
        <h2 className="serif" style={{ fontSize: 64, lineHeight: 1.05, fontWeight: 400, fontStyle: 'italic', margin: 0, letterSpacing: '-0.025em', color: 'var(--navy)', maxWidth: 1100 }}>
          {t.what.title}
        </h2>

        <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
          {t.what.cards.map((c, i) => (
            <button key={i} onClick={() => setActive(i)} style={{
              padding: '14px 12px', background: active === i ? 'var(--navy)' : 'transparent',
              color: active === i ? '#fff' : 'var(--navy)',
              border: '1px solid ' + (active === i ? 'var(--navy)' : 'var(--line-strong)'),
              fontFamily: 'inherit', cursor: 'pointer', textAlign: 'left',
              transition: 'all .15s',
            }}>
              <div className="mono" style={{ fontSize: 10, color: active === i ? 'var(--cyan)' : 'var(--petrol)', letterSpacing: '0.08em' }}>{c.tag}</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 6, letterSpacing: '-0.01em' }}>{c.title}</div>
            </button>
          ))}
        </div>

        <div style={{ marginTop: 32, background: 'var(--cream)', padding: 48, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>
          <div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--petrol)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{t.what.cards[active].tag} · {t.what.cards[active].title}</div>
            <h3 className="serif" style={{ fontSize: 48, fontWeight: 400, fontStyle: 'italic', margin: '12px 0 0', letterSpacing: '-0.02em', lineHeight: 1.05, color: 'var(--navy)' }}>
              {t.what.cards[active].body}
            </h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 32 }}>
              {t.what.cards[active].items.map(it => (
                <span key={it} className="mono" style={{
                  fontSize: 11, padding: '7px 12px', background: '#fff', border: '1px solid var(--line-strong)',
                  letterSpacing: '0.04em',
                }}>{it}</span>
              ))}
            </div>
            <div style={{ marginTop: 36, display: 'flex', gap: 12 }}>
              <button style={{ background: 'var(--navy)', color: '#fff', border: 0, padding: '12px 20px', fontFamily: 'inherit', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                Ver detalle →
              </button>
              <button style={{ background: 'transparent', color: 'var(--navy)', border: '1px solid var(--line-strong)', padding: '12px 20px', fontFamily: 'inherit', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
                Casos relacionados
              </button>
            </div>
          </div>
          <div>
            <Placeholder label={t.what.cards[active].title} ratio="4/3" dark={false} />
            <div className="mono" style={{ marginTop: 14, fontSize: 11, color: 'var(--muted)', letterSpacing: '0.05em' }}>
              FIG. 0{active+1} · Proyecto reciente bajo NDA
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowB({ t }) {
  return (
    <section id="sec-how" style={{ background: 'var(--navy)', color: '#fff', padding: '120px 48px', position: 'relative', overflow: 'hidden' }}>
      <EnergyLines color="rgba(245,130,31,0.2)" density={20} />
      <div style={{ position: 'relative', maxWidth: 1400, margin: '0 auto' }}>
        <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.15)', marginBottom: 64, fontSize: 11, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          <span>05 · {t.how.eyebrow.replace(/—\s*/,'')}</span>
          <span>METODOLOGÍA CINETICA</span>
        </div>
        <h2 className="serif" style={{ fontSize: 64, lineHeight: 1.05, fontWeight: 400, fontStyle: 'italic', margin: 0, letterSpacing: '-0.025em', maxWidth: 1000, color: '#fff' }}>
          {t.how.lead}
        </h2>
        <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 64, alignItems: 'start' }}>
          <p style={{ fontSize: 17, lineHeight: 1.65, color: 'rgba(255,255,255,0.75)', margin: 0 }}>
            {t.how.body}
          </p>
          <div style={{ padding: '24px 28px', borderLeft: '3px solid var(--cyan)', background: 'rgba(245,130,31,0.08)' }}>
            <div className="mono" style={{ fontSize: 11, color: 'var(--cyan)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>Nuestra prioridad</div>
            <div style={{ fontSize: 18, fontWeight: 600, color: '#fff', lineHeight: 1.35 }}>{t.how.priority.replace('Nuestra prioridad: ', '').replace('Our priority: ', '')}</div>
          </div>
        </div>
        <div style={{ marginTop: 72, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, position: 'relative' }}>
          <div style={{ position: 'absolute', top: 30, left: '12%', right: '12%', borderTop: '1px dashed rgba(255,255,255,0.2)' }} />
          {t.how.steps.map((s, i) => (
            <div key={i} style={{ position: 'relative' }}>
              <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'var(--cyan)', color: 'var(--navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, position: 'relative', zIndex: 1 }}>
                <span className="mono" style={{ fontSize: 18, fontWeight: 600 }}>{s.n}</span>
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 600, margin: 0, letterSpacing: '-0.015em' }}>{s.t}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.55, color: 'rgba(255,255,255,0.65)', marginTop: 12, marginBottom: 0 }}>{s.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CasesB({ t }) {
  return (
    <section id="sec-cases" style={{ background: 'var(--cream)', padding: '120px 48px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--line-strong)', marginBottom: 64, fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          <span>06 · {t.cases.eyebrow.replace(/—\s*/,'')}</span>
          <span>03 / 47 SELECCIONADOS</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64, alignItems: 'end', marginBottom: 64 }}>
          <h2 className="serif" style={{ fontSize: 64, lineHeight: 1.05, fontWeight: 400, fontStyle: 'italic', margin: 0, letterSpacing: '-0.025em', color: 'var(--navy)' }}>
            Confianza que se gana <span style={{ fontFamily: 'Inter', fontStyle: 'normal', fontWeight: 700 }}>en obra.</span>
          </h2>
          <p style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>{t.cases.sub}</p>
        </div>
        {t.cases.items.map((c, i) => (
          <article key={i} style={{
            display: 'grid', gridTemplateColumns: '120px 1fr 1.4fr 1fr',
            gap: 32, padding: '40px 0', borderTop: '1px solid var(--line-strong)',
            borderBottom: i === t.cases.items.length - 1 ? '1px solid var(--line-strong)' : 'none',
            alignItems: 'center', cursor: 'pointer',
            transition: 'background .15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--cream-2)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
            <div>
              <div className="mono" style={{ fontSize: 11, color: 'var(--petrol)', letterSpacing: '0.05em' }}>0{i+1} · {c.year}</div>
              <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', marginTop: 6, textTransform: 'uppercase' }}>{c.sector}</div>
            </div>
            <h3 className="serif" style={{ fontSize: 34, fontWeight: 400, fontStyle: 'italic', margin: 0, letterSpacing: '-0.015em', lineHeight: 1, color: 'var(--navy)' }}>
              {c.title}
            </h3>
            <p style={{ fontSize: 15, color: 'var(--ink-2)', lineHeight: 1.55, margin: 0 }}>{c.body}</p>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: 24, color: 'var(--navy)' }}>→</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PortalB({ t, onAccess }) {
  const s1 = useLiveSeries(60, 1200, 60);
  const s2 = useLiveSeries(60, 820, 50);
  const s3 = useLiveSeries(60, 320, 25);
  return (
    <section id="sec-portal" style={{ background: 'var(--paper)', padding: '120px 48px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--line-strong)', marginBottom: 64, fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          <span>07 · {t.portalTeaser.eyebrow.replace(/—\s*/,'')}</span>
          <span>DISPONIBLE 24/7</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'end', marginBottom: 56 }}>
          <h2 className="serif" style={{ fontSize: 64, lineHeight: 1.05, fontWeight: 400, fontStyle: 'italic', margin: 0, letterSpacing: '-0.025em', color: 'var(--navy)' }}>
            Su operación, <span style={{ fontFamily: 'Inter', fontStyle: 'normal', fontWeight: 700 }}>una sola pantalla.</span>
          </h2>
          <div>
            <p style={{ fontSize: 17, lineHeight: 1.55, color: 'var(--ink-2)', margin: 0 }}>{t.portalTeaser.body}</p>
            <button onClick={onAccess} style={{
              marginTop: 24, background: 'var(--navy)', color: '#fff', border: 0,
              padding: '14px 24px', fontFamily: 'inherit', fontSize: 14, fontWeight: 600,
              cursor: 'pointer', display: 'inline-flex', gap: 10, alignItems: 'center',
            }}>
              <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: 'var(--cyan)' }} />
              {t.portalTeaser.cta} →
            </button>
          </div>
        </div>

        {/* Big dashboard preview */}
        <div style={{ background: 'var(--navy)', color: '#fff', padding: 24, border: '1px solid var(--navy)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 16 }}>
            {[
              { l: 'Consumo eléctrico · kWh/h', s: s1, c: 'var(--cyan)', f: 'rgba(245,130,31,0.18)' },
              { l: 'Consumo gas · m³/h', s: s2, c: 'var(--warn)', f: 'rgba(232,163,61,0.18)' },
              { l: 'Factor de potencia · cosφ', s: s3, c: 'var(--good)', f: 'rgba(95,165,122,0.18)' },
            ].map((k, i) => (
              <div key={i} style={{ background: 'var(--navy-2)', padding: 20 }}>
                <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{k.l}</div>
                <div className="mono" style={{ fontSize: 34, fontWeight: 500, letterSpacing: '-0.02em', marginTop: 8 }}>
                  {i === 2 ? '0.962' : Math.round(k.s[k.s.length-1]).toLocaleString('es-AR')}
                </div>
                <div style={{ marginTop: 8 }}>
                  <Sparkline data={k.s} height={48} width={400} color={k.c} fill={k.f} strokeWidth={1.5} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
            <div style={{ background: 'var(--navy-2)', padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Demanda · últimas 24h</div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--cyan)' }}>● en vivo</div>
              </div>
              <Sparkline data={s1} height={140} width={800} color="var(--cyan)" fill="rgba(245,130,31,0.12)" strokeWidth={2} />
              <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>
                {['00h','04h','08h','12h','16h','20h','24h'].map(h => <span key={h}>{h}</span>)}
              </div>
            </div>
            <div style={{ background: 'var(--navy-2)', padding: 24 }}>
              <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 14 }}>Alertas activas · 3</div>
              {[
                ['Pico TGBT-B', '14:32', 'var(--warn)'],
                ['FP &lt; 0.95', '13:48', 'var(--cyan)'],
                ['Tarifa MEM Q1', 'oportunidad', 'var(--good)'],
              ].map(([t, ts, c], i) => (
                <div key={i} style={{ padding: '10px 0', borderTop: i ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 13, fontWeight: 500 }} dangerouslySetInnerHTML={{ __html: t }} />
                    <span className="mono" style={{ fontSize: 10, color: c, letterSpacing: '0.05em' }}>●</span>
                  </div>
                  <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{ts}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function NewsB({ t }) {
  return (
    <section id="sec-news" style={{ background: 'var(--cream)', padding: '120px 48px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--line-strong)', marginBottom: 56, fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          <span>08 · {t.news.eyebrow.replace(/—\s*/,'')}</span>
          <span>ACTUALIZADO HOY</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 48 }}>
          <h2 className="serif" style={{ fontSize: 56, lineHeight: 1.05, fontWeight: 400, fontStyle: 'italic', margin: 0, letterSpacing: '-0.025em', color: 'var(--navy)' }}>{t.news.title}</h2>
          <button style={{ background: 'transparent', border: '1px solid var(--line-strong)', padding: '10px 18px', fontFamily: 'inherit', fontSize: 13, cursor: 'pointer' }}>Ver archivo →</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24 }}>
          {t.news.items.map((n, i) => (
            <article key={i} style={{ background: i === 0 ? 'var(--cyan)' : '#fff', color: i === 0 ? '#fff' : 'var(--navy)', padding: 28, cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
              {i === 0 && <EnergyLines color="rgba(255,255,255,0.25)" density={8} pulseColor="rgba(255,255,255,0.9)" />}
              <div style={{ position: 'relative' }}>
                <div className="mono" style={{ fontSize: 11, color: i === 0 ? 'rgba(255,255,255,0.9)' : 'var(--petrol)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{n.tag} · {n.date}</div>
                <h3 className="serif" style={{ fontSize: i === 0 ? 32 : 22, fontWeight: 400, fontStyle: 'italic', margin: '16px 0 12px', lineHeight: 1.15, letterSpacing: '-0.015em' }}>{n.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.55, color: i === 0 ? 'rgba(255,255,255,0.7)' : 'var(--muted)', margin: 0 }}>{n.body}</p>
                <div style={{ marginTop: 20, fontSize: 13, fontWeight: 600 }}>Leer nota →</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactB({ t }) {
  return (
    <section id="sec-contact" style={{ background: 'var(--paper)', padding: '120px 48px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--line-strong)', marginBottom: 64, fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          <span>09 · {t.contact.eyebrow.replace(/—\s*/,'')}</span>
          <span>RESPUESTA EN 24HS</span>
        </div>
        <h2 className="serif" style={{ fontSize: 72, lineHeight: 1.02, fontWeight: 400, fontStyle: 'italic', margin: 0, letterSpacing: '-0.03em', color: 'var(--navy)', maxWidth: 1100 }}>
          Cuéntenos de su operación. <span style={{ fontFamily: 'Inter', fontStyle: 'normal', fontWeight: 700 }}>Le respondemos en 24 hs.</span>
        </h2>
        <div style={{ marginTop: 72, display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 64 }}>
          <div>
            <div style={{ borderTop: '1px solid var(--line-strong)', padding: '20px 0' }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Dirección</div>
              <div style={{ fontSize: 17, fontWeight: 500, marginTop: 8 }}>{t.contact.address}</div>
            </div>
            <div style={{ borderTop: '1px solid var(--line-strong)', padding: '20px 0' }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Teléfonos</div>
              {t.contact.phones.map(p => (
                <div key={p} className="mono" style={{ fontSize: 15, fontWeight: 500, marginTop: 6 }}>{p}</div>
              ))}
            </div>
            <div style={{ borderTop: '1px solid var(--line-strong)', padding: '20px 0' }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Email</div>
              <a href={`mailto:${t.contact.email}`} className="mono" style={{ fontSize: 15, fontWeight: 500, marginTop: 6, display: 'block' }}>{t.contact.email}</a>
            </div>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); alert('Demo'); }} style={{ background: 'var(--cream)', padding: 48 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
              <label>
                <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>{t.contact.name}</div>
                <input style={{ width: '100%', border: 0, borderBottom: '1px solid var(--line-strong)', padding: '10px 0', fontFamily: 'inherit', fontSize: 16, background: 'transparent', outline: 'none' }} />
              </label>
              <label>
                <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>{t.contact.mail}</div>
                <input type="email" style={{ width: '100%', border: 0, borderBottom: '1px solid var(--line-strong)', padding: '10px 0', fontFamily: 'inherit', fontSize: 16, background: 'transparent', outline: 'none' }} />
              </label>
            </div>
            <label>
              <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>{t.contact.message}</div>
              <textarea rows={4} style={{ width: '100%', border: 0, borderBottom: '1px solid var(--line-strong)', padding: '10px 0', fontFamily: 'inherit', fontSize: 16, background: 'transparent', outline: 'none', resize: 'vertical' }} />
            </label>
            <button style={{ marginTop: 32, background: 'var(--navy)', color: '#fff', border: 0, padding: '14px 28px', fontFamily: 'inherit', fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'inline-flex', gap: 10, alignItems: 'center' }}>
              {t.contact.send} →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function FooterB({ t }) {
  return (
    <footer style={{ background: 'var(--navy)', color: '#fff', padding: '80px 48px 32px', position: 'relative', overflow: 'hidden' }}>
      <EnergyLines color="rgba(245,130,31,0.15)" density={10} />
      <div style={{ position: 'relative', maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 56, marginBottom: 80 }}>
          <div>
            <Logo />
            <p className="serif" style={{ fontSize: 40, fontStyle: 'italic', fontWeight: 400, color: 'var(--cyan)', marginTop: 32, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              {t.footer.tagline}
            </p>
          </div>
          {[
            { t: t.footer.cols.company, l: ['Quiénes somos', 'Equipo', 'Trabajá con nosotros', 'Noticias', 'Sustentabilidad'] },
            { t: t.footer.cols.services, l: ['Asesoramiento', 'Obras', 'Eficiencia', 'Renovables', 'Mantenimiento'] },
            { t: t.footer.cols.legal, l: ['Términos', 'Privacidad', 'Cookies', 'Compliance'] },
          ].map(col => (
            <div key={col.t}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--cyan)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20 }}>{col.t}</div>
              {col.l.map(li => (
                <a key={li} href="#" style={{ display: 'block', fontSize: 14, color: 'rgba(255,255,255,0.7)', padding: '6px 0' }}>{li}</a>
              ))}
            </div>
          ))}
        </div>
        <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.12)', fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          <span>{t.footer.rights}</span>
          <span>ANDONAEGUI 3555 · CABA · AR</span>
          <span>ISO 9001 · ISO 50001 · ISO 27001</span>
        </div>
      </div>
    </footer>
  );
}

function LandingB({ t, lang, setLang, onAccess }) {
  const onNavigate = (id) => {
    const map = { what: 'sec-what', how: 'sec-how', cases: 'sec-cases', news: 'sec-news', contact: 'sec-contact', portal: 'sec-portal', services: 'sec-what' };
    const target = id === 'top' ? 0 : (document.getElementById(map[id])?.offsetTop ?? 0) - 60;
    document.getElementById('scrollroot')?.scrollTo({ top: target, behavior: 'smooth' });
  };
  return (
    <div id="scrollroot" style={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
      <NavB t={t} lang={lang} setLang={setLang} onAccess={onAccess} onNavigate={onNavigate} />
      <HeroB t={t} onAccess={onAccess} onNavigate={onNavigate} />
      <StatsB t={t} />
      <AboutB t={t} />
      <WhatB t={t} />
      <HowB t={t} />
      <CasesB t={t} />
      <PortalB t={t} onAccess={onAccess} />
      <NewsB t={t} />
      <ContactB t={t} />
      <FooterB t={t} />
    </div>
  );
}

window.Landing = LandingB;
