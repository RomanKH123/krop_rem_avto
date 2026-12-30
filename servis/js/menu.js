const mast = document.querySelector('.mast');
const toggle = mast.querySelector('.menu-toggle');

function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    mast.classList.toggle('expanded', open);
}

toggle.addEventListener('click', () => setMenu(!mast.classList.contains('expanded')));
document.addEventListener('click', event => {
    if (!mast.contains(event.target) || event.target.closest('a')) setMenu(false);
});
mast.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mast.classList.contains('expanded')) {
        setMenu(false);
        toggle.focus();
    }
});
mast.classList.add('interactive');
