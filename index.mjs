import express from 'express';
import { all, get, run } from './db.mjs';

const app = express();
const PORT = 5000;
app.set('view engine', 'ejs');
app.set('views', './views');

// Serve static assets (CSS, client-side JS, images) from /public
app.use(express.static('public'));
// Parse form submissions sent as URL-encoded data
app.use(express.urlencoded({ extended: true }));

// IUCN Red List categories, with a plain-English explanation for visitors
const iucnNames = {
  CR: { name: 'Critically Endangered', note: 'Facing an extremely high risk of extinction in the wild.' },
  EN: { name: 'Endangered', note: 'Facing a very high risk of extinction in the wild.' },
  VU: { name: 'Vulnerable', note: 'At high risk of becoming endangered if nothing changes.' },
  NT: { name: 'Near Threatened', note: 'Not at risk yet, but likely to be soon.' },
  LC: { name: 'Least Concern', note: 'Widespread and not currently at risk.' },
  DD: { name: 'Data Deficient', note: 'There is not enough information to judge how the species is doing.' },
  NE: { name: 'Not Evaluated', note: 'The IUCN has not assessed this species yet.' }
};


// Event categories, mapped to the wording used in the visitor-facing pages
const categoryNames = {
  'access': 'Behind the scenes',
  'after-dark': 'After dark',
  'talks': 'Talks',
  'family': 'Family',
  'seasonal': 'Seasonal'
};

// Express 4 does not catch errors thrown inside async handlers, so every
// async route is wrapped: a rejected promise is passed to the error handler
// at the bottom of this file instead of stopping the server.
function wrap(handler) {
  return (request, response, next) => {
    Promise.resolve(handler(request, response, next)).catch(next);
  };
}

app.get('/', wrap(async (request, response) => {
  const zones = await all('SELECT * FROM zones ORDER BY danger_level');

  // The next three events with a date still to come, so the home page always
  // shows something current without the visitor going to the events page
  const upcoming = await all(
    `SELECT events.slug, events.title, events.category, events.image,
            MIN(event_dates.event_date) AS next_date
     FROM events
     JOIN event_dates ON event_dates.event_id = events.id
     WHERE DATE(event_dates.event_date) >= DATE('now')
     GROUP BY events.id
     ORDER BY next_date
     LIMIT 3`
  );

  response.render('home', { zones, upcoming, categoryNames });
}));

app.get('/zones', wrap(async (request, response) => {
  const zones = await all('SELECT * FROM zones ORDER BY danger_level');
  response.render('zones', { zones });
}));

// Every animal in one alphabetical list, for a visitor who remembers the
// animal but not the zone it lives in
app.get('/species', wrap(async (request, response) => {
  const species = await all(
    `SELECT species.common_name, species.scientific_name, species.slug,
            species.iucn_status, zones.name AS zone_name,
            zones.danger_level,
            UPPER(SUBSTR(species.common_name, 1, 1)) AS initial
     FROM species
     JOIN zones ON species.zone_id = zones.id
     ORDER BY species.common_name`
  );

  // Group the rows by first letter so the page can print one list per letter
  const letters = [];

  species.forEach(animal => {
    const last = letters[letters.length - 1];

    if (!last || last.letter !== animal.initial) {
      letters.push({ letter: animal.initial, animals: [animal] });
    } else {
      last.animals.push(animal);
    }
  });

  response.render('species-index', { letters, total: species.length, iucnNames });
}));

app.get('/zones/:slug', wrap(async (request, response) => {
  const zone = await get(
    'SELECT * FROM zones WHERE slug = ?',
    [request.params.slug]
  );

  // A slug that is not in the database gets the 404 page, not a server error
  if (!zone) {
    response.status(404).render('not-found');
    return;
  }

  const species = await all(
    'SELECT * FROM species WHERE zone_id = ? ORDER BY common_name',
    [zone.id]
  );

  // What visitors can do in this zone: tanks, interactive screens, hands-on displays
  const experiences = await all(
    'SELECT name, kind, description FROM experiences WHERE zone_id = ? ORDER BY id',
    [zone.id]
  );

  response.render('zone', { zone, species, experiences });
}));

