// Variation B · Login — Data-forward
function Login({ t, lang, setLang, onEnter, onBack }) {
  const series = useLiveSeries(60, 1200, 60);
  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', padding: 32, display: 'flex', flexDirection: 'column' }}>
      <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 16px', borderBottom: '1px solid var(--line-strong)', paddingBottom: 16 }}>
        <button onClick={onBack} style={{ background: 'transparent', border: 0, fontFamily: 'inherit', fontSize: 12, color: 'var(--navy)', cursor: 'pointer', padding: 0, letterSpacing: '0.05em' }}>{t.login.back}</button>
        <Logo dark height={22} />
        <div style={{ fontSize: 12, display: 'flex', gap: 0 }}>
          {['es', 'en'].map((l, i) => (
            <button key={l} onClick={() => setLang(l)} style={{
              background: lang === l ? 'var(--navy)' : 'transparent',
              color: lang === l ? 'var(--cyan)' : 'var(--navy)',
              border: '1px solid ' + (lang === l ? 'var(--navy)' : 'var(--line-strong)'),
              padding: '4px 10px', cursor: 'pointer', fontFamily: 'inherit',
              fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em',
              marginLeft: i ? -1 : 0,
            }}>{l}</button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 32, marginTop: 32 }}>
        {/* Live operations preview */}
        <div style={{ background: 'var(--navy)', color: '#fff', padding: 40, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <EnergyLines color="rgba(245,130,31,0.3)" density={14} />
          <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div className="mono" style={{ fontSize: 11, color: 'var(--cyan)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              ● Portal Cinetica · acceso clientes
            </div>
            <h1 className="serif" style={{ fontSize: 72, fontWeight: 400, fontStyle: 'italic', margin: '40px 0 0', letterSpacing: '-0.03em', lineHeight: 1 }}>
              Su operación, <span style={{ fontFamily: 'Inter', fontStyle: 'normal', fontWeight: 700 }}>en vivo.</span>
            </h1>
            <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)', maxWidth: 440, lineHeight: 1.55, marginTop: 24 }}>{t.portalTeaser.body}</p>
            
            {/* Mini dashboard */}
            <div style={{ marginTop: 48, background: 'var(--navy-2)', padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Demanda agregada · live</div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--cyan)' }}>● en vivo</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 4 }}>
                <div className="mono" style={{ fontSize: 44, fontWeight: 500, letterSpacing: '-0.02em' }}>{Math.round(series[series.length-1]).toLocaleString('es-AR')}</div>
                <div className="mono" style={{ fontSize: 13, color: 'var(--cyan)' }}>MW</div>
              </div>
              <Sparkline data={series} height={80} width={500} />
            </div>

            <div style={{ marginTop: 'auto', paddingTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {t.portalTeaser.bullets.map(b => (
                <span key={b} className="mono" style={{ fontSize: 11, padding: '7px 12px', border: '1px solid rgba(255,255,255,0.2)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  ✓ {b}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div style={{ background: 'var(--paper)', padding: 48, display: 'flex', flexDirection: 'column' }}>
          <form onSubmit={(e) => { e.preventDefault(); onEnter(); }} style={{ margin: 'auto', width: '100%', maxWidth: 420 }}>
            <div className="mono" style={{ fontSize: 11, color: 'var(--petrol)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>{t.login.sub}</div>
            <h2 className="serif" style={{ fontSize: 56, fontWeight: 400, fontStyle: 'italic', margin: '16px 0 0', letterSpacing: '-0.03em', lineHeight: 1, color: 'var(--navy)' }}>
              Ingresar.
            </h2>
            
            <div style={{ marginTop: 48 }}>
              <label style={{ display: 'block', marginBottom: 24 }}>
                <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>{t.login.user}</div>
                <input defaultValue="demo@cliente-demo.ar" style={{
                  width: '100%', padding: '14px 16px', border: '1px solid var(--line-strong)',
                  fontFamily: 'JetBrains Mono, monospace', fontSize: 14, background: 'var(--cream)',
                  outline: 'none', borderRadius: 4,
                }} />
              </label>
              <label style={{ display: 'block' }}>
                <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>{t.login.pass}</div>
                <input type="password" defaultValue="••••••••" style={{
                  width: '100%', padding: '14px 16px', border: '1px solid var(--line-strong)',
                  fontFamily: 'JetBrains Mono, monospace', fontSize: 14, background: 'var(--cream)',
                  outline: 'none', borderRadius: 4,
                }} />
              </label>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, fontSize: 13 }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input type="checkbox" defaultChecked /> {t.login.remember}
              </label>
              <a href="#" style={{ color: 'var(--petrol)', fontWeight: 500 }}>{t.login.forgot}</a>
            </div>
            <button type="submit" style={{
              width: '100%', marginTop: 32, background: 'var(--navy)', color: '#fff', border: 0,
              padding: '16px 24px', fontFamily: 'inherit', fontSize: 14, fontWeight: 600,
              cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              borderRadius: 4,
            }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: 'var(--cyan)' }} />
                {t.login.enter}
              </span>
              <span>→</span>
            </button>
            <div className="mono" style={{ marginTop: 24, fontSize: 11, color: 'var(--muted)', letterSpacing: '0.05em', textAlign: 'center' }}>
              {t.login.demo}
            </div>
          </form>
          <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.05em', textTransform: 'uppercase', marginTop: 32 }}>
            <span>© 2026 Cinetica</span>
            <span>SSL · ISO 27001</span>
          </div>
        </div>
      </div>
    </div>
  );
}

window.Login = Login;
