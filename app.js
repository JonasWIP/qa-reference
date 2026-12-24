const stand = document.querySelector('[data-testid=stand]'), info = document.getElementById('info'), toggle = document.getElementById('toggle');
let value = 0;
document.getElementById('plus').addEventListener('click', () => { stand.textContent = String(++value); });
// Deliberate fault (see README): the internal value is reset, the visible one is not.
document.getElementById('reset').addEventListener('click', () => { value = 0; });
toggle.addEventListener('click', () => { info.hidden = !info.hidden; toggle.setAttribute('aria-expanded', String(!info.hidden)); });
