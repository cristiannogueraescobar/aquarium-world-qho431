import express from 'express';
import { all } from './db.mjs';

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

app.listen(PORT, () => {
  console.log(`Aquarium World running at http://localhost:${PORT}`);
});