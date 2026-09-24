import sqlite3 from 'sqlite3';

const db = new sqlite3.Database('data/aquarium.db');

// Years the programme covers: last year, this year and next year, so the
// visitor can look back at past events and forward to upcoming ones.
const YEARS = [2025, 2026, 2027];

// 0 = Sunday, 1 = Monday ... 6 = Saturday
const weekly = [
  {
    slug: 'behind-the-glass',
    title: 'Behind the Glass',
    category: 'access',
    weekday: 6,
    image: 'behind-the-glass.jpg',
    description: 'A walk along the gantries above the tanks, where the pumps and filtration keep six habitats running. You see the exhibits from the water surface down, which is how the keepers see them every day.'
  },
  {
    slug: 'feed-the-reef',
    title: 'Feed the Reef',
    category: 'access',
    weekday: 3,
    image: 'feed-the-reef.jpg',
    description: 'Join the team on the feeding platform above the reef tank and watch the whole community come up at once. Everything happens from above the water, with a keeper handling the food.'
  },
  {
    slug: 'torchlight-tour',
    title: 'Torchlight Tour',
    category: 'after-dark',
    weekday: 5,
    image: 'torchlight-tour.jpg',
    description: 'The building after closing, lights off, one torch each. Blackwater is difficult enough to see in daylight, and finding a box jellyfish with a torch beam is a lesson in why they are so dangerous.'
  },
  {
    slug: 'venom-lab',
    title: 'Venom Lab',
    category: 'talks',
    weekday: 4,
    image: 'venom-lab.jpg',
    description: 'How do you clean a tank containing a stonefish? A short session on the handling procedures behind Hidden Weapons, and why almost every injury on record starts with someone reaching in.'
  },
  {
    slug: 'rockpool-explorers',
    title: 'Rockpool Explorers',
    category: 'family',
    weekday: 0,
    image: 'rockpool-explorers.jpg',
    description: 'A guided half hour at the Rockpool Shallows for younger visitors, looking for the horseshoe crab and working out why an animal with a spike on its tail turns out to be harmless.'
  },
  {
    slug: 'meet-the-keepers',
    title: 'Meet the Keepers',
    category: 'talks',
    weekday: 2,
    image: 'meet-the-keepers.jpg',
    description: 'An open session with the team who look after the collection. Ask what it takes to house a saltwater crocodile, or why some species here are far harder to keep well than others.'
  }
];

// Seasonal events happen once a year, on a fixed month and day.
const seasonal = [
  {
    slug: 'the-spawning',
    title: 'The Spawning',
    category: 'seasonal',
    month: 5, day: 18,
    image: 'the-spawning.jpg',
    description: 'For a few nights in late spring the horseshoe crabs come up into the shallows together to breed, dozens at once. They have been doing this since long before the dinosaurs, and it is the strangest thing that happens here all year.'
  },
  {
    slug: 'guard-duty',
    title: 'Guard Duty',
    category: 'seasonal',
    month: 4, day: 12,
    image: 'guard-duty.jpg',
    description: 'The wolffish lays its eggs in spring and the male wraps himself around the clutch, barely eating, until they hatch. The fish with the worst reputation in the building spends months as a bodyguard.'
  },
  {
    slug: 'the-moult',
    title: 'The Moult',
    category: 'seasonal',
    month: 7, day: 20,
    image: 'the-moult.jpg',
    description: 'Once a year the coconut crab steps out of its own shell and hides while the new one hardens. What it leaves behind looks exactly like the animal, which is the point of the display.'
  },
  {
    slug: 'sting-season',
    title: 'Sting Season',
    category: 'seasonal',
    month: 8, day: 8,
    image: 'sting-season.jpg',
    description: 'Summer in northern Australia is when the beaches close. A dark room, side lighting and a tank of box jellyfish, to show how little there is to see before it is too late.'
  },
  {
    slug: 'the-long-migration',
    title: 'The Long Migration',
    category: 'seasonal',
    month: 10, day: 4,
    image: 'the-long-migration.jpg',
    description: 'In autumn the European eel stops feeding, its eyes grow, its body turns silver, and it sets off five thousand kilometres to the Sargasso Sea to breed once and die. Almost nobody has seen it happen.'
  },
  {
    slug: 'coming-ashore',
    title: 'Coming Ashore',
    category: 'seasonal',
    month: 11, day: 15,
    image: 'coming-ashore.jpg',
    description: 'Sea kraits leave the water to digest and shed their skin. Seeing a sea snake out on dry rock unsettles most people, which makes it a good week to talk about how reluctant they are to bite.'
  },
  {
    slug: 'cold-bloom',
    title: 'Cold Bloom',
    category: 'seasonal',
    month: 1, day: 24,
    image: 'cold-bloom.jpg',
    description: 'The lion\'s mane reaches its full size in cold water, trailing tentacles longer than the room. The largest animal in Blackwater, and the one you are least likely to be hurt by.'
  },
  {
    slug: 'the-slow-months',
    title: 'The Slow Months',
    category: 'seasonal',
    month: 2, day: 7,
    image: 'the-slow-months.jpg',
    description: 'In cold water the saltwater crocodile stops eating and barely moves, sometimes for weeks. The most dangerous animal in the building spends part of every year doing nothing at all.'
  }
];

// Every date in a given year that falls on a particular weekday
function datesForWeekday(year, weekday) {
  const dates = [];
  const date = new Date(Date.UTC(year, 0, 1));

  // Move forward to the first matching weekday
  while (date.getUTCDay() !== weekday) {
    date.setUTCDate(date.getUTCDate() + 1);
  }

  while (date.getUTCFullYear() === year) {
    dates.push(date.toISOString().slice(0, 10));
    date.setUTCDate(date.getUTCDate() + 7);
  }

  return dates;
}

function pad(number) {
  return String(number).padStart(2, '0');
}

// Build the list of dates for each event
const eventList = [...weekly, ...seasonal];
const occurrences = [];

for (const year of YEARS) {
  for (const event of weekly) {
    for (const date of datesForWeekday(year, event.weekday)) {
      occurrences.push([event.slug, date]);
    }
  }

  for (const event of seasonal) {
    occurrences.push([event.slug, `${year}-${pad(event.month)}-${pad(event.day)}`]);
  }
}

db.serialize(() => {
  db.run('PRAGMA foreign_keys = ON');

  // Child rows go first, so the foreign key is never left pointing nowhere
  db.run('DELETE FROM event_dates');
  db.run('DELETE FROM events');

  const insertEvent = db.prepare(
    `INSERT INTO events (slug, title, category, description, image)
     VALUES (?, ?, ?, ?, ?)`
  );

  for (const event of eventList) {
    insertEvent.run([
      event.slug, event.title, event.category, event.description, event.image
    ]);
  }

  insertEvent.finalize();

  // Each date is linked to its event by id, looked up from the slug
  const insertDate = db.prepare(
    `INSERT INTO event_dates (event_id, event_date)
     VALUES ((SELECT id FROM events WHERE slug = ?), ?)`
  );

  for (const [slug, date] of occurrences) {
    insertDate.run([slug, date]);
  }

  insertDate.finalize();

  console.log(`Inserted ${eventList.length} events and ${occurrences.length} dates`);
});
