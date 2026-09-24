// Site-wide search. One request returns animals, zones, experiences and
// events, and the results are grouped on the page without a reload.

const input = document.getElementById('search-input');
const button = document.getElementById('search-button');
const results = document.getElementById('search-results');

// Event descriptions are long, so they are cut down for the result list
function shorten(text, limit) {
  if (!text || text.length <= limit) return text || '';
  return text.slice(0, limit).trimEnd() + '…';
}

async function runSearch() {
  const term = input.value.trim();

  if (term === '') {
    results.innerHTML = '<p>Type a name to search.</p>';
    return;
  }

  results.innerHTML = '<p>Searching…</p>';

  try {
    const response = await fetch(`/api/search?q=${encodeURIComponent(term)}`);

    if (!response.ok) {
      throw new Error('The server did not respond properly');
    }

    showResults(await response.json(), term);
  } catch (error) {
    results.innerHTML = '<p>Sorry, the search could not run just now. Please try again.</p>';
  }
}

function showResults(matches, term) {
  if (matches.length === 0) {
    results.innerHTML =
      `<p>Nothing matched "${term}". Try part of a name, like "shark", "dark" or "reef".</p>`;
    return;
  }

  const heading = matches.length === 1
    ? '1 result found'
    : `${matches.length} results found`;

  results.innerHTML = `<h2>${heading}</h2>`;

  // Keep the order the server sent, but start a new list at each group
  let currentGroup = '';
  let list = null;

  matches.forEach(match => {
    if (match.group_name !== currentGroup) {
      currentGroup = match.group_name;

      const groupTitle = document.createElement('h3');
      groupTitle.className = 'search-group';
      groupTitle.textContent = currentGroup;
      results.appendChild(groupTitle);

      list = document.createElement('ul');
      list.className = 'search-list';
      results.appendChild(list);
    }

    const item = document.createElement('li');
    item.className = 'search-item';
    item.innerHTML = `
      <a href="${match.link}">
        <img src="${match.image}" alt="" loading="lazy">
        <div>
          <strong>${match.title}</strong>
          <span class="scientific">${shorten(match.subtitle, 90)}</span>
          <span class="search-zone">${match.context}</span>
        </div>
      </a>
    `;
    list.appendChild(item);
  });
}

button.addEventListener('click', runSearch);

// Enter should search too, not submit anything
input.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    runSearch();
  }
});
