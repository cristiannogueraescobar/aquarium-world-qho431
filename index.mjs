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

app.get('/', (request, response) => {
  response.render('home');
});

app.get('/zones', async (request, response) => {
  const zones = await all('SELECT * FROM zones ORDER BY danger_level');
  response.render('zones', { zones });
});

app.get('/zones/:slug', async (request, response) => {
  const zone = await get(
    'SELECT * FROM zones WHERE slug = ?',
    [request.params.slug]
  );

app.get('/species/:slug', async (request, response) => {
  const animal = await get(
    `SELECT species.*, zones.name AS zone_name, zones.slug AS zone_slug,
            zones.danger_level
     FROM species
     JOIN zones ON species.zone_id = zones.id
     WHERE species.slug = ?`,
    [request.params.slug]
  );

  response.render('species', { animal });
});

  const species = await all(
    'SELECT * FROM species WHERE zone_id = ? ORDER BY common_name',
    [zone.id]
  );

  response.render('zone', { zone, species });
});

app.get('/faq', (request, response) => {
  response.render('faq');
});

app.get('/contact', (request, response) => {
  response.render('contact');
});

app.post('/contact', async (request, response) => {
  const { name, email, subject, message } = request.body;

  await run(
    `INSERT INTO contact_messages (name, email, subject, message)
     VALUES (?, ?, ?, ?)`,
    [name, email, subject, message]
  );

  response.render('contact-sent', { name });
});

app.listen(PORT, () => {
  console.log(`Aquarium World running at http://localhost:${PORT}`);
});