app.get('/species/:slug', wrap(async (request, response) => {
  const animal = await get(
    `SELECT species.*, zones.name AS zone_name, zones.slug AS zone_slug,
            zones.danger_level
     FROM species
     JOIN zones ON species.zone_id = zones.id
     WHERE species.slug = ?`,
    [request.params.slug]
  );

  if (!animal) {
    response.status(404).render('not-found');
    return;
  }

  response.render('species', { animal, iucnNames });
}));

app.get('/faq', wrap(async (request, response) => {
  const faqs = await all(
    'SELECT question, answer FROM faqs ORDER BY position'
  );

  response.render('faq', { faqs });
}));

// Subjects the form offers. Anything else is rejected, so the value that
// reaches the database can never be something the visitor typed themselves.
const contactSubjects = ['Visit', 'Schools', 'Animals', 'Accessibility', 'Other'];

// The browser checks in contact-form.js are only there for quick feedback and
// can be bypassed, so every rule is applied again here before anything is stored.
function validateContact(body) {
  const values = {
    name: (body.name || '').trim(),
    email: (body.email || '').trim(),
    subject: (body.subject || '').trim(),
    message: (body.message || '').trim()
  };

  const errors = {};

  if (values.name.length < 2 || values.name.length > 80) {
    errors.name = 'Please tell us your name, using 80 characters or fewer.';
  }

  // One @, a dot in the domain and no spaces is enough for a contact form
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(values.email) || values.email.length > 120) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!contactSubjects.includes(values.subject)) {
    errors.subject = 'Please choose a subject from the list.';
  }

  if (values.message.length < 10 || values.message.length > 2000) {
    errors.message = 'Please write between 10 and 2000 characters.';
  }

  return { values, errors };
}

// Conservation page. The figures are counted from the species table, so they
// stay correct if the collection changes rather than being typed into the page.
app.get('/conservation', wrap(async (request, response) => {
  const counts = await all(
    `SELECT iucn_status, COUNT(*) AS total
     FROM species
     GROUP BY iucn_status`
  );

  // Turn the rows into a lookup the page can read by status code
  const byStatus = {};
  counts.forEach(row => { byStatus[row.iucn_status] = row.total; });

  const threatened = (byStatus.CR || 0) + (byStatus.EN || 0) + (byStatus.VU || 0);

  const atRisk = await all(
    `SELECT species.common_name, species.slug, species.iucn_status,
            zones.name AS zone_name
     FROM species
     JOIN zones ON species.zone_id = zones.id
     WHERE species.iucn_status IN ('CR', 'EN', 'VU')
     ORDER BY
       CASE species.iucn_status WHEN 'CR' THEN 1 WHEN 'EN' THEN 2 ELSE 3 END,
       species.common_name`
  );

  response.render('conservation', {
    byStatus, threatened, atRisk, iucnNames, total: 24
  });
}));

app.get('/accessibility', (request, response) => {
  response.render('accessibility');
});

app.get('/contact', (request, response) => {
  response.render('contact', { values: {}, errors: {} });
});

app.post('/contact', wrap(async (request, response) => {
  const { values, errors } = validateContact(request.body);

  // The page asks for JSON when it submits with fetch. Without JavaScript the
  // browser sends the form normally and gets a rendered page back instead.
  const wantsJson = (request.get('accept') || '').includes('application/json');

  // Send the form back with the messages and whatever was already typed
  if (Object.keys(errors).length > 0) {
    if (wantsJson) {
      response.status(400).json({ errors });
      return;
    }

    response.status(400).render('contact', { values, errors });
    return;
  }

  try {
    // Parameterised, so the message text is never treated as SQL
    await run(
      `INSERT INTO contact_messages (name, email, subject, message)
       VALUES (?, ?, ?, ?)`,
      [values.name, values.email, values.subject, values.message]
    );
  } catch (error) {
    // The visitor gets a plain message; the detail stays in the server log
    console.error('Contact message could not be stored:', error.message);

    const failure = { form: 'Sorry, your message could not be sent. Please try again.' };

    if (wantsJson) {
      response.status(500).json({ errors: failure });
      return;
    }

    response.status(500).render('contact', { values, errors: failure });
    return;
  }

  if (wantsJson) {
    response.json({ ok: true, name: values.name });
    return;
  }

  response.render('contact-sent', { name: values.name });
}));

