// Variation B · Portal — Data-forward dashboard
const { useState: useStatePB } = React;

function Portal({ t, lang, setLang, onLogout }) {
  const [tab, setTab] = useStatePB('overview');
  const series1 = useLiveSeries(80, 1200, 60);
  const series2 = useLiveSeries(80, 820, 50);
  const series3 = useLiveSeries(80, 320, 25);

  const tabs = [
    { id: 'overview', label: 'Resumen' },
    { id: 'energy', label: 'Energía' },
    { id: 'gas', label: 'Gas natural' },
    { id: 'tickets', label: 'Tickets' },
    { id: 'billing', label: 'Facturación' },
    { id: 'reports', label: 'Reportes' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)' }}>
      {/* Top bar */}
      <header style={{ background: 'var(--paper)', borderBottom: '1px solid var(--line-strong)', padding: '14px 32px', display: 'grid', gridTemplateColumns: 'auto 1fr auto', alignItems: 'center', gap: 32 }}>
        <Logo dark height={22} />
        <nav style={{ display: 'flex', gap: 0, justifyContent: 'center' }}>
          {tabs.map(tt => (
            <button key={tt.id} onClick={() => setTab(tt.id)} style={{
              background: tab === tt.id ? 'var(--navy)' : 'transparent',
              color: tab === tt.id ? 'var(--cyan)' : 'var(--navy)',
              border: 0, padding: '8px 18px', fontFamily: 'inherit',
              fontSize: 13, fontWeight: 500, cursor: 'pointer',
              borderRadius: 999,
            }}>{tt.label}</button>
          ))}
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="mono" style={{ fontSize: 11, color: 'var(--good)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            ● 22:14:08
          </div>
          <div className="mono" style={{ fontSize: 11, display: 'flex' }}>
            {['es','en'].map((l,i) => (
              <button key={l} onClick={() => setLang(l)} style={{
                background: lang === l ? 'var(--navy)' : 'transparent', color: lang === l ? 'var(--cyan)' : 'var(--navy)',
                border: '1px solid '+ (lang === l ? 'var(--navy)' : 'var(--line-strong)'),
                padding: '4px 9px', cursor: 'pointer', fontFamily: 'inherit',
                fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginLeft: i?-1:0,
              }}>{l}</button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 12px', background: 'var(--cream)', borderRadius: 999 }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--navy)', color: 'var(--cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600 }}>U</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600 }}>[Usuario]</div>
              <div className="mono" style={{ fontSize: 9, color: 'var(--muted)' }}>[Empresa]</div>
            </div>
            <button onClick={onLogout} style={{ background: 'transparent', border: 0, cursor: 'pointer', fontSize: 14, color: 'var(--muted)', padding: 4 }}>↗</button>
          </div>
        </div>
      </header>

      <main style={{ padding: 32 }}>
        {/* Hero strip */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'end', marginBottom: 24 }}>
          <div>
            <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>● Resumen operativo · 22:14 · ART</div>
            <h1 className="serif" style={{ fontSize: 44, lineHeight: 1, fontWeight: 400, fontStyle: 'italic', margin: 0, letterSpacing: '-0.025em' }}>
              Buen día<span style={{ fontFamily: 'Inter', fontStyle: 'normal', fontWeight: 700 }}>.</span>
            </h1>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="mono" style={{ background: 'var(--paper)', border: '1px solid var(--line-strong)', padding: '8px 14px', fontFamily: 'inherit', fontSize: 11, letterSpacing: '0.05em', textTransform: 'uppercase', cursor: 'pointer' }}>Exportar PDF</button>
            <button className="mono" style={{ background: 'var(--navy)', color: '#fff', border: 0, padding: '8px 14px', fontFamily: 'inherit', fontSize: 11, letterSpacing: '0.05em', textTransform: 'uppercase', cursor: 'pointer' }}>+ Nuevo ticket</button>
          </div>
        </div>

        {/* KPI row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 16 }}>
          {[
            { l: 'Consumo eléctrico', v: Math.round(series1[series1.length-1]).toLocaleString('es-AR'), u: 'kWh/h', d: '+2.4%', s: series1, color: 'var(--petrol)', f: 'rgba(15,76,92,0.12)' },
            { l: 'Consumo gas', v: Math.round(series2[series2.length-1]).toLocaleString('es-AR'), u: 'm³/h', d: '-1.1%', s: series2, color: 'var(--warn)', f: 'rgba(232,163,61,0.15)' },
            { l: 'Factor de potencia', v: '0.962', u: 'cosφ', d: '+0.003', s: series3, color: 'var(--good)', f: 'rgba(95,165,122,0.15)' },
            { l: 'Ahorro estimado', v: '—', u: 'consultar', d: '', color: 'var(--cyan)' },
          ].map((k, i) => (
            <div key={i} style={{ background: i === 3 ? 'var(--navy)' : 'var(--paper)', color: i === 3 ? '#fff' : 'var(--navy)', padding: 24, position: 'relative', overflow: 'hidden' }}>
              {i === 3 && <EnergyLines color="rgba(245,130,31,0.25)" density={7} />}
              <div style={{ position: 'relative' }}>
                <div className="mono" style={{ fontSize: 11, color: i === 3 ? 'rgba(255,255,255,0.65)' : 'var(--muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{k.l}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 12 }}>
                  <div className="mono" style={{ fontSize: 38, fontWeight: 500, letterSpacing: '-0.025em' }}>{k.v}</div>
                  <div className="mono" style={{ fontSize: 12, color: i === 3 ? 'var(--cyan)' : k.color }}>{k.u}</div>
                </div>
                <div className="mono" style={{ fontSize: 11, color: k.d.startsWith('-') ? '#cc6666' : (i === 3 ? 'var(--cyan)' : 'var(--good)'), marginTop: 6 }}>{k.d} vs ayer</div>
                {k.s && <div style={{ marginTop: 10 }}><Sparkline data={k.s} height={36} width={300} color={k.color} fill={k.f} strokeWidth={1.5} /></div>}
              </div>
            </div>
          ))}
        </div>

        {/* Big chart + side */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 16 }}>
          <div style={{ background: 'var(--paper)', padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Demanda eléctrica · 24h</div>
                <div className="serif" style={{ fontSize: 28, fontWeight: 400, fontStyle: 'italic', marginTop: 4, letterSpacing: '-0.02em' }}>
                  28.840 <span style={{ fontFamily: 'Inter', fontStyle: 'normal', fontWeight: 700, fontSize: 18 }}>kWh acum.</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                {['24H', '7D', '30D', 'YTD'].map((p, i) => (
                  <button key={p} className="mono" style={{
                    padding: '6px 12px', fontSize: 11, letterSpacing: '0.05em', cursor: 'pointer', fontFamily: 'inherit',
                    background: i === 0 ? 'var(--navy)' : 'var(--cream)',
                    color: i === 0 ? '#fff' : 'var(--navy)',
                    border: 0, borderRadius: 4,
                  }}>{p}</button>
                ))}
              </div>
            </div>
            <div style={{ position: 'relative', height: 260 }}>
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 40 }}>
                {[1400, 1200, 1000, 800, 600].map(v => (
                  <div key={v} className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>{v}</div>
                ))}
              </div>
              <div style={{ position: 'absolute', left: 44, right: 0, top: 0, bottom: 24 }}>
                <Sparkline data={series1} height={236} width={760} color="var(--petrol)" fill="rgba(15,76,92,0.1)" strokeWidth={2} />
                <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  {[0,1,2,3,4].map(i => <div key={i} style={{ borderTop: '1px dashed rgba(10,31,46,0.06)' }} />)}
                </div>
              </div>
              <div style={{ position: 'absolute', left: 44, right: 0, bottom: 0, display: 'flex', justifyContent: 'space-between' }}>
                {['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'].map(h => (
                  <div key={h} className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>{h}</div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--navy)', color: '#fff', padding: 24, position: 'relative', overflow: 'hidden' }}>
            <EnergyLines color="rgba(245,130,31,0.2)" density={8} />
            <div style={{ position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
                <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Alertas activas</div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--warn)' }}>03</div>
              </div>
              {[
                { t: 'Pico de demanda', s: 'TGBT-B · 14:32', l: 'media', c: 'var(--warn)' },
                { t: 'FP por debajo de 0.95', s: 'Planta 2 · 13:48', l: 'baja', c: 'var(--cyan)' },
                { t: 'Tarifa MEM revisable', s: 'Q1 2026', l: 'opp.', c: 'var(--good)' },
              ].map((a, i) => (
                <div key={i} style={{ padding: '16px 0', borderTop: i ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{a.t}</span>
                    <span className="mono" style={{ fontSize: 10, color: a.c, letterSpacing: '0.05em', textTransform: 'uppercase' }}>● {a.l}</span>
                  </div>
                  <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{a.s}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row: tickets + billing */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
          <div style={{ background: 'var(--paper)', padding: 24 }}>
            <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 16 }}>Tickets de mantenimiento</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr>
                  {['ID', 'Asunto', 'Subest.', 'Asignado', 'Estado', 'Vence'].map(h => (
                    <th key={h} className="mono" style={{ textAlign: 'left', padding: '8px 0', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 500, borderBottom: '1px solid var(--line-strong)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['T-2841', 'Termografía TGBT B', 'BA-04', 'J. Pérez', 'En curso', '30/03', 'var(--cyan)'],
                  ['T-2840', 'Reemplazo capacitores', 'BA-02', 'M. López', 'Programado', '02/04', 'var(--warn)'],
                  ['T-2839', 'Auditoría tarifaria Q1', '—', 'Cinetica', 'En curso', '15/04', 'var(--cyan)'],
                  ['T-2838', 'PAT galpón 3', 'BA-04', 'J. Pérez', 'Cerrado', '12/03', 'var(--good)'],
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

          <div style={{ background: 'var(--paper)', padding: 24 }}>
            <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 16 }}>Próximos vencimientos</div>
            {[
              { c: 'EDENOR', d: '28/03', a: 'AR$ 12.4M', s: 'En revisión', sc: 'var(--warn)' },
              { c: 'CAMMESA', d: '03/04', a: 'AR$ 8.1M', s: 'OK', sc: 'var(--good)' },
              { c: 'METROGAS', d: '07/04', a: 'AR$ 3.2M', s: 'OK', sc: 'var(--good)' },
              { c: 'YPF Boca pozo', d: '12/04', a: 'AR$ 5.6M', s: 'Pendiente', sc: 'var(--cyan)' },
            ].map((f, i) => (
              <div key={i} style={{ padding: '14px 0', borderBottom: '1px solid var(--line)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{f.c}</span>
                  <span className="mono" style={{ fontSize: 13 }}>{f.a}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>Vence {f.d}</span>
                  <span className="mono" style={{ fontSize: 10, color: f.sc, letterSpacing: '0.05em', textTransform: 'uppercase' }}>● {f.s}</span>
                </div>
              </div>
            ))}
            <button className="mono" style={{ marginTop: 16, background: 'var(--cyan)', color: 'var(--navy)', border: 0, padding: '12px 16px', fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', letterSpacing: '0.05em', textTransform: 'uppercase', width: '100%' }}>
              Solicitar revisión tarifaria →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

window.Portal = Portal;
