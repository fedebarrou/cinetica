// Variation A · Login screen — Acceso clientes
function Login({ t, lang, setLang, onEnter, onBack }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', minHeight: '100vh' }}>
      <div style={{ background: 'var(--navy)', color: '#fff', position: 'relative', overflow: 'hidden', padding: 56, display: 'flex', flexDirection: 'column' }}>
        <EnergyLines color="rgba(245,130,31,0.35)" density={12} />
        <div style={{ position: 'relative' }}>
          <Logo />
        </div>
        <div style={{ position: 'relative', marginTop: 'auto' }}>
          <div className="mono" style={{ fontSize: 11, color: 'var(--cyan)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 28 }}>
            ● {t.hero.live}
          </div>
          <h2 style={{ fontSize: 56, lineHeight: 1.05, fontWeight: 600, margin: 0, letterSpacing: '-0.025em' }}>
            {t.portalTeaser.title}
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.55, color: 'rgba(255,255,255,0.7)', maxWidth: 440, marginTop: 24 }}>
            {t.portalTeaser.body}
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 36, flexWrap: 'wrap' }}>
            {t.portalTeaser.bullets.map(b => (
              <span key={b} className="mono" style={{ fontSize: 11, padding: '7px 12px', border: '1px solid rgba(255,255,255,0.2)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                ✓ {b}
              </span>
            ))}
          </div>
        </div>
        <div style={{ position: 'relative', marginTop: 64, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between' }}>
          <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>SISTEMA OPERATIVO · v3.2</div>
          <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>22:14:08 · ART</div>
        </div>
      </div>

      <div style={{ background: 'var(--cream)', padding: '56px 56px 40px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={onBack} style={{ background: 'transparent', border: 0, fontFamily: 'inherit', fontSize: 14, color: 'var(--ink)', cursor: 'pointer', padding: 0 }}>
            {t.login.back}
          </button>
          <div className="mono" style={{ fontSize: 12, display: 'flex', gap: 2, padding: 3, border: '1px solid var(--line-strong)' }}>
            {['es', 'en'].map(l => (
              <button key={l} onClick={() => setLang(l)} style={{
                background: lang === l ? 'var(--navy)' : 'transparent',
                color: lang === l ? '#fff' : 'var(--navy)',
                border: 0, padding: '4px 10px', cursor: 'pointer', fontFamily: 'inherit',
                fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em',
              }}>{l}</button>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <form onSubmit={(e) => { e.preventDefault(); onEnter(); }} style={{ width: '100%', maxWidth: 420 }}>
            <Eyebrow>● {t.login.sub}</Eyebrow>
            <h1 style={{ fontSize: 48, fontWeight: 600, margin: 0, letterSpacing: '-0.025em', lineHeight: 1 }}>
              {t.login.title}
            </h1>
            <div style={{ marginTop: 48 }}>
              <label style={{ display: 'block', marginBottom: 28 }}>
                <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>{t.login.user}</div>
                <input defaultValue="demo@cliente-demo.ar" style={{ width: '100%', border: 0, borderBottom: '1px solid var(--line-strong)', padding: '10px 0', fontFamily: 'JetBrains Mono, monospace', fontSize: 16, background: 'transparent', outline: 'none' }} />
              </label>
              <label style={{ display: 'block', marginBottom: 16 }}>
                <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>{t.login.pass}</div>
                <input type="password" defaultValue="••••••••••" style={{ width: '100%', border: 0, borderBottom: '1px solid var(--line-strong)', padding: '10px 0', fontFamily: 'JetBrains Mono, monospace', fontSize: 16, background: 'transparent', outline: 'none' }} />
              </label>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 24, fontSize: 13 }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input type="checkbox" defaultChecked /> {t.login.remember}
              </label>
              <a href="#" style={{ color: 'var(--petrol)', fontWeight: 500 }}>{t.login.forgot}</a>
            </div>
            <div style={{ marginTop: 40 }}>
              <Btn variant="dark" size="lg" style={{ width: '100%', justifyContent: 'center' }}>{t.login.enter}</Btn>
            </div>
            <div className="mono" style={{ marginTop: 24, fontSize: 11, color: 'var(--muted)', letterSpacing: '0.05em', textAlign: 'center' }}>
              {t.login.demo}
            </div>
          </form>
        </div>
        <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', display: 'flex', justifyContent: 'space-between' }}>
          <span>© 2026 Cinetica S.A.</span>
          <span>SSL · ISO 27001 · TLS 1.3</span>
        </div>
      </div>
    </div>
  );
}

window.Login = Login;