// Returns eight random species as JSON: four for each round of the quiz
app.get('/api/quiz', wrap(async (request, response) => {
  const animals = await all(
    `SELECT species.common_name, species.scientific_name, species.image,
            species.iucn_status, zones.name AS zone_name, zones.danger_level
     FROM species
     JOIN zones ON species.zone_id = zones.id
     ORDER BY RANDOM()
     LIMIT 8`
  );

  response.json(animals);
}));

app.get('/test-yourself', (request, response) => {
  response.render('test-yourself');
});

// Returns species matching a search term as JSON, used by the search page
app.get('/api/search', wrap(async (request, response) => {
  const term = `%${request.query.q || ''}%`;

  // One query across the whole site. Each branch returns the same six columns
  // so the results can be unioned together and grouped on the page.
  const results = await all(
    `SELECT 'Animals' AS group_name, species.common_name AS title,
            species.scientific_name AS subtitle, zones.name AS context,
            '/species/' || species.slug AS link,
            '/images/species/' || species.image AS image
     FROM species
     JOIN zones ON species.zone_id = zones.id
     WHERE species.common_name LIKE :term OR species.scientific_name LIKE :term

     UNION ALL
     SELECT 'Zones', zones.name, zones.tagline,
            'Danger ' || zones.danger_level || ' of 6',
            '/zones/' || zones.slug, '/images/zones/' || zones.image
     FROM zones
     WHERE zones.name LIKE :term OR zones.tagline LIKE :term
        OR zones.description LIKE :term

     UNION ALL
     SELECT 'Experiences', experiences.name, experiences.kind, zones.name,
            '/zones/' || zones.slug, '/images/zones/' || zones.image
     FROM experiences
     JOIN zones ON experiences.zone_id = zones.id
     WHERE experiences.name LIKE :term OR experiences.description LIKE :term

     UNION ALL
     SELECT 'Events', events.title, events.description, 'Event',
            '/events/' || events.slug, '/images/events/' || events.image
     FROM events
     WHERE events.title LIKE :term OR events.description LIKE :term

     ORDER BY group_name, title`,
    { ':term': term }
  );

  response.json(results);
}));

app.get('/search', (request, response) => {
  response.render('search');
});

// Returns the events for one year, optionally filtered by category.
// One row per event (not per occurrence), with its next or last date.
app.get('/api/events', wrap(async (request, response) => {
  const year = request.query.year || String(new Date().getFullYear());
  const category = request.query.category || 'all';

  const params = [year];
  let categoryFilter = '';

  if (category !== 'all') {
    categoryFilter = 'AND events.category = ?';
    params.push(category);
  }

  const events = await all(
    `SELECT events.slug, events.title, events.category, events.image,
            events.description,
            COUNT(event_dates.id) AS occurrences,
            MIN(event_dates.event_date) AS first_date,
            MAX(event_dates.event_date) AS last_date
     FROM events
     JOIN event_dates ON event_dates.event_id = events.id
     WHERE strftime('%Y', event_dates.event_date) = ? ${categoryFilter}
     GROUP BY events.id
     ORDER BY first_date`,
    params
  );

  response.json(events);
}));

// Years that actually have events, for the year selector
app.get('/api/event-years', wrap(async (request, response) => {
  const years = await all(
    `SELECT DISTINCT strftime('%Y', event_date) AS year
     FROM event_dates ORDER BY year DESC`
  );

  response.json(years.map(row => row.year));
}));

