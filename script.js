// Interacciones de la página, independientes de los juegos.
document.querySelectorAll('[data-reset]').forEach(b => b.addEventListener('click', () => { const marco = document.getElementById(b.dataset.reset); marco.src = marco.getAttribute('src'); }));
document.querySelectorAll('[data-full]').forEach(b => b.addEventListener('click', async () => { const marco = document.getElementById(b.dataset.full); try { if (!marco.requestFullscreen) throw Error(); await marco.requestFullscreen(); marco.focus(); } catch { window.open(marco.src, '_blank', 'noopener'); } }));
const sprites = document.querySelectorAll('[data-sprite]'); let frame = 0; let activo = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const boton = document.getElementById('animar');
function estado(){boton.textContent = activo ? 'Pausar animaciones' : 'Activar animaciones'; boton.setAttribute('aria-pressed', String(activo));}
setInterval(() => { if (!activo || document.hidden) return; frame = (frame + 1) % 4; sprites.forEach(img => img.src = 'assets/' + img.dataset.sprite + frame + '.png'); }, 180);
if (boton) { boton.addEventListener('click', () => { activo = !activo; estado(); }); estado(); }

