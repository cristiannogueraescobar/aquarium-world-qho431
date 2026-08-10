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

const species = [
  {
    zone_id: 1,
    common_name: 'Atlantic horseshoe crab',
    slug: 'atlantic-horseshoe-crab',
    scientific_name: 'Limulus polyphemus',
    iucn_status: 'VU',
    summary: 'Older than the dinosaurs, and armed with a tail that cannot sting anything.',
    description: 'A hard-shelled marine arthropod with a broad horseshoe-shaped carapace and a long telson. Horseshoe crabs belong to an ancient lineage that long predates the dinosaurs.',
    feared: 'That long spike at the back looks exactly like a stinger.',
    reality: 'It carries no venom at all. The tail is a lever: when a wave flips the animal over, it uses the spike to push itself upright again.',
    habitat_note: 'A broad, shallow sand bed with gentle slopes, open walking space and areas deep enough for natural digging and partial burial.',
    image: 'limulus-polyphemus.jpg'
  },
  {
    zone_id: 1,
    common_name: 'European eel',
    slug: 'european-eel',
    scientific_name: 'Anguilla anguilla',
    iucn_status: 'CR',
    summary: 'Shaped like a sea snake, and one of the most endangered fish in Europe.',
    description: 'A long-bodied eel that grows in fresh or brackish water before migrating to the Sargasso Sea to reproduce. Its extraordinary life cycle links rivers, estuaries and the open Atlantic.',
    feared: 'People see the long body and assume sea snake, or electric eel.',
    reality: 'Neither. It has no venom and produces no current. The real story runs the other way round: the number of young eels reaching European rivers has collapsed, and the species is now Critically Endangered.',
    habitat_note: 'A cool, dim brackish pool with rock crevices, submerged roots and sheltered tubes, giving the eels several places to hide and rest.',
    image: 'anguilla-anguilla.jpg'
  },
  {
    zone_id: 1,
    common_name: 'Common stingray',
    slug: 'common-stingray',
    scientific_name: 'Dasyatis pastinaca',
    iucn_status: 'VU',
    summary: 'Its tail spine only becomes a problem when somebody stands on it.',
    description: 'A flattened coastal ray found over sandy and muddy bottoms in the eastern Atlantic, Mediterranean and Black Sea. It often rests partly buried, with only its eyes and spiracles visible.',
    feared: 'Films show stingrays lashing out at swimmers with a venomous tail.',
    reality: 'The spine is defensive, and reaching it usually means treading on a buried ray. Shuffle your feet in shallow water and the animal simply moves away.',
    habitat_note: 'A wide, unobstructed sand bed with ample turning space, deeper retreat areas and enough loose substrate for natural burying behaviour.',
    image: 'dasyatis-pastinaca.jpg'
  },
  {
    zone_id: 1,
    common_name: 'Atlantic wolffish',
    slug: 'atlantic-wolffish',
    scientific_name: 'Anarhichas lupus',
    iucn_status: 'NE',
    summary: 'A mouth full of teeth built for cracking sea urchins, not for biting people.',
    description: 'A heavy-headed North Atlantic fish with strong jaws and large canine and molar-like teeth. It lives around rocky seabeds and feeds on hard-bodied prey such as molluscs, crabs and sea urchins.',
    feared: 'Few fish look more willing to bite. Those teeth are impossible to ignore.',
    reality: 'They are shellfish crushers. A wolffish spends most of its life wedged into rock eating crabs and urchins, and would rather stay there than meet a diver.',
    habitat_note: 'A chilled rocky habitat with caves, fissures, shaded resting places and strong water quality management suited to a cold North Atlantic species.',
    image: 'anarhichas-lupus.jpg'
  },
  {
    zone_id: 2,
    common_name: 'Zebra shark',
    slug: 'zebra-shark',
    scientific_name: 'Stegostoma tigrinum',
    iucn_status: 'EN',
    summary: 'A three-metre shark that spends most of the day lying still on the sand.',
    description: 'Adult zebra sharks are pale with dark spots, while juveniles have bold stripes that inspired the common name. They spend much of their time close to reef and sandy habitats, searching for small fish and invertebrates.',
    feared: 'Three metres of shark is enough to empty most stretches of water.',
    reality: 'Size is a poor guide. This one works the bottom for shellfish and small fish, and is calm enough that divers regularly swim past resting individuals. Fishing pressure has taken it to Endangered.',
    habitat_note: 'A large reef lagoon with broad sandy resting areas, long unobstructed swimming routes and caves or shaded sections away from the busiest viewing windows.',
    image: 'stegostoma-tigrinum.jpg'
  },
  {
    zone_id: 2,
    common_name: 'Giant moray',
    slug: 'giant-moray',
    scientific_name: 'Gymnothorax javanicus',
    iucn_status: 'LC',
    summary: 'The open mouth is not a threat display. It is how the animal breathes.',
    description: 'The giant moray is the heaviest moray species and may reach about three metres in length. It spends much of its time in reef holes and crevices, feeding mainly on fish and occasionally crustaceans.',
    feared: 'A moray holding its mouth open, teeth showing, reads as a warning.',
    reality: 'It is breathing. Morays pump water over their gills by opening and closing the jaw, and they do it constantly. They do bite when cornered or hand-fed, which is why nobody should do either.',
    habitat_note: 'A reef wall with several full-body caves and passages, low-light retreat areas and enough space for the moray to remain completely out of public view when it chooses.',
    image: 'gymnothorax-javanicus.jpg'
  },
  {
    zone_id: 2,
    common_name: 'Great barracuda',
    slug: 'great-barracuda',
    scientific_name: 'Sphyraena barracuda',
    iucn_status: 'LC',
    summary: 'Silver, fast, and mostly interested in the fish you have not noticed.',
    description: 'A long, muscular reef predator equipped with a large mouth and prominent fang-like teeth. It hunts fish using sudden bursts of speed and often hangs almost motionless in open water between attacks.',
    feared: 'Divers describe barracudas hanging motionless in the water, watching them.',
    reality: 'They are watching, in the sense that they watch everything. Unprovoked bites are rare, and most on record involve a speared fish on a line or a piece of shiny jewellery mistaken for a target.',
    habitat_note: 'A long open-water reef tank with clear swimming lanes, moderate current, high oxygenation and structures positioned so the fish can cruise without tight turns.',
    image: 'sphyraena-barracuda.jpg'
  },
  {
    zone_id: 2,
    common_name: 'Red lionfish',
    slug: 'red-lionfish',
    scientific_name: 'Pterois volitans',
    iucn_status: 'LC',
    summary: 'Venomous, spectacular, and the only animal here that is the invader.',
    description: 'A striped Indo-Pacific scorpionfish with broad fan-like pectoral fins and long venomous dorsal spines. It ambushes small fish and crustaceans, often sheltering around reef structure during the day.',
    feared: 'Those fanned spines look like something the fish is about to use.',
    reality: 'A lionfish cannot fire its spines or aim them; the venom only matters if something presses against it. The real damage runs outward instead. Released from home aquariums, lionfish have spread across the Caribbean and eaten their way through the native reef fish.',
    habitat_note: 'A complex reef habitat with caves, ledges, shaded resting points and enough open water for slow hovering and natural ambush behaviour.',
    image: 'pterois-volitans.jpg'
  },
  {
    zone_id: 3,
    common_name: 'Saltwater crocodile',
    slug: 'saltwater-crocodile',
    scientific_name: 'Crocodylus porosus',
    iucn_status: 'LC',
    summary: 'Least Concern on paper, and gone from half the coastline it used to hold.',
    description: 'A massive crocodilian adapted to rivers, estuaries, mangroves and coastal waters across the Indo-Pacific. It is a patient ambush predator capable of taking large prey at the water\'s edge.',
    feared: 'Every documentary frames this animal as one that hunts people.',
    reality: 'Here the fear is earned: a large adult can kill, and does. What the reputation hides is the other half. The species is listed as Least Concern, yet it has been wiped out across much of the range it once held.',
    habitat_note: 'A large brackish pool connected to a substantial dry basking bank, vegetated retreat areas and visual barriers that allow the crocodile to move away from visitors.',
    image: 'crocodylus-porosus.jpg'
  },
  {
    zone_id: 3,
    common_name: 'Smooth toadfish',
    slug: 'smooth-toadfish',
    scientific_name: 'Tetractenos glaber',
    iucn_status: 'LC',
    summary: 'Poisonous, not venomous. That difference decides whether it can hurt you.',
    description: 'A compact pufferfish from southern Australian bays and estuaries, where it often moves over sandy flats and brackish shallows. Like other toxic puffers, its tissues can contain tetrodotoxin.',
    feared: 'A poisonous fish sounds like something you would not want to swim beside.',
    reality: 'Poison has to be eaten; venom is injected. This puffer carries tetrodotoxin in its tissues, so the danger lies in putting it in your mouth, not in sharing an estuary with it.',
    habitat_note: 'A shallow estuarine tank with sand and mud, gentle salinity variation, sheltered edges and open bottom space for normal foraging and schooling behaviour.',
    image: 'tetractenos-glaber.jpg'
  },
  {
    zone_id: 3,
    common_name: 'Coconut crab',
    slug: 'coconut-crab',
    scientific_name: 'Birgus latro',
    iucn_status: 'VU',
    summary: 'The strongest grip of any crustacean, used almost entirely on fruit.',
    description: 'A huge land-dwelling hermit crab relative that can climb, dig and manipulate food with powerful claws. Adults are terrestrial, although their life cycle remains tied to the sea because larvae develop in marine water.',
    feared: 'A crab the size of a dog, with claws that can break bone, invites obvious conclusions.',
    reality: 'The grip is real and worth respecting. What it is for is husking coconuts and clearing up whatever the tide leaves behind. The crab, meanwhile, is Vulnerable: slow to mature and easy to collect.',
    habitat_note: 'A humid raised island above the waterline with deep diggable substrate, shaded retreats, sturdy climbing structures and secure dry feeding areas.',
    image: 'birgus-latro.jpg'
  },
  {
    zone_id: 3,
    common_name: 'Yellow-lipped sea krait',
    slug: 'yellow-lipped-sea-krait',
    scientific_name: 'Laticauda colubrina',
    iucn_status: 'LC',
    summary: 'Venom stronger than a cobra\'s, in an animal that rarely bothers to use it.',
    description: 'A black-and-white banded sea krait with a yellow snout, flattened swimming tail and an amphibious lifestyle. It hunts eels and other fish underwater but regularly comes ashore to rest, digest and reproduce.',
    feared: 'A venomous snake swimming towards you is not a reassuring sight.',
    reality: 'Sea kraits are famously reluctant to bite; in some fishing communities they are lifted out of the nets by hand. Potency and temperament are separate things, and this snake has one without the other. It should still never be picked up.',
    habitat_note: 'Connected marine and terrestrial sections with open swimming water, rock crevices, dry resting ledges, high humidity and secure escape-proof barriers.',
    image: 'laticauda-colubrina.jpg'
  },
  {
    zone_id: 4,
    common_name: 'Sand tiger shark',
    slug: 'sand-tiger-shark',
    scientific_name: 'Carcharias taurus',
    iucn_status: 'CR',
    summary: 'The most frightening mouth in the ocean, attached to an unhurried animal.',
    description: 'A heavy-bodied coastal shark with long protruding teeth that remain visible even when its mouth is mostly closed. It often cruises slowly around reefs, wrecks and sandy coastal habitats.',
    feared: 'The teeth never go away. Even closed, the mouth looks like an open threat.',
    reality: 'Those needle teeth grip fish; they are not built for tearing large prey. Divers know the species as one of the calmer large sharks. It is also Critically Endangered.',
    habitat_note: 'A very large open-water habitat with long continuous swimming circuits, broad turns, excellent oxygenation and deeper areas where animals can move away from visitor activity.',
    image: 'carcharias-taurus.jpg'
  },
  {
    zone_id: 4,
    common_name: 'Great hammerhead',
    slug: 'great-hammerhead',
    scientific_name: 'Sphyrna mokarran',
    iucn_status: 'CR',
    summary: 'The head is a sensor, not a weapon, and the species is nearly gone.',
    description: 'A very large tropical shark recognised by its broad, nearly straight hammer-shaped head and tall first dorsal fin. It hunts rays, fish and other marine prey across coastal and offshore habitats.',
    feared: 'The silhouette is strange enough that people assume it evolved for attacking.',
    reality: 'The cephalofoil spreads the shark\'s electrical sensors across a wider sweep and helps it pin stingrays against the seabed. It is a tool aimed at rays. Fishing has driven the population down to Critically Endangered.',
    habitat_note: 'An institution-scale pelagic tank with extremely broad turning radii, uninterrupted swimming routes, strong water movement and deep low-disturbance sections.',
    image: 'sphyrna-mokarran.jpg'
  },
  {
    zone_id: 4,
    common_name: 'Longcomb sawfish',
    slug: 'longcomb-sawfish',
    scientific_name: 'Pristis zijsron',
    iucn_status: 'CR',
    summary: 'A ray with a chainsaw for a face, and almost none left in the water.',
    description: 'A very large sawfish of shallow coastal waters, estuaries and lagoons, with an elongated rostrum edged by tooth-like denticles. It detects prey in murky water and uses the rostrum while feeding on fish and bottom-dwelling animals.',
    feared: 'The rostrum looks built to cut whatever comes close.',
    reality: 'The saw detects and stuns fish in murky water, swiped sideways through a shoal. It is also the reason the species collapsed: it snags in every net it meets, and sawfish are now among the most threatened fish in the sea.',
    habitat_note: 'A huge shallow coastal habitat with broad sandy and muddy bottom areas, no narrow corners and enough open water for the entire rostrum to turn without contacting structures.',
    image: 'pristis-zijsron.jpg'
  },
  {
    zone_id: 4,
    common_name: 'Giant grouper',
    slug: 'giant-grouper',
    scientific_name: 'Epinephelus lanceolatus',
    iucn_status: 'DD',
    summary: 'Two metres of fish that eats by inhaling, and nobody has counted them.',
    description: 'A massive Indo-Pacific grouper that can grow well beyond two metres and live around reefs, caves, wrecks and estuaries. It feeds on large crustaceans, fish and other substantial prey using a powerful suction-feeding strike.',
    feared: 'A mouth that wide suggests it could take a diver without effort.',
    reality: 'It feeds by suction, opening its jaws and pulling in whatever is close: crabs, fish, the occasional small shark. Verified incidents with people are very rare. The IUCN lists it as Data Deficient, which is a polite way of saying nobody knows how many are left.',
    habitat_note: 'A very large reef tank with deep caves and wreck-like shelters, broad open floor space and enough room for an adult to turn and rest without crowding.',
    image: 'epinephelus-lanceolatus.jpg'
  },
  {
    zone_id: 5,
    common_name: 'Reef stonefish',
    slug: 'reef-stonefish',
    scientific_name: 'Synanceia verrucosa',
    iucn_status: 'LC',
    summary: 'The most venomous fish known, and it looks exactly like a rock.',
    description: 'A thick-bodied reef fish that closely resembles rock, coral rubble or sand when resting on the bottom. It is an ambush predator armed with powerful venom glands associated with its dorsal spines.',
    feared: 'It is imagined lying in wait for swimmers.',
    reality: 'It is lying in wait for small fish. The venom sits in the dorsal spines and works only in defence, which is why almost every injury begins with a bare foot coming down on what looked like stone.',
    habitat_note: 'A secure no-contact tank with sand, rubble and rock that permit natural camouflage while maintaining clear staff visibility and safe access procedures.',
    image: 'synanceia-verrucosa.jpg'
  },
  {
    zone_id: 5,
    common_name: 'Greater blue-ringed octopus',
    slug: 'greater-blue-ringed-octopus',
    scientific_name: 'Hapalochlaena lunulata',
    iucn_status: 'LC',
    summary: 'Smaller than a golf ball, and there is no antivenom.',
    description: 'A small Indo-Pacific octopus that can intensify vivid blue rings when disturbed. It hunts small crustaceans and carries tetrodotoxin in its saliva, making a bite medically serious despite the animal\'s small size.',
    feared: 'Small and brightly coloured usually reads as harmless, or even as worth picking up.',
    reality: 'Here the instinct is exactly backwards. The rings are a warning, the saliva carries tetrodotoxin, and a bite can paralyse a person\'s breathing within minutes. The octopus itself is shy. The danger starts when a hand goes into the water.',
    habitat_note: 'A fully escape-proof species tank with rock dens, shells, visual barriers and manipulable enrichment, with zero opportunity for public contact.',
    image: 'hapalochlaena-lunulata.jpg'
  },
  {
    zone_id: 5,
    common_name: 'Geography cone',
    slug: 'geography-cone',
    scientific_name: 'Conus geographus',
    iucn_status: 'LC',
    summary: 'A shell worth collecting, with a loaded harpoon inside it.',
    description: 'A large predatory cone snail from tropical Indo-Pacific reefs and sandy bottoms. It captures fish by extending a proboscis and firing a modified radular tooth that delivers a powerful cocktail of venom.',
    feared: 'It looks like a souvenir. That is the entire problem.',
    reality: 'The snail hunts fish by firing a hollow tooth loaded with venom, and it will fire it into a hand holding the shell. Divers are given one rule for every cone snail: if the shell is occupied, put it down.',
    habitat_note: 'A locked species-only display with deep sand for burying, reef rubble for cover, low disturbance and feeding procedures that never require routine bare-hand contact.',
    image: 'conus-geographus.jpg'
  },
  {
    zone_id: 5,
    common_name: 'Flower urchin',
    slug: 'flower-urchin',
    scientific_name: 'Toxopneustes pileolus',
    iucn_status: 'NE',
    summary: 'The prettiest animal in the room, covered in venomous jaws.',
    description: 'A tropical Indo-Pacific sea urchin covered with conspicuous flower-like pedicellariae between its short spines. These tiny jawed structures can grasp skin and deliver venom on contact.',
    feared: 'The flower-like surface looks soft. Nothing about it says do not touch.',
    reality: 'Each flower is a pedicellaria: a tiny jaw on a stalk that clamps onto skin and injects venom. Reported stings involve severe pain and, in some cases, difficulty breathing. The urchin never moves towards anybody. It does not need to.',
    habitat_note: 'A no-touch reef display with stable rock and rubble, grazing surfaces, shaded areas and enough spacing that the urchin can move without being trapped against glass or decor.',
    image: 'toxopneustes-pileolus.jpg'
  },
  {
    zone_id: 6,
    common_name: 'Australian box jellyfish',
    slug: 'australian-box-jellyfish',
    scientific_name: 'Chironex fleckeri',
    iucn_status: 'NE',
    summary: 'Almost invisible, and the reason Australian beaches close in summer.',
    description: 'A large, actively swimming box jellyfish with a cube-shaped bell, complex eyes and numerous tentacles armed with nematocysts. Severe envenomation can cause extreme pain, cardiovascular collapse and death.',
    feared: 'A jellyfish drifting past seems harmless next to anything with teeth.',
    reality: 'This one has killed more people in Australian waters than sharks have. The tentacles fire on contact, the pain is immediate, and a severe sting can stop the heart before anyone reaches the beach. It does not need to notice you at all.',
    habitat_note: 'A dedicated specialist jelly system with smooth surfaces, carefully controlled flow, stable tropical water conditions and no possibility of visitor contact with tentacles or tank water.',
    image: 'chironex-fleckeri.jpg'
  },
  {
    zone_id: 6,
    common_name: 'Irukandji jellyfish',
    slug: 'irukandji-jellyfish',
    scientific_name: 'Carukia barnesi',
    iucn_status: 'NE',
    summary: 'The size of a fingernail. The sting sends people to intensive care.',
    description: 'A very small Australian box jellyfish with a transparent bell and long fine tentacles. Its sting can trigger Irukandji syndrome, including severe pain, vomiting, sweating, hypertension and potentially dangerous cardiovascular complications.',
    feared: 'Something this small is easy to write off as a minor sting.',
    reality: 'The sting itself is often mild. What arrives half an hour later is Irukandji syndrome: crushing pain, vomiting, a racing heart and dangerously high blood pressure. It is the clearest argument in the building that size tells you nothing.',
    habitat_note: 'A secure small-species jelly system with gentle controlled circulation, fine filtration protection, appropriate live prey and dark surroundings that make the transparent animals easier to observe.',
    image: 'carukia-barnesi.jpg'
  },
  {
    zone_id: 6,
    common_name: 'Portuguese man o\' war',
    slug: 'portuguese-man-o-war',
    scientific_name: 'Physalia physalis',
    iucn_status: 'NE',
    summary: 'Not a jellyfish. Not even a single animal.',
    description: 'Despite its jellyfish-like appearance, a Portuguese man o\' war is a siphonophore colony made of specialised zooids working together. Its surface float is moved by wind and currents while long tentacles capture fish and other prey below.',
    feared: 'It is usually described as a deadly jellyfish that drifts after swimmers.',
    reality: 'It is a siphonophore: a colony of separate organisms living as one body, with no way of swimming after anything. It goes where the wind takes it. The sting is severe, and tentacles torn loose on the sand still work, but deaths are rare.',
    habitat_note: 'A purpose-built surface-oriented display with an open air-water interface, gentle directional current, protected overflows and enough length for the float and trailing tentacles to travel without snagging.',
    image: 'physalia-physalis.jpg'
  },
  {
    zone_id: 6,
    common_name: 'Lion\'s mane jellyfish',
    slug: 'lions-mane-jellyfish',
    scientific_name: 'Cyanea capillata',
    iucn_status: 'NE',
    summary: 'Tentacles longer than a bus, and a sting most people walk away from.',
    description: 'One of the largest jellyfish species, with a broad bell and masses of long trailing tentacles. It lives mainly in cool northern waters and uses stinging cells to capture small fish and planktonic prey.',
    feared: 'The largest jellyfish in the world, trailing a curtain of tentacles behind it.',
    reality: 'It is also the mildest animal in this room. The sting hurts, and for most people that is the end of it. Standing it beside the box jellies is deliberate: the biggest thing here is nowhere near the most dangerous, which is the point of the entire route.',
    habitat_note: 'A chilled circular-flow jelly exhibit with smooth walls, wide clearance for the tentacle mass and carefully tuned current that keeps the animal suspended without damaging its bell.',
    image: 'cyanea-capillata.jpg'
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

  const speciesStatement = db.prepare(
    `INSERT INTO species
       (zone_id, common_name, slug, scientific_name, iucn_status,
        summary, description, feared, reality, habitat_note, image)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );

  for (const animal of species) {
    speciesStatement.run(
      animal.zone_id, animal.common_name, animal.slug,
      animal.scientific_name, animal.iucn_status, animal.summary,
      animal.description, animal.feared, animal.reality,
      animal.habitat_note, animal.image
    );
  }

  speciesStatement.finalize();
  console.log(`Inserted ${species.length} species`);
});

db.close();