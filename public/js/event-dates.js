// Event detail page: reloads the list of dates with AJAX when the
// visitor picks a different year, so the page itself is never reloaded.

const yearSelect = document.querySelector('#event-year');
const dateBox = document.querySelector('#event-dates');

if (yearSelect && dateBox) {
  const slug = dateBox.dataset.slug;

  // Turns 2026-03-14 into "Saturday 14 March 2026"
  function formatDate(value) {
    const date = new Date(value + 'T00:00:00');

    return date.toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  // Builds the summary sentence shown above the list
  function buildSummary(dates, year) {
    const stillToCome = dates.filter(date => date.has_passed === 0).length;

    if (dates.length === 0) {
      return 'This event did not run in ' + year + '.';
    }

    if (stillToCome === 0) {
      return 'All ' + dates.length + ' dates in ' + year + ' have already taken place.';
    }

    return stillToCome + ' of ' + dates.length + ' dates in ' + year + ' are still to come.';
  }

  async function loadDates() {
    const year = yearSelect.value;
    dateBox.innerHTML = '<p>Loading the dates…</p>';

    try {
      const response = await fetch('/api/events/' + slug + '?year=' + year);

      if (!response.ok) throw new Error('The dates could not be loaded.');

      const dates = await response.json();

      const items = dates.map(function (date) {
        return '<li><time datetime="' + date.event_date + '">' +
          formatDate(date.event_date) + '</time>' +
          '<span class="date-status ' + (date.has_passed ? 'past' : 'upcoming') + '">' +
          (date.has_passed ? 'Already taken place' : 'Upcoming') + '</span></li>';
      }).join('');

      dateBox.innerHTML =
        '<p class="event-summary">' + buildSummary(dates, year) + '</p>' +
        '<ul class="date-list">' + items + '</ul>';

      // Keep the address bar in step with the year being shown
      history.replaceState(null, '', '?year=' + year);
    } catch (error) {
      dateBox.innerHTML = '<p class="error">The dates could not be loaded. Please try again.</p>';
    }
  }

  yearSelect.addEventListener('change', loadDates);

  // Reformat the server-rendered dates into long form on first load
  loadDates();
}
