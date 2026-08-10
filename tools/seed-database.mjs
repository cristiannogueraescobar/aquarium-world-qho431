import sqlite3 from 'sqlite3';

const db = new sqlite3.Database('data/aquarium.db');

const zones = [
  {
    id: 1,
    name: 'Rockpool Shallows',
    slug: 'rockpool-shallows',
    danger_level: 1,
    tagline: 'Sunlit sand, and four animals nobody wants to touch',
    description: 'The route starts where the land gives up. Sunlight, sand and shallow water, and four animals that most people back away from on sight. Nothing in this room can seriously hurt anybody, and three of the four are in far more trouble than we are.',
    image: 'rockpool-shallows.jpg'
  },
  {
    id: 2,
    name: 'The Living Reef',
    slug: 'living-reef',
    danger_level: 2,
    tagline: 'A coral city where everything is armed',
    description: 'The shallows open into a coral city. Almost everything here is armed with teeth, venom or speed, and almost none of it is armed for us. The reef is crowded, and its residents are far more concerned with each other than with the people on the other side of the glass.',
    image: 'living-reef.jpg'
  },
  {
    id: 3,
    name: 'Mangrove Edge',
    slug: 'mangrove-edge',
    danger_level: 3,
    tagline: 'Brown water, no visibility, and real risk for the first time',
    description: 'The water turns brown and visibility drops to nothing. Roots hide a crocodile, a sea snake and a crab strong enough to open a coconut. This is the first room where the honest answer to "is it dangerous?" is yes.',
    image: 'mangrove-edge.jpg'
  },
  {
    id: 4,
    name: 'Predators of the Deep',
    slug: 'predators-of-the-deep',
    danger_level: 4,
    tagline: 'Huge predators, three of them almost gone',
    description: 'Four of the largest hunters in the ocean, three of them Critically Endangered. The room asks the obvious question: if these animals are as dangerous as their reputation says, why are we the ones winning?',
    image: 'predators-of-the-deep.jpg'
  },
  {
    id: 5,
    name: 'Hidden Weapons',
    slug: 'hidden-weapons',
    danger_level: 5,
    tagline: 'Small, still, and the reason nobody touches anything',
    description: 'The animals get smaller and the danger goes up. Nothing in here chases anybody, and nothing in here needs to. Every injury in this room begins the same way: somebody touched something.',
    image: 'hidden-weapons.jpg'
  },
  {
    id: 6,
    name: 'Blackwater',
    slug: 'blackwater',
    danger_level: 6,
    tagline: 'Almost dark, almost invisible, most dangerous',
    description: 'The last room is almost dark. Nothing in it has jaws and nothing moves quickly. What drifts past the glass is mostly water, and it carries the most dangerous venom in the building.',
    image: 'blackwater.jpg'
  }
];

db.serialize(() => {
  db.run('DELETE FROM species');
  db.run('DELETE FROM zones');

  const zoneStatement = db.prepare(
    `INSERT INTO zones (id, name, slug, danger_level, tagline, description, image)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  );

  for (const zone of zones) {
    zoneStatement.run(
      zone.id, zone.name, zone.slug, zone.danger_level,
      zone.tagline, zone.description, zone.image
    );
  }

  zoneStatement.finalize();
  console.log(`Inserted ${zones.length} zones`);
});

db.close();