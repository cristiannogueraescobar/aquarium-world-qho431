const input = document.getElementById('search-input');
const button = document.getElementById('search-button');
const results = document.getElementById('search-results');

async function runSearch() {
  const term = input.value.trim();

  if (term === '') {
    results.innerHTML = '<p>Type an animal name to search.</p>';
    return;
  }

  results.innerHTML = '<p>Searching…</p>';

  try {
    const response = await fetch(`/api/search?q=${encodeURIComponent(term)}`);

    if (!response.ok) {
      throw new Error('The server did not respond properly');
    }

    const animals = await response.json();
    showResults(animals, term);
  } catch (error) {
    results.innerHTML = '<p>Sorry, the search could not run just now. Please try again.</p>';
  }
}

function showResults(animals, term) {
  if (animals.length === 0) {
    results.innerHTML = `<p>Nothing matched "${term}". Try part of a name, like "shark" or "cone".</p>`;
    return;
  }

  const heading = animals.length === 1
    ? '1 animal found'
    : `${animals.length} animals found`;

  results.innerHTML = `<h2>${heading}</h2><ul class="search-list"></ul>`;
  const list = results.querySelector('.search-list');

  animals.forEach(animal => {
    const item = document.createElement('li');
    item.className = 'search-item';
    item.innerHTML = `
      <a href="/species/${animal.slug}">
        <img src="/images/species/${animal.image}" alt="">
        <div>
          <strong>${animal.common_name}</strong>
          <span class="scientific">${animal.scientific_name}</span>
          <span class="search-zone">${animal.zone_name}</span>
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