// Inline script that runs before React hydrates so we avoid the
// light → dark flash on first paint.
export default function ThemeScript() {
  const code = `(function(){try{var s=localStorage.getItem('theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;var d=s==='dark'||(s!=='light'&&m);document.documentElement.classList.toggle('dark',d);document.documentElement.dataset.theme=s||'system';}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
