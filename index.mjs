import express from 'express';
import { all, get } from './db.mjs';

const app = express();
const PORT = 5000;
app.set('view engine', 'ejs');
app.set('views', './views');

// Serve static assets (CSS, client-side JS, images) from /public
app.use(express.static('public'));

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

  const species = await all(
    'SELECT * FROM species WHERE zone_id = ? ORDER BY common_name',
    [zone.id]
  );

  response.render('zone', { zone, species });
});

app.listen(PORT, () => {
  console.log(`Aquarium World running at http://localhost:${PORT}`);
});