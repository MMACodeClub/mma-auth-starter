// Künstliche Daten, nur bis zum Neuladen der Seite.
const mode = new URLSearchParams(location.search).get('test') || 'lea';
const user = mode === 'out' ? null : {
  id: mode === 'sam' ? 'u_bbbbbbbbbbbbbbbb' : 'u_aaaaaaaaaaaaaaaa',
  name: mode === 'sam' ? 'Sam' : 'Lea',
};
const preview = document.createElement('aside');
preview.style.cssText = 'background:#f8b900;color:#191919;padding:.8rem;text-align:center';
preview.innerHTML = '<strong>Lokale Vorschau · Beispieldaten</strong> &nbsp; <a href="?test=lea">Lea</a> · <a href="?test=sam">Sam</a> · <a href="?test=empty">Leer</a> · <a href="?test=error">Fehler</a> · <a href="?test=out">Abmelden</a>';
document.body.prepend(preview);
document.querySelectorAll('[data-mma-show]').forEach(el => el.hidden = (el.dataset.mmaShow === 'in') !== Boolean(user));
document.querySelectorAll('[data-mma]').forEach(el => el.textContent = user?.[el.dataset.mma] || '');
document.querySelector('[data-mma-login]').onclick = () => location.search = '?test=lea';
document.querySelector('[data-mma-logout]').onclick = () => location.search = '?test=out';
window.mmaAuth = {
  user: async () => user,
  async fetch(path, options = {}) {
    await new Promise(resolve => setTimeout(resolve, 200));
    if (!user) return Response.json({}, { status: 401 });
    if (mode === 'error') return Response.json({ error: 'Simulierter Verbindungsfehler' }, { status: 503 });
    return Response.json(simulate(path.split('?')[0], options.method, JSON.parse(options.body || '{}')));
  },
};

let notes = mode === 'empty' ? [] : [{ id: 1, text: mode === 'sam' ? 'Farbpalette testen' : 'Meine erste Projektidee' }];
function simulate(path, method, body) {
  if (method === 'POST') notes.unshift({ id: Date.now(), text: body.text });
  if (method === 'PATCH') notes.find(note => note.id === body.id).text = body.text;
  if (method === 'DELETE') notes = notes.filter(note => note.id !== body.id);
  return notes;
}
