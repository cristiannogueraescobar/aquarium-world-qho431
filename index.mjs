import express from 'express';

const app = express();
const PORT = 5000;

// Serve static assets (CSS, client-side JS, images) from /public
app.use(express.static('public'));

app.get('/', (request, response) => {
  response.send('Aquarium World is running.');
});

app.listen(PORT, () => {
  console.log(`Aquarium World running at http://localhost:${PORT}`);
});