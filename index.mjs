import express from 'express';

const app = express();
const PORT = 5000;
app.set('view engine', 'ejs');
app.set('views', './views');

// Serve static assets (CSS, client-side JS, images) from /public
app.use(express.static('public'));

app.get('/', (request, response) => {
  response.render('home');
});

app.listen(PORT, () => {
  console.log(`Aquarium World running at http://localhost:${PORT}`);
});