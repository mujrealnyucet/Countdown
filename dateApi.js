export { fetchHoliday, getOffset };

async function fetchHoliday(countryCode) {
  try {
    const response = await fetch(`https://date.nager.at/api/v3/NextPublicHolidays/${countryCode}`)

    if (!response.ok) {
      throw new Error("Could not fetch resource")
    }

    const data = await response.json();

    const nextHoliday = {
      name: `${data[0].localName} (${data[0].name})`,
      dateText: new Date(data[0].date).toLocaleDateString(),
      dateObject: new Date(data[0].date)
    };

    return await nextHoliday;

  }
  catch (error) {
    console.log(error);
  }
}

function getOffset(targetDate) {
  const now = new Date().getTime();
  const diff = targetDate - now;

  const timeLeft = {
    days: format(Math.floor(diff / (1000 * 60 * 60 * 24))),
    hours: format(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))),
    minutes: format(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))),
    seconds: format(Math.floor((diff % (1000 * 60)) / 1000)),
  }

  //console.log(timeLeft) // Debugging
  return timeLeft;
}

function format(number) {
    return String(number).padStart(2, '0');
}