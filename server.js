const express = require('express'), http = require('http'), { Server } = require('socket.io');
const app = express(), srv = http.createServer(app), io = new Server(srv, { maxHttpBufferSize: 1e5 });
app.use(express.static('public', { maxAge: '7d', setHeaders: (res, p) => { if (p.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache'); } }));
app.get('/healthz', (q, r) => r.send('ok'));
const TCS = [1, 3, 5, 10, 15, 30], wait = new Map();
const clean = s => String(s || 'Jugador').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 16) || 'Jugador';
const unq = s => { for (const [k, v] of wait) if (v === s) wait.delete(k); };
function leave(s) { const g = s.data.g; if (!g) return; s.data.g = null; s.to(g).emit('left'); s.leave(g); }
io.on('connection', s => {
  s.on('seek', d => {
    d = d || {}; const tc = +d.tc; if (!TCS.includes(tc)) return;
    unq(s); leave(s); s.data.nick = clean(d.nick);
    const w = wait.get(tc);
    if (w && w !== s && w.connected) {
      wait.delete(tc);
      const g = 'g' + Math.random().toString(36).slice(2, 10), a = Math.random() < .5 ? 'w' : 'b';
      s.data.g = w.data.g = g; s.join(g); w.join(g);
      w.emit('start', { me: a, tc, opp: s.data.nick });
      s.emit('start', { me: a === 'w' ? 'b' : 'w', tc, opp: w.data.nick });
    } else wait.set(tc, s);
  });
  s.on('cancel', () => unq(s));
  s.on('mv', d => { if (s.data.g && d && Array.isArray(d.l) && d.l.length < 1000) s.to(s.data.g).emit('mv', d); });
  s.on('over', d => { if (s.data.g) s.to(s.data.g).emit('over', d); });
  s.on('leave', () => leave(s));
  s.on('disconnect', () => { unq(s); leave(s); });
});
srv.listen(process.env.PORT || 3000, () => console.log('NiChess listo'));
