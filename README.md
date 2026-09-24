# Aquarium World

Marketing website for a fictional indoor aquarium, built for QHO431 Web Technologies.

## Stack

Node.js, Express, EJS, SQLite3, vanilla JavaScript and CSS. No frameworks or
libraries beyond those allowed by the assessment brief.

## Running the site

```
npm install
node index.mjs
```

Then open http://localhost:5000

The database file (`data/aquarium.db`) is included, so the site runs straight
after `npm install` with no further setup.

## Rebuilding the database

Only needed if the database file is removed or changed. Run in this order:

```
node tools/build-database.mjs      # creates the tables from data/schema.sql
node tools/seed-database.mjs       # 6 zones and 24 species
node tools/seed-events.mjs         # 14 events and their 963 dates
node tools/seed-experiences.mjs    # 12 experiences, two per zone
node tools/seed-faqs.mjs           # 6 FAQ entries
```

## Project structure

```
data/          schema.sql and the SQLite database file
public/        css, client-side js and images
tools/         scripts that build and seed the database
views/         EJS templates, with shared partials in views/partials
index.mjs      Express routes and API endpoints
db.mjs         database connection and query helpers
```

## Note on tools/optimise-images.mjs

That script resizes the source images and needs `sharp`, which is not listed as
a dependency because the images in `public/images` have already been processed.
Install it separately with `npm install sharp` if the images are ever replaced.
