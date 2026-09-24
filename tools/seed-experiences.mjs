import sqlite3 from 'sqlite3';

const db = new sqlite3.Database('data/aquarium.db');

// Two experiences per zone: what a visitor can do there beyond looking at a
// label. Nothing here involves touching a live animal, which matches the
// answer given on the FAQ page.
const experiences = [
  {
    zone: 'rockpool-shallows',
    name: 'The Shallow Window',
    kind: 'Tank exhibit',
    description: 'A glass wall that starts at ankle height, so the sand and the horseshoe crabs are at eye level for a child and underfoot for an adult.'
  },
  {
    zone: 'rockpool-shallows',
    name: 'Handle a Moult',
    kind: 'Hands-on',
    description: 'A tray of shed horseshoe crab shells and eel skins that visitors can pick up. Everything on the tray was left behind by an animal still living in the tank.'
  },
  {
    zone: 'living-reef',
    name: 'The Reef Wall',
    kind: 'Tank exhibit',
    description: 'Twelve metres of coral across a single pane, with the zebra shark and the moray using opposite ends of it at opposite times of day.'
  },
  {
    zone: 'living-reef',
    name: 'Find the Lionfish',
    kind: 'Interactive',
    description: 'A touchscreen beside the tank asks you to tap where you think the lionfish is, then shows you what you missed. Most people miss it twice.'
  },
  {
    zone: 'mangrove-edge',
    name: 'The Waterline',
    kind: 'Tank exhibit',
    description: 'A split viewing panel, half above the water and half below, so the crocodile can be watched from both sides of the surface at once.'
  },
  {
    zone: 'mangrove-edge',
    name: 'Reading the Water',
    kind: 'Interactive',
    description: 'A screen plays footage from the tank and asks you to press when you can see the crocodile. It records how long it took you.'
  },
  {
    zone: 'predators-of-the-deep',
    name: 'The Tunnel',
    kind: 'Tank exhibit',
    description: 'A walkway under the main tank, where the sand tiger sharks pass overhead close enough to count their teeth.'
  },
  {
    zone: 'predators-of-the-deep',
    name: 'Measure Yourself',
    kind: 'Hands-on',
    description: 'Life-size outlines of a great hammerhead and a longcomb sawfish on the corridor wall, with a cast of a sawfish rostrum mounted at hand height.'
  },
  {
    zone: 'hidden-weapons',
    name: 'Find the Stonefish',
    kind: 'Interactive',
    description: 'A timer on the glass starts when you step up to the tank and stops when you press the button, once you believe you have found the animal.'
  },
  {
    zone: 'hidden-weapons',
    name: 'Under the Lens',
    kind: 'Tank exhibit',
    description: 'A magnified live feed of the cone snail and the flower urchin, showing the parts that do the damage at a scale you can actually see.'
  },
  {
    zone: 'blackwater',
    name: 'The Dark Room',
    kind: 'Tank exhibit',
    description: 'Side-lit tanks in a room kept close to dark, because a box jellyfish in ordinary lighting is almost impossible to photograph and almost impossible to see.'
  },
  {
    zone: 'blackwater',
    name: 'The Long Tentacle',
    kind: 'Hands-on',
    description: 'A marked line running the length of the corridor, showing how far a lion\'s mane can trail behind itself. It does not fit in the room.'
  }
];

db.serialize(() => {
  db.run('PRAGMA foreign_keys = ON');
  db.run('DELETE FROM experiences');

  // The zone is looked up by slug, so the ids in zones can change freely
  const statement = db.prepare(
    `INSERT INTO experiences (zone_id, name, kind, description)
     VALUES ((SELECT id FROM zones WHERE slug = ?), ?, ?, ?)`
  );

  for (const item of experiences) {
    statement.run([item.zone, item.name, item.kind, item.description]);
  }

  statement.finalize();
  console.log(`Inserted ${experiences.length} experiences`);
});
