import { fetchHoliday, getOffset } from './dateApi.js';
import { setClock } from './textHandler.js';
let clock;

window.onload = function () {
  countrySelect.reset();
}

document.querySelector('.country-select').addEventListener('change', (event) => { switchCountry(event.target.id); });

function switchCountry(countryCode) {
  fetchHoliday(countryCode).then(holiday => {
    document.querySelector(`.countdown`).textContent = 'Načítám...'
    document.querySelector(`.holiday-name`).textContent = holiday.name;
    document.querySelector(`.holiday-date`).textContent = holiday.dateText;

    if (clock) { clearInterval(clock) }
    clock = setInterval(() => {
      setClock(
        getOffset(holiday.dateObject)
      )
    }, 1000);
  });
}