const clock = document.querySelector('[data-clock]');
const updateClock = () => {
    if (!clock) return;
    clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
};
updateClock();
setInterval(updateClock, 60000);

document.querySelectorAll('[data-year]').forEach((year) => { year.textContent = new Date().getFullYear(); });
