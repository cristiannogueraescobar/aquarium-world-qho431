const yearSelect = document.getElementById('year-select');
const categorySelect = document.getElementById('category-select');
const results = document.getElementById('event-results');

const today = new Date().toISOString().slice(0, 10);
const thisYear = String(new Date().getFullYear());

const categoryNames = {
  'access': 'Behind the scenes',
  'after-dark': 'After dark',
  'talks': 'Talks',
  'family': 'Family',
  'seasonal': 'Seasonal'
};

// Turn 2026-03-14 into 14 March 2026
function formatDate(value) {
  const date = new Date(value + 'T00:00:00Z');
  return date.toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  });
}

async function loadYears() {
  const response = await fetch('/api/event-years');
  const years = await response.json();

  years.forEach(year => {
    const option = document.createElement('option');
    option.value = year;
    option.textContent = year;
    if (year === thisYear) option.selected = true;
    yearSelect.appendChild(option);
  });
}

async function loadEvents() {
  results.innerHTML = '<p>Loading the programme…</p>';

  try {
    const url = `/api/events?year=${yearSelect.value}&category=${categorySelect.value}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('The server did not respond properly');
    }

    showEvents(await response.json());
  } catch (error) {
    results.innerHTML = '<p>Sorry, the programme could not be loaded. Please try again.</p>';
  }
}

function showEvents(events) {
  if (events.length === 0) {
    results.innerHTML = '<p>No events of that type in this year.</p>';
    return;
  }

  results.innerHTML = '<ul class="event-list"></ul>';
  const list = results.querySelector('.event-list');

  events.forEach(event => {
    const isPast = event.last_date < today;
    const isWeekly = event.occurrences > 1;

    const when = isWeekly
      ? `Every week · ${event.occurrences} dates`
      : formatDate(event.first_date);

    const item = document.createElement('li');
    item.className = 'event-card' + (isPast ? ' is-past' : '');
    item.innerHTML = `
      <a href="/events/${event.slug}?year=${yearSelect.value}">
        <img src="/images/events/${event.image}" alt="">
        <div class="event-body">
          <p class="event-meta">
            <span class="event-tag">${categoryNames[event.category]}</span>
            ${isPast ? '<span class="event-past">Finished</span>' : ''}
          </p>
          <h2>${event.title}</h2>
          <p class="event-when">${when}</p>
        </div>
      </a>
    `;
    list.appendChild(item);
  });
}

yearSelect.addEventListener('change', loadEvents);
categorySelect.addEventListener('change', loadEvents);

// Fill the year selector first, then load that year's programme
loadYears().then(loadEvents);