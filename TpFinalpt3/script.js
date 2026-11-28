const dialog = document.querySelector('#game-dialog');
const frame = document.querySelector('#game-frame');
const games = {aventura:{url:'tpfinalparte1/index.html',title:'El diario de Henry Jones',help:'Hacé clic dentro del juego para comenzar. Activá el sonido si el navegador lo solicita.'},videojuego:{url:'tpfinalparte2/index.html',title:'El desafío de la cueva',help:'Hacé clic dentro del juego. Enter para empezar, flechas para moverte y R para reiniciar.'}};
document.querySelectorAll('[data-game]').forEach(button=>button.addEventListener('click',()=>{const game=games[button.dataset.game];document.querySelector('#game-title').textContent=game.title;document.querySelector('#game-help').textContent=game.help;document.querySelector('#external-game').href=game.url;frame.src=game.url;dialog.showModal();}));
document.querySelector('#close-game').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>frame.removeAttribute('src'));
