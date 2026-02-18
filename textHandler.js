export { setClock };

function setClock(date) {
    const countdown = document.querySelector('.countdown')
    countdown.textContent = `${date.days}:${date.hours}:${date.minutes}:${date.seconds}`
}

