import sqlite3 from 'sqlite3';

const db = new sqlite3.Database('data/aquarium.db');

// The questions visitors actually ask, in the order they are shown on the page
const faqs = [
  {
    question: "When are you open?",
    answer: "Every day of the year, from 9am to 6pm. Last entry is at 5pm, which gives you an hour to reach Blackwater at the end of the route."
  },
  {
    question: "Are the animals dangerous to visitors?",
    answer: "No. Every animal in the building is behind glass, and there are no touch pools anywhere on the route. The species you will see are dangerous in the wild, under circumstances that do not exist here."
  },
  {
    question: "Is it suitable for young children?",
    answer: "Yes. The route is designed for families and there is nothing graphic or frightening on display. The final room, Blackwater, is kept very dark, so younger children may prefer to walk through it with an adult."
  },
  {
    question: "Why show dangerous animals at all?",
    answer: "Because fear costs these animals more than it costs us. Sharks, crocodiles and rays are killed in enormous numbers every year, partly because people believe they are hunting us. Six of the animals in this building are Critically Endangered. Showing them, and explaining what they actually do, is the point of the whole route."
  },
  {
    question: "How long does the visit take?",
    answer: "Most visitors take around two hours. The route runs in one direction, from Rockpool Shallows through to Blackwater, but you can go back to an earlier zone at any time."
  },
  {
    question: "Where do the animals come from?",
    answer: "Nothing here is taken from the wild for display. Our animals come from other aquariums, from breeding programmes, and in a few cases from rescue centres that could not release them."
  }
];

db.serialize(() => {
  db.run('DELETE FROM faqs');

  const statement = db.prepare(
    'INSERT INTO faqs (position, question, answer) VALUES (?, ?, ?)'
  );

  // The array order becomes the position column, so the page order is data
  faqs.forEach((faq, index) => {
    statement.run([index + 1, faq.question, faq.answer]);
  });

  statement.finalize();
  console.log(`Inserted ${faqs.length} FAQ entries`);
});
