// Shared primitives for Variation A — Institutional Cinetica
const { useState, useEffect, useRef, useMemo } = React;

// ─── Animated energy lines background (hero wow factor) ─────────────────────
function EnergyLines({ color = 'rgba(245,130,31,0.35)', pulseColor = 'rgba(255,163,80,0.85)', density = 14, height = '100%' }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf, t = 0;
    const dpr = window.devicePixelRatio || 1;
    function resize() {
      const r = canvas.getBoundingClientRect();
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      ctx.scale(dpr, dpr);
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    function draw() {
      const r = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);
      // grid of energy waves
      for (let i = 0; i < density; i++) {
        const y0 = (i / density) * r.height;
        const amp = 18 + (i % 4) * 6;
        const freq = 0.004 + (i % 3) * 0.0009;
        const speed = 0.4 + (i % 5) * 0.12;
        const op = 0.08 + (i % 4) * 0.05;
        ctx.beginPath();
        for (let x = 0; x <= r.width; x += 4) {
          const y = y0 + Math.sin(x * freq + t * speed * 0.01 + i) * amp
                       + Math.sin(x * freq * 2.3 + t * speed * 0.006) * (amp * 0.4);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = color.replace(/[\d.]+\)$/, op + ')');
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      // glowing pulse dots traveling along lines
      const dots = 8;
      for (let d = 0; d < dots; d++) {
        const i = (d * 1.7) % density;
        const y0 = (i / density) * r.height;
        const amp = 18 + ((d * 1.7) % 4) * 6;
        const freq = 0.004 + ((d * 1.7) % 3) * 0.0009;
        const speed = 0.4 + ((d * 1.7) % 5) * 0.12;
        const x = ((t * speed * 1.2 + d * 220) % (r.width + 80)) - 40;
        const y = y0 + Math.sin(x * freq + t * speed * 0.01 + i) * amp;
        const grd = ctx.createRadialGradient(x, y, 0, x, y, 30);
        grd.addColorStop(0, pulseColor);
        grd.addColorStop(1, pulseColor.replace(/[\d.]+\)$/, '0)'));
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(x, y, 30, 0, Math.PI * 2);
        ctx.fill();
      }
      t += 1;
      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [color, density]);
  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: '100%', height, pointerEvents: 'none' }} />;
}

// ─── Live energy ticker / mock chart (used in hero card + portal) ───────────
function useLiveSeries(len = 60, base = 1100, vol = 90) {
  const [data, setData] = useState(() => {
    const arr = [];
    let v = base;
    for (let i = 0; i < len; i++) {
      v += (Math.random() - 0.5) * vol;
      arr.push(Math.max(base * 0.6, v));
    }
    return arr;
  });
  useEffect(() => {
    const id = setInterval(() => {
      setData(prev => {
        const next = prev.slice(1);
        const last = prev[prev.length - 1];
        const v = Math.max(base * 0.6, last + (Math.random() - 0.5) * vol);
        next.push(v);
        return next;
      });
    }, 900);
    return () => clearInterval(id);
  }, [base, vol]);
  return data;
}

function Sparkline({ data, color = '#F5821F', fill = 'rgba(245,130,31,0.18)', height = 80, width = 320, strokeWidth = 2 }) {
  const min = Math.min(...data), max = Math.max(...data);
  const span = max - min || 1;
  const step = width / (data.length - 1);
  const pts = data.map((v, i) => [i * step, height - ((v - min) / span) * (height - 6) - 3]);
  const path = pts.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(' ');
  const area = path + ` L${width},${height} L0,${height} Z`;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} preserveAspectRatio="none">
      <path d={area} fill={fill} />
      <path d={path} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="4" fill={color} />
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="9" fill={color} opacity="0.25" />
    </svg>
  );
}

// ─── Number counter (animates on first paint) ───────────────────────────────
function CountUp({ value, format = (v) => v.toLocaleString('es-AR'), duration = 1400, className = '' }) {
  const [v, setV] = useState(0);
  const startedRef = useRef(false);
  const targetRef = useRef(null);
  useEffect(() => {
    if (startedRef.current) return;
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !startedRef.current) {
        startedRef.current = true;
        const start = performance.now();
        const raf = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setV(Math.round(value * eased));
          if (t < 1) requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }
    }, { threshold: 0.4 });
    if (targetRef.current) obs.observe(targetRef.current);
    return () => obs.disconnect();
  }, [value, duration]);
  return <span ref={targetRef} className={className}>{format(v)}</span>;
}

// ─── Placeholder image: subtly striped with mono label ──────────────────────
function Placeholder({ label, ratio = '16/9', dark = false, tone = 'cyan', style = {}, children }) {
  const bg = dark ? '#2A201D' : '#ECE4D2';
  const fg = dark ? 'rgba(245,130,31,0.65)' : 'rgba(95,80,75,0.55)';
  const stripe = dark ? 'rgba(255,255,255,0.04)' : 'rgba(42,32,29,0.05)';
  return (
    <div style={{
      aspectRatio: ratio,
      background: `repeating-linear-gradient(135deg, ${bg} 0 22px, ${stripe} 22px 23px)`,
      position: 'relative',
      overflow: 'hidden',
      ...style,
    }}>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', padding: 16 }}>
        <span className="mono" style={{ fontSize: 11, color: fg, letterSpacing: 0.5, textTransform: 'uppercase' }}>
          [ {label} ]
        </span>
      </div>
      {children}
    </div>
  );
}

// ─── Brand mark ─────────────────────────────────────────────────────────────
function Logo({ dark = false, height = 28 }) {
  // Logo Cinetica real. dark=true → wordmark oscuro para fondos claros.
  const src = dark ? '../../assets/logo-full-dark.png' : '../../assets/logo-full.png';
  return (
    <img src={src} alt="Cinetica" style={{ height, width: 'auto', display: 'block' }} />
  );
}

// ─── Button ─────────────────────────────────────────────────────────────────
function Btn({ children, variant = 'primary', onClick, icon, size = 'md', style = {} }) {
  const styles = {
    primary: { background: '#fff', color: 'var(--navy)', border: '1px solid #fff' },
    secondary: { background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.5)' },
    dark: { background: 'var(--navy)', color: '#fff', border: '1px solid var(--navy)' },
    ghost: { background: 'transparent', color: 'var(--navy)', border: '1px solid var(--line-strong)' },
    accent: { background: 'var(--cyan)', color: 'var(--navy)', border: '1px solid var(--cyan)' },
  };
  const sizes = {
    sm: { padding: '8px 14px', fontSize: 13 },
    md: { padding: '12px 22px', fontSize: 14 },
    lg: { padding: '16px 28px', fontSize: 15 },
  };
  return (
    <button onClick={onClick} style={{
      ...styles[variant], ...sizes[size],
      borderRadius: 2,
      fontWeight: 600,
      letterSpacing: '0.02em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      transition: 'all .15s',
      ...style,
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      {children}
      {icon !== false && <span style={{ display: 'inline-block', transition: 'transform .15s' }}>→</span>}
    </button>
  );
}

// ─── Section eyebrow ────────────────────────────────────────────────────────
function Eyebrow({ children, color = 'var(--petrol)' }) {
  return <div className="mono" style={{ fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color, marginBottom: 18 }}>{children}</div>;
}

Object.assign(window, { EnergyLines, useLiveSeries, Sparkline, CountUp, Placeholder, Logo, Btn, Eyebrow });