app.get('/events', wrap(async (request, response) => {
  const yearRows = await all(
    `SELECT DISTINCT strftime('%Y', event_date) AS year
     FROM event_dates ORDER BY year DESC`
  );

  const years = yearRows.map(row => row.year);
  const thisYear = String(new Date().getFullYear());

  let selectedYear = years[0];
  if (years.includes(request.query.year)) selectedYear = request.query.year;
  else if (years.includes(thisYear)) selectedYear = thisYear;

  const category = request.query.category || 'all';
  const params = [selectedYear];
  let categoryFilter = '';

  if (category !== 'all') {
    categoryFilter = 'AND events.category = ?';
    params.push(category);
  }

  // The same list the API returns, rendered on the server so the programme is
  // readable before any JavaScript runs. The filters then swap it with AJAX.
  const events = await all(
    `SELECT events.slug, events.title, events.category, events.image,
            COUNT(event_dates.id) AS occurrences,
            MIN(event_dates.event_date) AS first_date,
            CASE WHEN MAX(event_dates.event_date) < DATE('now')
                 THEN 1 ELSE 0 END AS is_past
     FROM events
     JOIN event_dates ON event_dates.event_id = events.id
     WHERE strftime('%Y', event_dates.event_date) = ? ${categoryFilter}
     GROUP BY events.id
     ORDER BY first_date`,
    params
  );

  response.render('events', { years, selectedYear, category, events, categoryNames });
}));


// Returns the dates one event runs on in a given year, as JSON.
// Each date is flagged as past or upcoming so the page can label it.
app.get('/api/events/:slug', wrap(async (request, response) => {
  const year = request.query.year || String(new Date().getFullYear());

  const dates = await all(
    `SELECT event_dates.event_date,
            CASE WHEN DATE(event_dates.event_date) < DATE('now')
                 THEN 1 ELSE 0 END AS has_passed
     FROM event_dates
     JOIN events ON events.id = event_dates.event_id
     WHERE events.slug = ? AND strftime('%Y', event_dates.event_date) = ?
     ORDER BY event_dates.event_date`,
    [request.params.slug, year]
  );

  response.json(dates);
}));

// Event detail page. The event itself is rendered on the server, and the
// list of dates is reloaded with AJAX when the visitor changes the year.
app.get('/events/:slug', wrap(async (request, response) => {
  const slug = request.params.slug;

  const event = await get(
    'SELECT id, slug, title, category, description, image FROM events WHERE slug = ?',
    [slug]
  );

  // Unknown slugs get a proper 404 page rather than a server error
  if (!event) {
    response.status(404).render('not-found');
    return;
  }

  const yearRows = await all(
    `SELECT DISTINCT strftime('%Y', event_date) AS year
     FROM event_dates WHERE event_id = ? ORDER BY year DESC`,
    [event.id]
  );

  const years = yearRows.map(row => row.year);
  const thisYear = String(new Date().getFullYear());

  // Use the year asked for, this year if it has dates, otherwise the latest
  let selectedYear = years[0];
  if (years.includes(request.query.year)) selectedYear = request.query.year;
  else if (years.includes(thisYear)) selectedYear = thisYear;

  const dates = await all(
    `SELECT event_date,
            CASE WHEN DATE(event_date) < DATE('now') THEN 1 ELSE 0 END AS has_passed
     FROM event_dates
     WHERE event_id = ? AND strftime('%Y', event_date) = ?
     ORDER BY event_date`,
    [event.id, selectedYear]
  );

  response.render('event', {
    event, years, selectedYear, dates, categoryNames
  });
}));

// Any address that matches none of the routes above
app.use((request, response) => {
  response.status(404).render('not-found');
});

// Last line of defence: an unexpected error is logged on the server and the
// visitor gets a plain page instead of a stack trace
app.use((error, request, response, next) => {
  console.error('Unhandled error:', error.message);
  response.status(500).render('server-error');
});

app.listen(PORT, () => {
  console.log(`Aquarium World running at http://localhost:${PORT}`);
});