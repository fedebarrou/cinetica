// Variation A · Portal Cinetica · Dashboard cliente
const { useState: useStateP } = React;

function Portal({ t, lang, setLang, onLogout }) {
  const [tab, setTab] = useStateP('overview');
  const series1 = useLiveSeries(80, 1200, 60);
  const series2 = useLiveSeries(80, 800, 50);
  const series3 = useLiveSeries(80, 320, 30);

  const tabs = [
    { id: 'overview', label: 'Resumen' },
    { id: 'energy', label: 'Energía eléctrica' },
    { id: 'gas', label: 'Gas natural' },
    { id: 'tickets', label: 'Tickets' },
    { id: 'billing', label: 'Facturación' },
    { id: 'reports', label: 'Reportes' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', display: 'grid', gridTemplateColumns: '240px 1fr' }}>
      {/* Sidebar */}
      <aside style={{ background: 'var(--navy)', color: '#fff', padding: '24px 0', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '0 24px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <Logo height={22} />
          <div className="mono" style={{ fontSize: 10, color: 'var(--cyan)', letterSpacing: '0.1em', marginTop: 8, textTransform: 'uppercase' }}>Portal · v3.2</div>
        </div>
        <nav style={{ padding: '20px 12px', flex: 1 }}>
          {tabs.map(tt => (
            <button key={tt.id} onClick={() => setTab(tt.id)} style={{
              display: 'block', width: '100%', textAlign: 'left',
              padding: '11px 14px', background: tab === tt.id ? 'rgba(245,130,31,0.12)' : 'transparent',
              border: 0, color: tab === tt.id ? 'var(--cyan)' : 'rgba(255,255,255,0.75)',
              fontFamily: 'inherit', fontSize: 13.5, fontWeight: 500, cursor: 'pointer',
              borderLeft: tab === tt.id ? '2px solid var(--cyan)' : '2px solid transparent',
            }}>{tt.label}</button>
          ))}
        </nav>
        <div style={{ padding: '16px 24px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>CLIENTE</div>
          <div style={{ fontSize: 13, fontWeight: 600 }}>[Empresa cliente]</div>
          <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>ID · 02841</div>
          <button onClick={onLogout} className="mono" style={{ marginTop: 16, background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', fontSize: 11, padding: '6px 10px', cursor: 'pointer', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            ← Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ minWidth: 0 }}>
        {/* Topbar */}
        <div style={{ padding: '20px 40px', background: '#fff', borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', gap: 24 }}>
          <div>
            <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Resumen operativo</div>
            <h1 style={{ fontSize: 22, fontWeight: 600, margin: '4px 0 0', letterSpacing: '-0.01em' }}>Buen día.</h1>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', padding: '6px 10px', border: '1px solid var(--line-strong)' }}>
              ● EN VIVO · 22:14:08
            </div>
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
        </div>

        {/* Content */}
        <div style={{ padding: '32px 40px' }}>
          {/* KPI strip */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
            {[
              { l: 'Consumo eléctrico', v: Math.round(series1[series1.length-1]).toLocaleString('es-AR'), u: 'kWh/h', d: '+2.4%', s: series1, color: 'var(--petrol)' },
              { l: 'Consumo gas', v: Math.round(series2[series2.length-1]).toLocaleString('es-AR'), u: 'm³/h', d: '-1.1%', s: series2, color: 'var(--warn)' },
              { l: 'Factor de potencia', v: '0.962', u: 'cosφ', d: '+0.003', s: series3, color: 'var(--cyan)' },
              { l: 'Ahorro estimado', v: '—', u: 'consultar', d: '', color: 'var(--cyan)' },
            ].map((k, i) => (
              <div key={i} style={{ background: '#fff', padding: 20, border: '1px solid var(--line)' }}>
                <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{k.l}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 8 }}>
                  <div className="mono" style={{ fontSize: 28, fontWeight: 500, letterSpacing: '-0.02em' }}>{k.v}</div>
                  <div className="mono" style={{ fontSize: 11, color: k.color }}>{k.u}</div>
                </div>
                <div className="mono" style={{ fontSize: 11, color: k.d.startsWith('-') ? '#cc6666' : '#5fa57a', marginTop: 4 }}>{k.d} vs ayer</div>
                {k.s && <div style={{ marginTop: 8 }}><Sparkline data={k.s} height={32} width={300} color={k.color} fill={k.color === 'var(--warn)' ? 'rgba(232,163,61,0.18)' : 'rgba(15,76,92,0.15)'} strokeWidth={1.5} /></div>}
              </div>
            ))}
          </div>

          {/* Main grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
            {/* Big chart */}
            <div style={{ background: '#fff', padding: 24, border: '1px solid var(--line)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <div>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Demanda eléctrica · últimas 24h</div>
                  <div style={{ fontSize: 18, fontWeight: 600, marginTop: 4 }}>28.840 kWh acumulados</div>
                </div>
                <div style={{ display: 'flex', gap: 4 }}>
                  {['24H', '7D', '30D', 'YTD'].map((p, i) => (
                    <button key={p} className="mono" style={{
                      padding: '5px 11px', fontSize: 11, letterSpacing: '0.05em', cursor: 'pointer', fontFamily: 'inherit',
                      background: i === 0 ? 'var(--navy)' : '#fff',
                      color: i === 0 ? '#fff' : 'var(--ink)',
                      border: '1px solid var(--line-strong)',
                    }}>{p}</button>
                  ))}
                </div>
              </div>
              <div style={{ position: 'relative', height: 280 }}>
                {/* Y axis labels */}
                <div style={{ position: 'absolute', left: 0, top: 0, bottom: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 40 }}>
                  {[1400, 1200, 1000, 800, 600].map(v => (
                    <div key={v} className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>{v}</div>
                  ))}
                </div>
                <div style={{ position: 'absolute', left: 44, right: 0, top: 0, bottom: 24 }}>
                  <Sparkline data={series1} height={256} width={800} color="var(--petrol)" fill="rgba(15,76,92,0.12)" strokeWidth={2} />
                  {/* Grid lines overlay */}
                  <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    {[0,1,2,3,4].map(i => (
                      <div key={i} style={{ borderTop: '1px dashed rgba(10,31,46,0.06)' }} />
                    ))}
                  </div>
                </div>
                <div style={{ position: 'absolute', left: 44, right: 0, bottom: 0, display: 'flex', justifyContent: 'space-between' }}>
                  {['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'].map(h => (
                    <div key={h} className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>{h}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Alertas */}
            <div style={{ background: '#fff', padding: 24, border: '1px solid var(--line)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 16 }}>
                <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Alertas activas</div>
                <div className="mono" style={{ fontSize: 12, color: 'var(--warn)' }}>3</div>
              </div>
              {[
                { t: 'Pico de demanda', s: 'TGBT-B · 14:32', l: 'media', c: 'var(--warn)' },
                { t: 'FP por debajo de 0.95', s: 'Planta 2 · 13:48', l: 'baja', c: 'var(--cyan)' },
                { t: 'Tarifa MEM revisable', s: 'Q1 2026', l: 'oportunidad', c: '#5fa57a' },
              ].map((a, i) => (
                <div key={i} style={{ padding: '14px 0', borderTop: i ? '1px solid var(--line)' : '1px solid transparent' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{a.t}</span>
                    <span className="mono" style={{ fontSize: 10, color: a.c, letterSpacing: '0.05em', textTransform: 'uppercase' }}>● {a.l}</span>
                  </div>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>{a.s}</div>
                </div>
              ))}
              <button className="mono" style={{ marginTop: 12, background: 'transparent', border: '1px solid var(--line-strong)', padding: '8px 12px', fontSize: 11, cursor: 'pointer', fontFamily: 'inherit', letterSpacing: '0.05em', textTransform: 'uppercase', width: '100%' }}>
                Ver historial →
              </button>
            </div>
          </div>

          {/* Bottom row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16, marginTop: 16 }}>
            {/* Tickets */}
            <div style={{ background: '#fff', padding: 24, border: '1px solid var(--line)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Tickets de mantenimiento</div>
                <button className="mono" style={{ background: 'var(--navy)', color: '#fff', border: 0, padding: '6px 12px', fontSize: 11, cursor: 'pointer', fontFamily: 'inherit', letterSpacing: '0.05em', textTransform: 'uppercase' }}>+ Nuevo</button>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--line-strong)' }}>
                    {['ID', 'Asunto', 'Subestación', 'Asignado', 'Estado', 'Vence'].map(h => (
                      <th key={h} className="mono" style={{ textAlign: 'left', padding: '8px 0', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.05em', textTransform: 'uppercase', fontWeight: 500 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['T-2841', 'Termografía TGBT B', 'BA-04', 'J. Pérez', 'En curso', '30/03', 'var(--cyan)'],
                    ['T-2840', 'Reemplazo banco capacitores', 'BA-02', 'M. López', 'Programado', '02/04', 'var(--warn)'],
                    ['T-2839', 'Auditoría tarifaria Q1', '—', 'Cinetica Adv.', 'En curso', '15/04', 'var(--cyan)'],
                    ['T-2838', 'PAT galpón 3', 'BA-04', 'J. Pérez', 'Cerrado', '12/03', '#5fa57a'],
                    ['T-2837', 'Ensayo diferenciales', 'BA-01', 'R. Díaz', 'Cerrado', '08/03', '#5fa57a'],
                  ].map((r, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--line)' }}>
                      <td className="mono" style={{ padding: '12px 0', color: 'var(--muted)' }}>{r[0]}</td>
                      <td style={{ padding: '12px 0', fontWeight: 500 }}>{r[1]}</td>
                      <td className="mono" style={{ padding: '12px 0' }}>{r[2]}</td>
                      <td style={{ padding: '12px 0' }}>{r[3]}</td>
                      <td className="mono" style={{ padding: '12px 0', fontSize: 11, color: r[6], letterSpacing: '0.05em', textTransform: 'uppercase' }}>● {r[4]}</td>
                      <td className="mono" style={{ padding: '12px 0', color: 'var(--muted)' }}>{r[5]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Próximas facturas / contratos */}
            <div style={{ background: '#fff', padding: 24, border: '1px solid var(--line)' }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 16 }}>Próximos vencimientos</div>
              {[
                { c: 'EDENOR', d: '28/03', a: 'AR$ 12.4M', s: 'En revisión', sc: 'var(--warn)' },
                { c: 'CAMMESA', d: '03/04', a: 'AR$ 8.1M', s: 'OK', sc: '#5fa57a' },
                { c: 'METROGAS', d: '07/04', a: 'AR$ 3.2M', s: 'OK', sc: '#5fa57a' },
                { c: 'YPF Boca pozo', d: '12/04', a: 'AR$ 5.6M', s: 'Pendiente', sc: 'var(--cyan)' },
              ].map((f, i) => (
                <div key={i} style={{ padding: '14px 0', borderTop: i ? '1px solid var(--line)' : '1px solid transparent' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{f.c}</span>
                    <span className="mono" style={{ fontSize: 13, fontWeight: 500 }}>{f.a}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                    <span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>Vence {f.d}</span>
                    <span className="mono" style={{ fontSize: 10, color: f.sc, letterSpacing: '0.05em', textTransform: 'uppercase' }}>● {f.s}</span>
                  </div>
                </div>
              ))}
              <button className="mono" style={{ marginTop: 16, background: 'var(--cyan)', color: 'var(--navy)', border: 0, padding: '10px 12px', fontSize: 11, cursor: 'pointer', fontFamily: 'inherit', letterSpacing: '0.05em', textTransform: 'uppercase', width: '100%', fontWeight: 700 }}>
                Solicitar revisión tarifaria
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

window.Portal = Portal;
