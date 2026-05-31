// Variation B · App shell — routes between landing / login / portal
const { useState: useStateAppB, useEffect: useEffectAppB } = React;

function App() {
  const hashRoute = () => {
    const h = (window.location.hash || '').replace('#', '');
    return (h === 'portal' || h === 'login') ? h : 'landing';
  };
  const [route, setRoute] = useStateAppB(hashRoute);
  const [lang, setLang] = useStateAppB('es');
  const t = window.COPY[lang];

  useEffectAppB(() => {
    const onHash = () => setRoute(hashRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const go = (r) => {
    setRoute(r);
    window.location.hash = r === 'landing' ? '' : r;
  };

  if (route === 'login') {
    return <Login t={t} lang={lang} setLang={setLang} onEnter={() => go('portal')} onBack={() => go('landing')} />;
  }
  if (route === 'portal') {
    return <Portal t={t} lang={lang} setLang={setLang} onLogout={() => go('landing')} />;
  }
  return <Landing t={t} lang={lang} setLang={setLang} onAccess={() => go('login')} />;
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
