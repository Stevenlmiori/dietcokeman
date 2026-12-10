/* ===========================================================
   DietCokeMan Challenge — quiz data
   -----------------------------------------------------------
   To add a quiz, append an object to QUIZZES. Shape:

   {
     slug:  'url-safe-id',
     title: 'Shown everywhere',
     sub:   'one-line subtitle',
     blurb: 'longer line under the title',
     category: 'Sports',           // exactly one, from TAXONOMY.categories
     tags:  ['NFL','Football','All-Time'], // from TAXONOMY.tags; league, sport, then kind
     mode:  'timed'|'chill',       // preselected mode
     time:  300,                   // seconds, timed mode
     cols:  'multi'|'single'|'two'|'three'|'four', // board layout ('two'/'three'/'four' = fixed columns on desktop)
     hideSub: true,                // hide each item's `sub` until that row is solved
     modes: ['timed','chill'],     // which mode buttons to offer (default: both)
     match: 'full',                // optional: full names only (no last-name shortcut)
     featured: true,               // optional: time-sensitive, shown in the hub's "This week" section
     pin: true,                    // optional: kept at the top of the hub (Best Drink, Favorite Movies)
     created: '2026-11-17T17:03:54-06:00', // ISO 8601 with offset; hub shows New badge for 24h after this
     groups: [{
       name: 'Group heading',
       note: 'right-side label',   // optional
       items: [{
         a: 'Correct Answer',      // full or last name; an unusual first name; never a common one alone
         hint: '32.13',            // right-hand clue, optional
         sub: 'CIN',               // small clue after the blank, optional
         rk: '1.01',               // overrides the rank badge, optional
         alias: ['extra','spellings']   // optional
       }]
     }]
   }
   =========================================================== */

/* The one list of categories and tags. Every quiz names one category and a
   few tags from here; the hub's search and filters are built from them, and
   it warns in the console about anything not on this list. Add a new
   category or tag here first, then use it. Sports tags go league, sport,
   then kind; business tags go market, then kind. */
window.TAXONOMY = {
  categories: ['Sports', 'Movies', 'TV', 'Games', 'Business', 'Food & Drink', 'History', 'Geography', 'Science', 'Music', 'Culture', 'Bible'],
  tags: {
    league: ['NFL', 'NBA', 'MLB', 'NHL', 'NCAA'],
    sport:  ['Football', 'Basketball', 'Baseball', 'Hockey', 'Golf', 'Soccer'],
    market: ['S&P 500', 'Companies', 'Stocks'],
    topic:  ['Drinks', 'Restaurants', 'Box Office', 'Oscars', 'Favorites', 'Disney', 'Minecraft', 'Kids', 'Presidents', 'US States', 'World', 'Sitcoms', 'Pokémon', 'Space', 'Comics', 'Video Games', 'Chemistry', 'Cereal', 'Baby Names', 'Bible', 'Star Wars', 'Candy', 'Currencies', 'Christmas', 'Anatomy', 'US History', 'World History', 'Lord of the Rings', 'Design', 'Board Games'],
    kind:   ['All-Time', 'This Season', 'Throwback', 'Career Leaders', 'Awards', 'Champions', 'Draft', 'Fantasy', 'Betting']
  },
  /* The little emoji in each hub card's corner. The most specific match wins:
     a quiz's own `icon`, then the first of its tags listed here, then its
     category. A sports quiz shows its sport's ball, not a generic trophy. */
  icons: {
    tags: {
      Football: '🏈', Basketball: '🏀', Baseball: '⚾', Hockey: '🏒', Golf: '⛳', Soccer: '⚽',
      Drinks: '🥤', Restaurants: '🍔', Oscars: '🏆', 'Box Office': '🎬',
      Stocks: '📈', 'S&P 500': '📈', Minecraft: '⛏️', Disney: '👑', Presidents: '🇺🇸', World: '🌎',
      Pokémon: '⚡', Space: '🪐', Comics: '🦸', Christmas: '🎄', Anatomy: '🦴',
      Kids: '🧒', 'Video Games': '🕹️', Candy: '🍬', Cereal: '🥣', 'Baby Names': '👶',
      'Star Wars': '🌌', Currencies: '💱', Chemistry: '⚗️', Sitcoms: '🛋️', Favorites: '⭐',
      'US States': '🗺️', Bible: '📖', 'Lord of the Rings': '💍', Design: '🎨', 'Board Games': '🎲'
    },
    categories: {
      Sports: '🏆', Movies: '🎬', TV: '📺', Games: '🎮', Business: '💼', 'Food & Drink': '🍽️',
      History: '🏛️', Geography: '🗺️', Science: '🔬', Music: '🎵', Culture: '🎭', Bible: '📖'
    }
  }
};

/* Client-side "New" badge: true when `created` is within the last 24 hours. */
window.QUIZ_NEW_MS = 24 * 60 * 60 * 1000;
window.isQuizNew = function (q) {
  const s = typeof q === 'string' ? q : q && q.created;
  if (!s) return false;
  const t = Date.parse(s);
  return !Number.isNaN(t) && Date.now() - t < window.QUIZ_NEW_MS;
};
window.quizNewBadge = function (q) {
  if (!window.isQuizNew(q)) return '';
  return '<span class="quiz-new-badge" aria-label="New within the last 24 hours">New</span>';
};

window.QUIZZES = [

{
  slug: 'best-drink',
  created: '2026-11-17T17:03:54-06:00',
  pin: true,                       // stays at the top of the hub
  title: 'Best Drink of All Time',
  sub: 'One answer. You know it.',
  blurb: 'Name the greatest drink ever made. There is exactly one correct answer.',
  // Steven's request: a one-answer quiz whose only answer is Diet Coke. Full
  // names only, so plain "coke" (or "diet") doesn't get there by accident.
  category: 'Food & Drink',
  tags: ['Drinks', 'All-Time'],
  match: 'full',
  mode: 'timed',
  time: 30,
  cols: 'single',
  // wrong guesses that deserve their own reply (keys are normalised: lowercase, letters and digits only)
  nope: {
    pepsi: 'Absolutely not.',
    dietpepsi: 'Wrong cola. Wrong company. Wrong everything.',
    pepsizero: 'Not even close.',
    coke: 'Close. Which Coke, though?',
    cocacola: 'Close. Which Coke, though?',
    cokeclassic: 'Respectable. Still wrong.',
    cokezero: 'The impostor. Try again.',
    cokezerosugar: 'The impostor. Try again.',
    drpepper: 'Bold. Wrong.',
    dietdrpepper: 'So close and yet so far.',
    sprite: 'No.',
    water: 'Technically healthy. Still wrong.',
    coffee: 'A fine drink. Not the best drink.',
    beer: 'Not on this site.',
    tab: 'Respect the ancestor. Still wrong.'
  },
  groups: [
    { name: 'The Greatest Drink Ever Made', items: [
      { a: 'Diet Coke', rk: '1', hint: 'Ice cold', alias: ['diet coca cola', 'diet coca-cola', 'dc', 'diet coke can', 'a diet coke'] }
    ]}
  ]
},

{
  slug: 'dietcokeman-favorite-movies',
  created: '2026-11-17T17:54:46-06:00',
  pin: true,                       // stays at the top of the hub
  title: "DietCokeMan's Favorite Movies",
  sub: '64 favorites, in his order',
  blurb: "DietCokeMan's 64 favorite movies, ranked by the man himself. The year each one came out is your clue.",
  // Steven's own list and order (2026-11-17). Years from each film's Wikipedia short description
  // ("1994 film by Frank Darabont"). The Place Beyond the Pines is 2012 per Wikipedia (US release March 2013).
  category: 'Movies',
  tags: ['Favorites'],
  icon: '🍿',
  match: 'full',
  mode: 'timed',
  time: 600,
  cols: 'two',
  groups: [
    { name: '1–16', items: [
      { a: 'The Shawshank Redemption', rk: '1', hint: '1994', alias: ['shawshank'] },
      { a: 'Interstellar', rk: '2', hint: '2014' },
      { a: 'Saving Private Ryan', rk: '3', hint: '1998', alias: ['private ryan'] },
      { a: 'Good Will Hunting', rk: '4', hint: '1997' },
      { a: 'There Will Be Blood', rk: '5', hint: '2007' },
      { a: 'Forrest Gump', rk: '6', hint: '1994', alias: ['forest gump'] },
      { a: 'No Country for Old Men', rk: '7', hint: '2007', alias: ['no country'] },
      { a: 'Inception', rk: '8', hint: '2010' },
      { a: 'The Truman Show', rk: '9', hint: '1998', alias: ['truman'] },
      { a: 'Braveheart', rk: '10', hint: '1995', alias: ['brave heart'] },
      { a: 'Mystic River', rk: '11', hint: '2003' },
      { a: 'The Dark Knight', rk: '12', hint: '2008', alias: ['batman','the dark knight batman'] },
      { a: 'The Empire Strikes Back', rk: '13', hint: '1980', alias: ['empire strikes back','star wars empire strikes back','star wars the empire strikes back','star wars episode v','episode v','star wars','empire'] },
      { a: 'Cast Away', rk: '14', hint: '2000', alias: ['castaway'] },
      { a: 'The Departed', rk: '15', hint: '2006' },
      { a: 'Gladiator', rk: '16', hint: '2000' }
    ]},
    { name: '17–32', items: [
      { a: 'Se7en', rk: '17', hint: '1995', alias: ['seven'] },
      { a: 'Rounders', rk: '18', hint: '1998' },
      { a: 'Fight Club', rk: '19', hint: '1999' },
      { a: 'Ocean\'s Eleven', rk: '20', hint: '2001', alias: ['oceans 11','oceans eleven','oceans'] },
      { a: 'Jurassic Park', rk: '21', hint: '1993' },
      { a: 'Signs', rk: '22', hint: '2002' },
      { a: 'Catch Me If You Can', rk: '23', hint: '2002', alias: ['catch me if you can'] },
      { a: 'Dead Poets Society', rk: '24', hint: '1989', alias: ['dead poets'] },
      { a: 'Man on Fire', rk: '25', hint: '2004' },
      { a: 'The Prestige', rk: '26', hint: '2006' },
      { a: 'The Matrix', rk: '27', hint: '1999' },
      { a: 'Elf', rk: '28', hint: '2003' },
      { a: 'Independence Day', rk: '29', hint: '1996', alias: ['id4'] },
      { a: 'The Big Short', rk: '30', hint: '2015' },
      { a: 'The Patriot', rk: '31', hint: '2000' },
      { a: 'Sicario', rk: '32', hint: '2015' }
    ]},
    { name: '33–48', items: [
      { a: 'The Sandlot', rk: '33', hint: '1993', alias: ['sand lot'] },
      { a: 'Mission: Impossible', rk: '34', hint: '1996', alias: ['mission impossible','mi'] },
      { a: 'Gangs of New York', rk: '35', hint: '2002' },
      { a: 'Anchorman: The Legend of Ron Burgundy', rk: '36', hint: '2004', alias: ['anchorman','ron burgundy','anchorman the legend of ron burgundy'] },
      { a: 'Office Space', rk: '37', hint: '1999' },
      { a: 'Dumb and Dumber', rk: '38', hint: '1994', alias: ['dumb & dumber','dumb n dumber'] },
      { a: 'Tommy Boy', rk: '39', hint: '1995' },
      { a: 'Billy Madison', rk: '40', hint: '1995' },
      { a: 'Happy Gilmore', rk: '41', hint: '1996' },
      { a: 'The Social Network', rk: '42', hint: '2010' },
      { a: 'Heat', rk: '43', hint: '1995' },
      { a: 'Moneyball', rk: '44', hint: '2011', alias: ['money ball'] },
      { a: 'The Princess Bride', rk: '45', hint: '1987' },
      { a: 'The Royal Tenenbaums', rk: '46', hint: '2001', alias: ['tenenbaums'] },
      { a: 'The Fugitive', rk: '47', hint: '1993' },
      { a: 'Air Force One', rk: '48', hint: '1997', alias: ['af1'] }
    ]},
    { name: '49–64', items: [
      { a: 'Clear and Present Danger', rk: '49', hint: '1994', alias: ['clear & present danger'] },
      { a: 'Patriot Games', rk: '50', hint: '1992' },
      { a: 'Arrival', rk: '51', hint: '2016' },
      { a: 'Zoolander', rk: '52', hint: '2001' },
      { a: 'Step Brothers', rk: '53', hint: '2008', alias: ['stepbrothers'] },
      { a: 'Apollo 13', rk: '54', hint: '1995', alias: ['apollo thirteen'] },
      { a: 'A Time to Kill', rk: '55', hint: '1996' },
      { a: 'Remember the Titans', rk: '56', hint: '2000' },
      { a: 'Rudy', rk: '57', hint: '1993' },
      { a: 'Training Day', rk: '58', hint: '2001' },
      { a: 'Inglourious Basterds', rk: '59', hint: '2009', alias: ['inglorious basterds','inglorious bastards','inglourious bastards'] },
      { a: 'The Town', rk: '60', hint: '2010' },
      { a: 'Toy Story', rk: '61', hint: '1995' },
      { a: 'War of the Worlds', rk: '62', hint: '2005' },
      { a: 'The Place Beyond the Pines', rk: '63', hint: '2012' },
      { a: 'Arlington Road', rk: '64', hint: '1999' }
    ]}
  ]
},

{
  slug: 'disney-princesses',
  created: '2026-11-17T19:05:24-06:00',
  title: 'Disney Princesses',
  sub: 'Name every princess',
  blurb: "Can you name all 13 official Disney Princesses, plus the two Frozen sisters? Each row shows the year her movie came out and her sidekick.",
  // Built for Jamesyn (10). The 13 official members per Wikipedia "Disney Princess" (Raya, 2021, is the 13th;
  // Anna and Elsa were considered but never joined, so they're a bonus section). Clues are the year and the
  // sidekick, not the movie title, which would give away Mulan, Moana, Raya, Cinderella and Pocahontas.
  category: 'Movies',
  tags: ['Disney', 'Kids'],
  icon: '👑',
  match: 'full',
  mode: 'chill',
  time: 180,
  cols: 'single',
  nope: {
    barbie: 'Barbie is awesome, but she is not a Disney princess!',
    fiona: 'Fiona is a princess from Shrek, not Disney!',
    princessfiona: 'Fiona is a princess from Shrek, not Disney!',
    peach: 'Wrong castle! Peach is from Mario.',
    princesspeach: 'Wrong castle! Peach is from Mario.',
    leia: 'Disney owns Star Wars, but Leia is not on this list!',
    princessleia: 'Disney owns Star Wars, but Leia is not on this list!',
    tinkerbell: 'She is a fairy, not a princess!',
    vanellope: 'She is a princess, but not an official Disney one!',
    sofia: 'Sofia the First is a TV princess, not one of these!',
    olaf: 'Olaf is a snowman! Try the people who made him.',
    mushu: 'Mushu is the sidekick! Who is his princess?',
    elena: 'Elena of Avalor is a TV princess, not one of these!'
  },
  groups: [
    { name: 'The Official Princesses', items: [
      { a: 'Snow White', rk: '1', sub: '1937', hint: 'Seven Dwarfs', alias: ['snow','snowwhite','princess snow white'] },
      { a: 'Cinderella', rk: '2', sub: '1950', hint: 'Gus & Jaq', alias: ['cinderelly','cinderela','cindy','princess cinderella'] },
      { a: 'Aurora', rk: '3', sub: '1959', hint: 'Three good fairies', alias: ['sleeping beauty','briar rose','arora','princess aurora'] },
      { a: 'Ariel', rk: '4', sub: '1989', hint: 'Flounder', alias: ['little mermaid','the little mermaid','ariell','arial','princess ariel'] },
      { a: 'Belle', rk: '5', sub: '1991', hint: 'Chip', alias: ['bell','bella','princess belle'] },
      { a: 'Jasmine', rk: '6', sub: '1992', hint: 'Rajah the tiger', alias: ['jasmin','jazmine','jazmin','jasmeen','jazmeen','jasmene','princess jasmine'] },
      { a: 'Pocahontas', rk: '7', sub: '1995', hint: 'Meeko', alias: ['pocahantas','pocohontas','pocahontus','princess pocahontas'] },
      { a: 'Mulan', rk: '8', sub: '1998', hint: 'Mushu', alias: ['fa mulan','hua mulan','moolan','princess mulan'] },
      { a: 'Tiana', rk: '9', sub: '2009', hint: 'Louis', alias: ['tianna','tiyana','princess tiana'] },
      { a: 'Rapunzel', rk: '10', sub: '2010', hint: 'Pascal', alias: ['repunzel','rapunzle','rapunsel','rapunzell','princess rapunzel'] },
      { a: 'Merida', rk: '11', sub: '2012', hint: 'Angus the horse', alias: ['marida','meridah','princess merida'] },
      { a: 'Moana', rk: '12', sub: '2016', hint: 'Heihei', alias: ['moanna','mowana','moanah','muana','princess moana'] },
      { a: 'Raya', rk: '13', sub: '2021', hint: 'Sisu', alias: ['raia','princess raya'] }
    ]},
    { name: 'Royalty Too', items: [
      { a: 'Anna', rk: '14', sub: '2013', hint: 'Kristoff & Sven', alias: ['ana','anah','princess anna'] },
      { a: 'Elsa', rk: '15', sub: '2013', hint: 'Olaf', alias: ['elssa','else','elza','princess elsa'] }
    ]}
  ]
},

{
  slug: 'minecraft-mobs',
  created: '2026-11-17T20:58:37-06:00',
  title: 'Minecraft Mobs',
  sub: 'Name every mob in the game',
  blurb: "How many of Minecraft's 88 mobs can you name? Every row has a hint. Passive, neutral, hostile, and the two bosses.",
  // For Steven's boys. The current list from minecraft.wiki "Mob" (passive/neutral/hostile/boss),
  // pulled 2026-11-17, through the Sulfur Cube. Full names only: "spider" must not also fill Cave Spider,
  // "zombie" must not fill four zombies. Old names and kid spellings are aliases (zombie pigman, snowman).
  // Upcoming mobs (Blub, Frostbite) are left out until they ship; re-pull when they do.
  category: 'Games',
  tags: ['Minecraft', 'Kids'],
  match: 'full',
  mode: 'chill',
  time: 600,
  cols: 'single',          // sentence-long hints need the full row
  nope: {
    herobrine: "Herobrine isn't real... or is he?",
    steve: "That's you, the player! Mobs only.",
    alex: "That's you, the player! Mobs only.",
    killerbunny: 'The killer bunny is a rare rabbit! Try rabbit.',
    giant: 'Giants are in the code but never spawn. Try another!',
    illusioner: 'The illusioner never spawns on its own. Try another!',
    notch: 'Notch made the game! Mobs only.',
    jeb: 'A sheep named jeb_ is a rainbow sheep! Try sheep.',
    dinnerbone: 'Name a mob Dinnerbone and it flips upside down! Try another.',
    chickenjockey: 'A chicken jockey is a baby zombie on a chicken! Name them one at a time.'
  },
  groups: [
    { name: 'Passive', items: [
      { a: 'Allay', hint: 'Blue flier that collects items for you', alias: ['allays','ally'] },
      { a: 'Armadillo', hint: 'Rolls into a ball; drops scutes', alias: ['armadilo'] },
      { a: 'Axolotl', hint: 'Cute swimmer in lush caves', alias: ['axolottl','axolotel','axalotl','axlotl','axolotls','axolatl'] },
      { a: 'Bat', hint: 'Squeaks around in dark caves', alias: ['bats'] },
      { a: 'Camel', hint: 'Desert ride for two players', alias: ['camels'] },
      { a: 'Camel Husk', hint: 'Undead version of the desert ride', alias: ['zombie camel'] },
      { a: 'Cat', hint: 'Scares away creepers', alias: ['kitty','kitten','cats'] },
      { a: 'Chicken', hint: 'Lays eggs', alias: ['chickens','chick'] },
      { a: 'Cod', hint: 'Plain ocean fish' },
      { a: 'Copper Golem', hint: 'Sorts your items into chests', alias: ['copper golems'] },
      { a: 'Cow', hint: 'Milk and leather', alias: ['cows'] },
      { a: 'Donkey', hint: 'Can carry a chest on its back', alias: ['donkeys'] },
      { a: 'Frog', hint: 'Eats tiny magma cubes', alias: ['frogs'] },
      { a: 'Glow Squid', hint: 'Its ink makes signs shine', alias: ['glowsquid','glowing squid'] },
      { a: 'Happy Ghast', hint: 'Friendly floating ride for four', alias: ['happy ghasts'] },
      { a: 'Horse', hint: 'Fast ride with a saddle', alias: ['horses'] },
      { a: 'Mooshroom', hint: 'Red and spotted; milk it for stew', alias: ['mushroom cow','moshroom','mooshroom cow'] },
      { a: 'Mule', hint: 'Half horse, half donkey', alias: ['mules'] },
      { a: 'Ocelot', hint: 'Shy jungle cat', alias: ['ocelots','ocelet'] },
      { a: 'Parrot', hint: 'Dances to music', alias: ['parrots','parot'] },
      { a: 'Pig', hint: 'Ride it with a carrot on a stick', alias: ['pigs','piggy'] },
      { a: 'Rabbit', hint: 'Hops around; lucky foot', alias: ['bunny','rabbits'] },
      { a: 'Salmon', hint: 'Swims up rivers' },
      { a: 'Sheep', hint: 'Gives wool', alias: ['sheeps'] },
      { a: 'Skeleton Horse', hint: 'Shows up when lightning strikes', alias: ['skeleton horses'] },
      { a: 'Sniffer', hint: 'Ancient mob that digs up seeds', alias: ['sniffers'] },
      { a: 'Snow Golem', hint: 'Pumpkin head, throws snowballs', alias: ['snowman','snow man','snowgolem'] },
      { a: 'Squid', hint: 'Gives ink sacs', alias: ['squids'] },
      { a: 'Strider', hint: 'Walks on lava', alias: ['striders'] },
      { a: 'Sulfur Cube', hint: 'Bouncy mob from the newest caves', alias: ['sulphur cube'] },
      { a: 'Tadpole', hint: 'Grows up into a frog', alias: ['tadpoles'] },
      { a: 'Tropical Fish', hint: 'Colorful reef swimmer', alias: ['tropical fishes'] },
      { a: 'Turtle', hint: 'Lays eggs on the beach', alias: ['turtles','sea turtle'] },
      { a: 'Villager', hint: 'Trades for emeralds', alias: ['villagers','villiger','vilager'] },
      { a: 'Wandering Trader', hint: 'Shows up with two llamas', alias: ['wandering traders'] },
      { a: 'Zombie Horse', hint: 'Green, rotting ride', alias: ['zombie horses'] }
    ]},
    { name: 'Neutral', items: [
      { a: 'Bee', hint: 'Makes honey; stings if you bother it', alias: ['bees'] },
      { a: 'Cave Spider', hint: 'Poison bite in mineshafts', alias: ['cave spiders'] },
      { a: 'Dolphin', hint: 'Gives you a swimming boost', alias: ['dolphins'] },
      { a: 'Drowned', hint: 'Underwater zombie with a trident', alias: ['drowned zombie','drown'] },
      { a: 'Enderman', hint: 'Don\'t look it in the eyes!', alias: ['endermen','ender man','endermans'] },
      { a: 'Fox', hint: 'Carries things in its mouth', alias: ['foxes','fox'] },
      { a: 'Goat', hint: 'Rams you off mountains', alias: ['goats'] },
      { a: 'Iron Golem', hint: 'Protects villages', alias: ['iron golems','irongolem'] },
      { a: 'Llama', hint: 'Spits at you', alias: ['lama','llamas'] },
      { a: 'Nautilus', hint: 'Underwater ride you can tame' },
      { a: 'Panda', hint: 'Munches bamboo', alias: ['pandas'] },
      { a: 'Piglin', hint: 'Loves gold', alias: ['piglins'] },
      { a: 'Polar Bear', hint: 'Lives in snowy places', alias: ['polar bears'] },
      { a: 'Pufferfish', hint: 'Puffs up and poisons you', alias: ['puffer fish','blowfish'] },
      { a: 'Spider', hint: 'Climbs walls; angry at night', alias: ['spiders'] },
      { a: 'Trader Llama', hint: 'Leashed to the wanderer who sells you stuff', alias: ['trader llamas'] },
      { a: 'Wolf', hint: 'Tame it with a bone', alias: ['dog','wolves','puppy'] },
      { a: 'Zombie Nautilus', hint: 'Undead ride for a drowned' },
      { a: 'Zombified Piglin', hint: 'Gold sword; the whole group attacks', alias: ['zombie pigman','zombie piglin','zombified piglins','pigman'] }
    ]},
    { name: 'Hostile', items: [
      { a: 'Blaze', hint: 'Fire flier in Nether fortresses', alias: ['blazes'] },
      { a: 'Bogged', hint: 'Mossy skeleton with poison arrows' },
      { a: 'Breeze', hint: 'Windy mob in trial chambers', alias: ['breezes'] },
      { a: 'Creaking', hint: 'Only moves when you look away', alias: ['creakings'] },
      { a: 'Creeper', hint: 'Ssss... BOOM', alias: ['creepers','creper'] },
      { a: 'Elder Guardian', hint: 'Boss of the ocean monument', alias: ['elder guardians'] },
      { a: 'Endermite', hint: 'Tiny bug from ender pearls', alias: ['endermites'] },
      { a: 'Evoker', hint: 'Summons fangs and vexes', alias: ['evokers','evocation illager'] },
      { a: 'Ghast', hint: 'Cries and shoots fireballs', alias: ['ghasts'] },
      { a: 'Guardian', hint: 'Laser fish in ocean monuments', alias: ['guardians'] },
      { a: 'Hoglin', hint: 'Giant Nether pig beast', alias: ['hoglins'] },
      { a: 'Husk', hint: 'Desert zombie', alias: ['husks'] },
      { a: 'Magma Cube', hint: 'Bouncy Nether slime', alias: ['magma cubes','magma slime'] },
      { a: 'Parched', hint: 'Desert skeleton with weakness arrows' },
      { a: 'Phantom', hint: 'Swoops at you if you skip sleep', alias: ['phantoms'] },
      { a: 'Piglin Brute', hint: 'Bastion guard with a golden axe', alias: ['brute','piglin brutes'] },
      { a: 'Pillager', hint: 'Crossbow raider', alias: ['pillagers'] },
      { a: 'Ravager', hint: 'Huge beast in raids', alias: ['ravagers'] },
      { a: 'Shulker', hint: 'Hides in a box in End cities', alias: ['shulkers'] },
      { a: 'Silverfish', hint: 'Hides inside stone blocks', alias: ['silver fish'] },
      { a: 'Skeleton', hint: 'Shoots arrows', alias: ['skeletons','skelly'] },
      { a: 'Slime', hint: 'Splits into smaller ones', alias: ['slimes'] },
      { a: 'Stray', hint: 'Frozen skeleton; slowness arrows', alias: ['strays'] },
      { a: 'Vex', hint: 'Tiny flying ghost with a sword', alias: ['vexes'] },
      { a: 'Vindicator', hint: 'Axe-swinging illager', alias: ['vindicators'] },
      { a: 'Warden', hint: 'Blind giant of the Deep Dark', alias: ['wardens'] },
      { a: 'Witch', hint: 'Throws potions', alias: ['witches'] },
      { a: 'Wither Skeleton', hint: 'Dark Nether fortress mob; drops skulls', alias: ['wither skeletons'] },
      { a: 'Zoglin', hint: 'Zombified hoglin', alias: ['zoglins'] },
      { a: 'Zombie', hint: 'Groans and burns in the sun', alias: ['zombies'] },
      { a: 'Zombie Villager', hint: 'Cure it with a golden apple', alias: ['zombie villagers'] }
    ]},
    { name: 'Bosses', items: [
      { a: 'Ender Dragon', hint: 'Final boss of the End', alias: ['enderdragon','the ender dragon','dragon'] },
      { a: 'Wither', hint: 'Three heads; you build it yourself', alias: ['the wither'] }
    ]}
  ]
},

{
  slug: 'top5-by-position',
  created: '2026-11-17T08:00:09-06:00',
  title: 'NFL 2026 Yardage Leaders',
  sub: 'Top 5 in passing, rushing and receiving',
  blurb: 'The five biggest 2026 totals in passing, rushing and receiving yards, through Week 13. Season yards are your clue.',
  // Kickers and defenses were cut 2026-11-17 (30 answers became 20), so scores
  // restart under a new key; the slug stays so old links still work.
  // 2026-12-04: no longer fantasy points. Steven asked for the top 5 in passing,
  // rushing and receiving yards, through COMPLETE weeks only (never a Thursday
  // game of the week in progress). Updated every Tuesday morning ("through Week
  // N"); after Week 18 it locks as the final 2026 totals. One scoreKey for the
  // whole season: weekly refreshes keep the leaderboard.
  scoreKey: 'top5-by-position-2026-yds',
  category: 'Sports',
  tags: ['NFL', 'Football', 'This Season'],
  mode: 'timed',
  time: 240,
  cols: 'three',          // one column per stat
  hideSub: true,          // the NFL team would give the player away
  groups: [
    { name: 'Passing Yards', note: 'yds', items: [
      { a: 'Joe Burrow',          sub: 'CIN', hint: '3,542' },
      { a: 'Dak Prescott',        sub: 'DAL', hint: '3,533' },
      { a: 'Jordan Love',         sub: 'GB',  hint: '3,380' },
      { a: 'Kirk Cousins',        sub: 'MIN', hint: '3,350' },
      { a: 'Jared Goff',          sub: 'DET', hint: '3,287' }
    ]},
    { name: 'Rushing Yards', note: 'yds', items: [
      { a: 'Jahmyr Gibbs',        sub: 'DET', hint: '1,337', alias: ['sonic'] },
      { a: 'James Cook III',      sub: 'BUF', hint: '1,230', alias: ['james cook'] },
      { a: 'Bucky Irving',        sub: 'TB',  hint: '1,122' },
      { a: 'Bijan Robinson',      sub: 'ATL', hint: '1,120' },
      { a: 'Chuba Hubbard',       sub: 'CAR', hint: '1,080' }
    ]},
    { name: 'Receiving Yards', note: 'yds', items: [
      { a: 'Jaxon Smith-Njigba',  sub: 'SEA', hint: '1,377', alias: ['jsn','smith njigba','njigba'] },
      { a: 'CeeDee Lamb',         sub: 'DAL', hint: '1,341', alias: ['cd lamb','ceedee'] },
      { a: "Ja'Marr Chase",       sub: 'CIN', hint: '1,096', alias: ['jamarr chase','ja marr chase','jamar chase','jamarr'] },
      { a: 'Christian Watson',    sub: 'GB',  hint: '1,084' },
      { a: 'Matthew Golden',      sub: 'GB',  hint: '1,028', alias: ['matt golden'] }
    ]}
  ]
},

{
  slug: 'nfl-all-time-top20',
  created: '2026-11-17T08:15:53-06:00',
  title: 'NFL All-Time Top 20',
  sub: 'Passing, rushing and receiving yards',
  blurb: 'The twenty biggest career totals in each of the three great counting stats. Career yards are your clue.',
  category: 'Sports',
  tags: ['NFL', 'Football', 'All-Time', 'Career Leaders'],
  mode: 'timed',
  time: 900,
  modes: ['timed', 'chill'],
  cols: 'multi',
  groups: [
    { name: 'Passing Yards', note: 'career yards', items: [
      { a: 'Tom Brady', rk: '1', hint: '89,214', alias: ['tb12'] },
      { a: 'Drew Brees', rk: '2', hint: '80,358' },
      { a: 'Peyton Manning', rk: '3', hint: '71,940', alias: ['the sheriff'] },
      { a: 'Brett Favre', rk: '4', hint: '71,838', alias: ['farve', 'favre'] },
      { a: 'Aaron Rodgers', rk: '5', hint: '68,288' },
      { a: 'Matthew Stafford', rk: '6', hint: '67,139', alias: ['matt stafford'] },
      { a: 'Ben Roethlisberger', rk: '7', hint: '64,088', alias: ['big ben', 'rothlisberger', 'roethlisburger', 'roethlisberger'] },
      { a: 'Philip Rivers', rk: '8', hint: '63,984', alias: ['phillip rivers'] },
      { a: 'Matt Ryan', rk: '9', hint: '62,792', alias: ['matty ice'] },
      { a: 'Dan Marino', rk: '10', hint: '61,361' },
      { a: 'Eli Manning', rk: '11', hint: '57,023' },
      { a: 'John Elway', rk: '12', hint: '51,475' },
      { a: 'Warren Moon', rk: '13', hint: '49,325' },
      { a: 'Joe Flacco', rk: '14', hint: '48,176', alias: ['joe cool'] },
      { a: 'Kirk Cousins', rk: '15', hint: '47,247' },
      { a: 'Fran Tarkenton', rk: '16', hint: '47,003', alias: ['tarkenton'] },
      { a: 'Russell Wilson', rk: '17', hint: '46,966', alias: ['dangeruss','russ'] },
      { a: 'Carson Palmer', rk: '18', hint: '46,247' },
      { a: 'Vinny Testaverde', rk: '19', hint: '46,233', alias: ['testaverde'] },
      { a: 'Drew Bledsoe', rk: '20', hint: '44,611', alias: ['bledsoe'] }
    ]},
    { name: 'Rushing Yards', note: 'career yards', items: [
      { a: 'Emmitt Smith', rk: '1', hint: '18,355', alias: ['emmit smith'] },
      { a: 'Walter Payton', rk: '2', hint: '16,726', alias: ['sweetness'] },
      { a: 'Frank Gore', rk: '3', hint: '16,000' },
      { a: 'Barry Sanders', rk: '4', hint: '15,269' },
      { a: 'Adrian Peterson', rk: '5', hint: '14,918', alias: ['ap', 'all day'] },
      { a: 'Curtis Martin', rk: '6', hint: '14,101' },
      { a: 'Derrick Henry', rk: '7', hint: '13,707', alias: ['king henry'] },
      { a: 'LaDainian Tomlinson', rk: '8', hint: '13,684', alias: ['lt','ladanian tomlinson', 'ldt', 'tomlinson'] },
      { a: 'Jerome Bettis', rk: '9', hint: '13,662', alias: ['the bus', 'bettis'] },
      { a: 'Eric Dickerson', rk: '10', hint: '13,259', alias: ['dickerson'] },
      { a: 'Tony Dorsett', rk: '11', hint: '12,739', alias: ['dorsett'] },
      { a: 'Jim Brown', rk: '12', hint: '12,312' },
      { a: 'Marshall Faulk', rk: '13', hint: '12,279', alias: ['the marshall plan','faulk'] },
      { a: 'Edgerrin James', rk: '14', hint: '12,246', alias: ['edge','edgerin james'] },
      { a: 'Marcus Allen', rk: '15', hint: '12,243' },
      { a: 'Franco Harris', rk: '16', hint: '12,120' },
      { a: 'Thurman Thomas', rk: '17', hint: '12,074' },
      { a: 'Fred Taylor', rk: '18', hint: '11,695' },
      { a: 'Steven Jackson', rk: '19', hint: '11,438', alias: ['sjax'] },
      { a: 'John Riggins', rk: '20', hint: '11,352', alias: ['riggins'] }
    ]},
    { name: 'Receiving Yards', note: 'career yards', items: [
      { a: 'Jerry Rice', rk: '1', hint: '22,895' },
      { a: 'Larry Fitzgerald', rk: '2', hint: '17,492', alias: ['fitz', 'fitzgerald'] },
      { a: 'Terrell Owens', rk: '3', hint: '15,934', alias: ['to','terrel owens', 'owens'] },
      { a: 'Randy Moss', rk: '4', hint: '15,292', alias: ['moss'] },
      { a: 'Isaac Bruce', rk: '5', hint: '15,208' },
      { a: 'Tony Gonzalez', rk: '6', hint: '15,127', alias: ['tony g','gonzalez'] },
      { a: 'Tim Brown', rk: '7', hint: '14,934' },
      { a: 'Steve Smith Sr.', rk: '8', hint: '14,731', alias: ['steve smith'] },
      { a: 'Marvin Harrison', rk: '9', hint: '14,580' },
      { a: 'Reggie Wayne', rk: '10', hint: '14,345' },
      { a: 'Andre Johnson', rk: '11', hint: '14,185' },
      { a: 'James Lofton', rk: '12', hint: '14,004', alias: ['lofton'] },
      { a: 'Cris Carter', rk: '13', hint: '13,899', alias: ['chris carter', 'carter'] },
      { a: 'Anquan Boldin', rk: '14', hint: '13,779', alias: ['boldin', 'anquon boldin'] },
      { a: 'Henry Ellard', rk: '15', hint: '13,777', alias: ['ellard'] },
      { a: 'Julio Jones', rk: '16', hint: '13,703' },
      { a: 'Travis Kelce', rk: '17', hint: '13,484', alias: ['kelce'] },
      { a: 'Mike Evans', rk: '18', hint: '13,472' },
      { a: 'Torry Holt', rk: '19', hint: '13,382', alias: ['tory holt', 'holt'] },
      { a: 'DeAndre Hopkins', rk: '20', hint: '13,295', alias: ['nuk','dhop', 'hopkins'] }
    ]},
  ]
},

/* -----------------------------------------------------------
   The NFL Line Game. A different kind of quiz: `type: 'lines'`.
   Every game shows away @ home. The player picks the favourite and
   types the spread; within one point of the real line is right
   (exactly one point off counts).

   `line` is the HOME team's spread: negative = home favoured,
   positive = away favoured, 0 = pick'em. `aw` / `hm` are the
   abbreviations on the pick buttons. `where` marks a neutral site.

   Week 13, 2026 (Dec 3 to Dec 7; Jets, Ravens, Colts, Raiders on bye).
   BetMGM did not post its usual per-game "-jaa" pages this week, so the
   lines are BetMGM's own column in VegasInsider's per-book odds table
   (vegasinsider.com/nfl/nfl-week-13-odds-2026, "Last Updated Dec 1 2026,
   12:07 AM"), cross-checked against the BetMGM column on FantasyInfoCentral
   (updated 12/1/26 5:07 AM ET) and BetMGM's own blog pages where they exist
   (Broncos -15, Bears -3.5, Seahawks -6.5). Read the morning of Tue Dec 1.
   ----------------------------------------------------------- */
{
  slug: 'nba-top25-by-category',
  created: '2026-11-17T16:35:29-06:00',
  title: 'NBA Top 25 by Category',
  sub: 'Career leaders in eight stats',
  blurb: 'The top 25 in NBA career games, points, rebounds, assists, blocks, steals, 3-pointers and free throw percentage, through games of November 16, 2026. The stat is your clue. A name fills every list it is on.',
  // Basketball-Reference NBA-only career leaders (not NBA+ABA), pulled 2026-11-17
  // ("Last Updated: Tuesday, November 17, 7:01AM"). Active players' totals move
  // nightly; re-pull before trusting. FT% needs 1,200 made free throws.
  category: 'Sports',
  tags: ['NBA', 'Basketball', 'All-Time', 'Career Leaders'],
  mode: 'timed',
  time: 900,
  cols: 'four',
  groups: [
    { name: 'Games', items: [
      { a: 'LeBron James', hint: '1,633', alias: ['king james','bron'] },
      { a: 'Robert Parish', hint: '1,611', alias: ['the chief','chief'] },
      { a: 'Kareem Abdul-Jabbar', hint: '1,560', alias: ['abdul jabbar','jabbar','kaj','lew alcindor','alcindor'] },
      { a: 'Vince Carter', hint: '1,541', alias: ['vinsanity','half man half amazing'] },
      { a: 'Dirk Nowitzki', hint: '1,522', alias: ['nowitski'] },
      { a: 'John Stockton', hint: '1,504' },
      { a: 'Karl Malone', hint: '1,476', alias: ['the mailman','mailman'] },
      { a: 'Kevin Garnett', hint: '1,462', alias: ['kg','the big ticket','big ticket'] },
      { a: 'Kevin Willis', hint: '1,424' },
      { a: 'Jason Terry', hint: '1,410', alias: ['jet','the jet'] },
      { a: 'Tim Duncan', hint: '1,392', alias: ['the big fundamental','big fundamental','timmy d'] },
      { a: 'Jason Kidd', hint: '1,391' },
      { a: 'Reggie Miller', hint: '1,389' },
      { a: 'Clifford Robinson', hint: '1,380' },
      { a: 'Chris Paul', hint: '1,370', alias: ['cp3'] },
      { a: 'Kobe Bryant', hint: '1,346', alias: ['black mamba','mamba'] },
      { a: 'Paul Pierce', hint: '1,343', alias: ['the truth'] },
      { a: 'Gary Payton', hint: '1,335', alias: ['the glove','glove'] },
      { a: 'Moses Malone', hint: '1,329', alias: ['chairman of the boards'] },
      { a: 'Jamal Crawford', hint: '1,327', alias: ['jcrossover'] },
      { a: 'Buck Williams', hint: '1,307' },
      { a: 'Andre Miller', hint: '1,304' },
      { a: 'Elvin Hayes', hint: '1,303', alias: ['the big e','big e'] },
      { a: 'Russell Westbrook', hint: '1,301', alias: ['russ','brodie'] },
      { a: 'Ray Allen', hint: '1,300', alias: ['jesus shuttlesworth'] }
    ]},
    { name: 'Points', items: [
      { a: 'LeBron James', hint: '43,606', alias: ['king james','bron'] },
      { a: 'Kareem Abdul-Jabbar', hint: '38,387', alias: ['abdul jabbar','jabbar','kaj','lew alcindor','alcindor'] },
      { a: 'Karl Malone', hint: '36,928', alias: ['the mailman','mailman'] },
      { a: 'Kobe Bryant', hint: '33,643', alias: ['black mamba','mamba'] },
      { a: 'Kevin Durant', hint: '32,917', alias: ['kd','slim reaper'] },
      { a: 'Michael Jordan', hint: '32,292', alias: ['mj','air jordan'] },
      { a: 'Dirk Nowitzki', hint: '31,560', alias: ['nowitski'] },
      { a: 'Wilt Chamberlain', hint: '31,419', alias: ['the stilt','wilt the stilt'] },
      { a: 'James Harden', hint: '29,568', alias: ['the beard'] },
      { a: 'Shaquille O\'Neal', hint: '28,596', alias: ['shaq','shaq oneal','diesel'] },
      { a: 'Carmelo Anthony', hint: '28,289', alias: ['melo'] },
      { a: 'Moses Malone', hint: '27,409', alias: ['chairman of the boards'] },
      { a: 'Elvin Hayes', hint: '27,313', alias: ['the big e','big e'] },
      { a: 'Russell Westbrook', hint: '27,176', alias: ['russ','brodie'] },
      { a: 'Hakeem Olajuwon', hint: '26,946', alias: ['the dream','hakeem the dream','olajuwan'] },
      { a: 'DeMar DeRozan', hint: '26,812', alias: ['derozen'] },
      { a: 'Stephen Curry', hint: '26,806', alias: ['steph curry','steph','chef curry'] },
      { a: 'Oscar Robertson', hint: '26,710', alias: ['big o','the big o'] },
      { a: 'Dominique Wilkins', hint: '26,668', alias: ['nique','human highlight film'] },
      { a: 'Tim Duncan', hint: '26,496', alias: ['the big fundamental','big fundamental','timmy d'] },
      { a: 'Paul Pierce', hint: '26,397', alias: ['the truth'] },
      { a: 'John Havlicek', hint: '26,395', alias: ['hondo'] },
      { a: 'Kevin Garnett', hint: '26,071', alias: ['kg','the big ticket','big ticket'] },
      { a: 'Vince Carter', hint: '25,728', alias: ['vinsanity','half man half amazing'] },
      { a: 'Alex English', hint: '25,613' }
    ]},
    { name: 'Rebounds', items: [
      { a: 'Wilt Chamberlain', hint: '23,924', alias: ['the stilt','wilt the stilt'] },
      { a: 'Bill Russell', hint: '21,620' },
      { a: 'Kareem Abdul-Jabbar', hint: '17,440', alias: ['abdul jabbar','jabbar','kaj','lew alcindor','alcindor'] },
      { a: 'Elvin Hayes', hint: '16,279', alias: ['the big e','big e'] },
      { a: 'Moses Malone', hint: '16,212', alias: ['chairman of the boards'] },
      { a: 'Tim Duncan', hint: '15,091', alias: ['the big fundamental','big fundamental','timmy d'] },
      { a: 'Karl Malone', hint: '14,968', alias: ['the mailman','mailman'] },
      { a: 'Robert Parish', hint: '14,715', alias: ['the chief','chief'] },
      { a: 'Kevin Garnett', hint: '14,662', alias: ['kg','the big ticket','big ticket'] },
      { a: 'Dwight Howard', hint: '14,627', alias: ['d12','superman'] },
      { a: 'Nate Thurmond', hint: '14,464' },
      { a: 'Walt Bellamy', hint: '14,241' },
      { a: 'Wes Unseld', hint: '13,769' },
      { a: 'Hakeem Olajuwon', hint: '13,748', alias: ['the dream','hakeem the dream','olajuwan'] },
      { a: 'Shaquille O\'Neal', hint: '13,099', alias: ['shaq','shaq oneal','diesel'] },
      { a: 'Buck Williams', hint: '13,017' },
      { a: 'Jerry Lucas', hint: '12,942' },
      { a: 'Bob Pettit', hint: '12,849' },
      { a: 'Charles Barkley', hint: '12,546', alias: ['sir charles','chuck'] },
      { a: 'Dikembe Mutombo', hint: '12,359', alias: ['deke'] },
      { a: 'Paul Silas', hint: '12,357' },
      { a: 'Charles Oakley', hint: '12,205' },
      { a: 'LeBron James', hint: '12,174', alias: ['king james','bron'] },
      { a: 'Dennis Rodman', hint: '11,954', alias: ['the worm','worm'] },
      { a: 'Kevin Willis', hint: '11,901' }
    ]},
    { name: 'Assists', items: [
      { a: 'John Stockton', hint: '15,806' },
      { a: 'Chris Paul', hint: '12,552', alias: ['cp3'] },
      { a: 'LeBron James', hint: '12,092', alias: ['king james','bron'] },
      { a: 'Jason Kidd', hint: '12,091' },
      { a: 'Russell Westbrook', hint: '10,351', alias: ['russ','brodie'] },
      { a: 'Steve Nash', hint: '10,335' },
      { a: 'Mark Jackson', hint: '10,334' },
      { a: 'Magic Johnson', hint: '10,141', alias: ['magic','earvin johnson'] },
      { a: 'Oscar Robertson', hint: '9,887', alias: ['big o','the big o'] },
      { a: 'Isiah Thomas', hint: '9,061', alias: ['zeke'] },
      { a: 'Gary Payton', hint: '8,966', alias: ['the glove','glove'] },
      { a: 'James Harden', hint: '8,958', alias: ['the beard'] },
      { a: 'Andre Miller', hint: '8,524' },
      { a: 'Rod Strickland', hint: '7,987' },
      { a: 'Rajon Rondo', hint: '7,584' },
      { a: 'Maurice Cheeks', hint: '7,392' },
      { a: 'Lenny Wilkens', hint: '7,211' },
      { a: 'Terry Porter', hint: '7,160' },
      { a: 'Kyle Lowry', hint: '7,110', alias: ['klow'] },
      { a: 'Tim Hardaway', hint: '7,095' },
      { a: 'Tony Parker', hint: '7,036', alias: ['tp'] },
      { a: 'Bob Cousy', hint: '6,955', alias: ['the cooz','cooz'] },
      { a: 'Guy Rodgers', hint: '6,917' },
      { a: 'Deron Williams', hint: '6,819' },
      { a: 'Jrue Holiday', hint: '6,813' }
    ]},
    { name: 'Blocks', items: [
      { a: 'Hakeem Olajuwon', hint: '3,830', alias: ['the dream','hakeem the dream','olajuwan'] },
      { a: 'Dikembe Mutombo', hint: '3,289', alias: ['deke'] },
      { a: 'Kareem Abdul-Jabbar', hint: '3,189', alias: ['abdul jabbar','jabbar','kaj','lew alcindor','alcindor'] },
      { a: 'Mark Eaton', hint: '3,064' },
      { a: 'Tim Duncan', hint: '3,020', alias: ['the big fundamental','big fundamental','timmy d'] },
      { a: 'David Robinson', hint: '2,954', alias: ['the admiral','admiral'] },
      { a: 'Patrick Ewing', hint: '2,894' },
      { a: 'Shaquille O\'Neal', hint: '2,732', alias: ['shaq','shaq oneal','diesel'] },
      { a: 'Tree Rollins', hint: '2,542', alias: ['wayne rollins'] },
      { a: 'Robert Parish', hint: '2,361', alias: ['the chief','chief'] },
      { a: 'Alonzo Mourning', hint: '2,356', alias: ['zo'] },
      { a: 'Marcus Camby', hint: '2,331' },
      { a: 'Dwight Howard', hint: '2,228', alias: ['d12','superman'] },
      { a: 'Brook Lopez', hint: '2,158', alias: ['splash mountain'] },
      { a: 'Ben Wallace', hint: '2,137', alias: ['big ben'] },
      { a: 'Shawn Bradley', hint: '2,119' },
      { a: 'Manute Bol', hint: '2,086' },
      { a: 'George Johnson', hint: '2,082' },
      { a: 'Kevin Garnett', hint: '2,037', alias: ['kg','the big ticket','big ticket'] },
      { a: 'Larry Nance', hint: '2,027' },
      { a: 'Theo Ratliff', hint: '1,968' },
      { a: 'Pau Gasol', hint: '1,941' },
      { a: 'Anthony Davis', hint: '1,863', alias: ['ad','the brow','a d'] },
      { a: 'Rudy Gobert', hint: '1,856', alias: ['stifle tower'] },
      { a: 'Elton Brand', hint: '1,828' }
    ]},
    { name: 'Steals', items: [
      { a: 'John Stockton', hint: '3,265' },
      { a: 'Chris Paul', hint: '2,728', alias: ['cp3'] },
      { a: 'Jason Kidd', hint: '2,684' },
      { a: 'Michael Jordan', hint: '2,514', alias: ['mj','air jordan'] },
      { a: 'Gary Payton', hint: '2,445', alias: ['the glove','glove'] },
      { a: 'LeBron James', hint: '2,430', alias: ['king james','bron'] },
      { a: 'Maurice Cheeks', hint: '2,310' },
      { a: 'Scottie Pippen', hint: '2,307', alias: ['pip'] },
      { a: 'Clyde Drexler', hint: '2,207', alias: ['clyde the glide'] },
      { a: 'Hakeem Olajuwon', hint: '2,162', alias: ['the dream','hakeem the dream','olajuwan'] },
      { a: 'Alvin Robertson', hint: '2,112' },
      { a: 'Karl Malone', hint: '2,085', alias: ['the mailman','mailman'] },
      { a: 'Mookie Blaylock', hint: '2,075' },
      { a: 'Russell Westbrook', hint: '2,038', alias: ['russ','brodie'] },
      { a: 'Allen Iverson', hint: '1,983', alias: ['the answer','ai','a i'] },
      { a: 'Derek Harper', hint: '1,957' },
      { a: 'Kobe Bryant', hint: '1,944', alias: ['black mamba','mamba'] },
      { a: 'Isiah Thomas', hint: '1,861', alias: ['zeke'] },
      { a: 'Kevin Garnett', hint: '1,859', alias: ['kg','the big ticket','big ticket'] },
      { a: 'James Harden', hint: '1,808', alias: ['the beard'] },
      { a: 'Andre Iguodala', hint: '1,765', alias: ['iggy'] },
      { a: 'Shawn Marion', hint: '1,759', alias: ['the matrix','matrix'] },
      { a: 'Paul Pierce', hint: '1,752', alias: ['the truth'] },
      { a: 'Magic Johnson', hint: '1,724', alias: ['magic','earvin johnson'] },
      { a: 'Metta World Peace', hint: '1,721', alias: ['world peace','ron artest','artest','sandiford artest','metta sandiford artest'] }
    ]},
    { name: '3-Pointers', items: [
      { a: 'Stephen Curry', hint: '4,291', alias: ['steph curry','steph','chef curry'] },
      { a: 'James Harden', hint: '3,426', alias: ['the beard'] },
      { a: 'Ray Allen', hint: '2,973', alias: ['jesus shuttlesworth'] },
      { a: 'Klay Thompson', hint: '2,952', alias: ['klay'] },
      { a: 'Damian Lillard', hint: '2,843', alias: ['dame','dame time'] },
      { a: 'LeBron James', hint: '2,645', alias: ['king james','bron'] },
      { a: 'Reggie Miller', hint: '2,560' },
      { a: 'Paul George', hint: '2,492', alias: ['pg13','pg'] },
      { a: 'Kyle Korver', hint: '2,450' },
      { a: 'Kevin Durant', hint: '2,399', alias: ['kd','slim reaper'] },
      { a: 'Vince Carter', hint: '2,290', alias: ['vinsanity','half man half amazing'] },
      { a: 'Jason Terry', hint: '2,282', alias: ['jet','the jet'] },
      { a: 'Jamal Crawford', hint: '2,221', alias: ['jcrossover'] },
      { a: 'Buddy Hield', hint: '2,217', alias: ['buddy buckets'] },
      { a: 'Kyle Lowry', hint: '2,209', alias: ['klow'] },
      { a: 'CJ McCollum', hint: '2,205', alias: ['c j mccollum'] },
      { a: 'Paul Pierce', hint: '2,143', alias: ['the truth'] },
      { a: 'Eric Gordon', hint: '2,092' },
      { a: 'Tim Hardaway Jr.', hint: '2,077', alias: ['tim hardaway jr','thj'] },
      { a: 'Mike Conley', hint: '1,990' },
      { a: 'Jason Kidd', hint: '1,988' },
      { a: 'Dirk Nowitzki', hint: '1,982', alias: ['nowitski'] },
      { a: 'Joe Johnson', hint: '1,978' },
      { a: 'JJ Redick', hint: '1,950', alias: ['j j redick','jj reddick','reddick'] },
      { a: 'J.R. Smith', hint: '1,930', alias: ['jr smith'] }
    ]},
    { name: 'Free Throw %', items: [
      { a: 'Stephen Curry', hint: '.9132', alias: ['steph curry','steph','chef curry'] },
      { a: 'Steve Nash', hint: '.9043' },
      { a: 'Mark Price', hint: '.9039' },
      { a: 'Rick Barry', hint: '.8998' },
      { a: 'Damian Lillard', hint: '.8989', alias: ['dame','dame time'] },
      { a: 'Peja Stojaković', hint: '.8948', alias: ['stojakovic'] },
      { a: 'Chauncey Billups', hint: '.8940', alias: ['mr big shot','big shot'] },
      { a: 'Ray Allen', hint: '.8939', alias: ['jesus shuttlesworth'] },
      { a: 'JJ Redick', hint: '.8918', alias: ['j j redick','jj reddick','reddick'] },
      { a: 'Calvin Murphy', hint: '.8916' },
      { a: 'Scott Skiles', hint: '.8891' },
      { a: 'Reggie Miller', hint: '.8877' },
      { a: 'Kyrie Irving', hint: '.8875', alias: ['uncle drew'] },
      { a: 'Larry Bird', hint: '.8857', alias: ['larry legend','the hick from french lick'] },
      { a: 'Bill Sharman', hint: '.8831' },
      { a: 'Kevin Durant', hint: '.8816', alias: ['kd','slim reaper'] },
      { a: 'Dirk Nowitzki', hint: '.8788', alias: ['nowitski'] },
      { a: 'Khris Middleton', hint: '.8781' },
      { a: 'Jordan Poole', hint: '.8778' },
      { a: 'Jeff Hornacek', hint: '.8770' },
      { a: 'Kyle Korver', hint: '.8769' },
      { a: 'Danilo Gallinari', hint: '.8764' },
      { a: 'Earl Boykins', hint: '.8758' },
      { a: 'Ricky Pierce', hint: '.8755' },
      { a: 'Devin Booker', hint: '.8745', alias: ['book'] }
    ]}
  ]
},

{
  slug: 'nfl-mvps',
  created: '2026-11-17T16:38:56-06:00',
  title: 'NFL MVPs',
  sub: 'Every AP MVP since 1957',
  blurb: 'Every AP NFL MVP from 1957 through the 2025 season. The year, position and team are your clues. A name fills every year he won.',
  // Pro-Football-Reference's AP MVP list, checked 2026-11-17 against Wikipedia's
  // "AP NFL Most Valuable Player". PFR skips 1960; Wikipedia lists Norm Van Brocklin,
  // so he is in. Sources disagree on 1958-60 (Marchetti, Conerly, Joe Schmidt).
  category: 'Sports',
  tags: ['NFL', 'Football', 'All-Time', 'Awards'],
  mode: 'timed',
  time: 600,
  cols: 'multi',
  groups: [
    { name: '2020s', items: [
      { a: 'Matthew Stafford', rk: '2025', sub: 'QB', hint: 'Rams', alias: ['matt stafford'] },
      { a: 'Josh Allen', rk: '2024', sub: 'QB', hint: 'Bills' },
      { a: 'Lamar Jackson', rk: '2023', sub: 'QB', hint: 'Ravens', alias: ['lamar'] },
      { a: 'Patrick Mahomes', rk: '2022', sub: 'QB', hint: 'Chiefs', alias: ['pat mahomes'] },
      { a: 'Aaron Rodgers', rk: '2021', sub: 'QB', hint: 'Packers', alias: ['a rod','arod'] },
      { a: 'Aaron Rodgers', rk: '2020', sub: 'QB', hint: 'Packers', alias: ['a rod','arod'] }
    ]},
    { name: '2010s', items: [
      { a: 'Lamar Jackson', rk: '2019', sub: 'QB', hint: 'Ravens', alias: ['lamar'] },
      { a: 'Patrick Mahomes', rk: '2018', sub: 'QB', hint: 'Chiefs', alias: ['pat mahomes'] },
      { a: 'Tom Brady', rk: '2017', sub: 'QB', hint: 'Patriots', alias: ['tb12'] },
      { a: 'Matt Ryan', rk: '2016', sub: 'QB', hint: 'Falcons', alias: ['matty ice'] },
      { a: 'Cam Newton', rk: '2015', sub: 'QB', hint: 'Panthers', alias: ['superman'] },
      { a: 'Aaron Rodgers', rk: '2014', sub: 'QB', hint: 'Packers', alias: ['a rod','arod'] },
      { a: 'Peyton Manning', rk: '2013', sub: 'QB', hint: 'Broncos', alias: ['the sheriff'] },
      { a: 'Adrian Peterson', rk: '2012', sub: 'RB', hint: 'Vikings', alias: ['ap','all day'] },
      { a: 'Aaron Rodgers', rk: '2011', sub: 'QB', hint: 'Packers', alias: ['a rod','arod'] },
      { a: 'Tom Brady', rk: '2010', sub: 'QB', hint: 'Patriots', alias: ['tb12'] }
    ]},
    { name: '2000s', items: [
      { a: 'Peyton Manning', rk: '2009', sub: 'QB', hint: 'Colts', alias: ['the sheriff'] },
      { a: 'Peyton Manning', rk: '2008', sub: 'QB', hint: 'Colts', alias: ['the sheriff'] },
      { a: 'Tom Brady', rk: '2007', sub: 'QB', hint: 'Patriots', alias: ['tb12'] },
      { a: 'LaDainian Tomlinson', rk: '2006', sub: 'RB', hint: 'Chargers', alias: ['ladanian tomlinson','ldt'] },
      { a: 'Shaun Alexander', rk: '2005', sub: 'RB', hint: 'Seahawks', alias: ['shawn alexander'] },
      { a: 'Peyton Manning', rk: '2004', sub: 'QB', hint: 'Colts', alias: ['the sheriff'] },
      { a: 'Steve McNair', rk: '2003', sub: 'QB', hint: 'Titans', alias: ['air mcnair'] },
      { a: 'Peyton Manning', rk: '2003', sub: 'QB', hint: 'Colts', alias: ['the sheriff'] },
      { a: 'Rich Gannon', rk: '2002', sub: 'QB', hint: 'Raiders' },
      { a: 'Kurt Warner', rk: '2001', sub: 'QB', hint: 'Rams' },
      { a: 'Marshall Faulk', rk: '2000', sub: 'RB', hint: 'Rams', alias: ['the marshall plan'] }
    ]},
    { name: '1990s', items: [
      { a: 'Kurt Warner', rk: '1999', sub: 'QB', hint: 'Rams' },
      { a: 'Terrell Davis', rk: '1998', sub: 'RB', hint: 'Broncos', alias: ['td'] },
      { a: 'Barry Sanders', rk: '1997', sub: 'RB', hint: 'Lions' },
      { a: 'Brett Favre', rk: '1997', sub: 'QB', hint: 'Packers', alias: ['farve'] },
      { a: 'Brett Favre', rk: '1996', sub: 'QB', hint: 'Packers', alias: ['farve'] },
      { a: 'Brett Favre', rk: '1995', sub: 'QB', hint: 'Packers', alias: ['farve'] },
      { a: 'Steve Young', rk: '1994', sub: 'QB', hint: '49ers' },
      { a: 'Emmitt Smith', rk: '1993', sub: 'RB', hint: 'Cowboys', alias: ['emmit smith'] },
      { a: 'Steve Young', rk: '1992', sub: 'QB', hint: '49ers' },
      { a: 'Thurman Thomas', rk: '1991', sub: 'RB', hint: 'Bills' },
      { a: 'Joe Montana', rk: '1990', sub: 'QB', hint: '49ers', alias: ['joe cool'] }
    ]},
    { name: '1980s', items: [
      { a: 'Joe Montana', rk: '1989', sub: 'QB', hint: '49ers', alias: ['joe cool'] },
      { a: 'Boomer Esiason', rk: '1988', sub: 'QB', hint: 'Bengals', alias: ['esiason'] },
      { a: 'John Elway', rk: '1987', sub: 'QB', hint: 'Broncos' },
      { a: 'Lawrence Taylor', rk: '1986', sub: 'LB', hint: 'Giants' },
      { a: 'Marcus Allen', rk: '1985', sub: 'RB', hint: 'Raiders' },
      { a: 'Dan Marino', rk: '1984', sub: 'QB', hint: 'Dolphins' },
      { a: 'Joe Theismann', rk: '1983', sub: 'QB', hint: 'Washington', alias: ['theisman','joe theisman'] },
      { a: 'Mark Moseley', rk: '1982', sub: 'K', hint: 'Washington' },
      { a: 'Ken Anderson', rk: '1981', sub: 'QB', hint: 'Bengals', alias: ['kenny anderson'] },
      { a: 'Brian Sipe', rk: '1980', sub: 'QB', hint: 'Browns' }
    ]},
    { name: '1970s', items: [
      { a: 'Earl Campbell', rk: '1979', sub: 'RB', hint: 'Oilers', alias: ['the tyler rose'] },
      { a: 'Terry Bradshaw', rk: '1978', sub: 'QB', hint: 'Steelers' },
      { a: 'Walter Payton', rk: '1977', sub: 'RB', hint: 'Bears', alias: ['sweetness'] },
      { a: 'Bert Jones', rk: '1976', sub: 'QB', hint: 'Colts' },
      { a: 'Fran Tarkenton', rk: '1975', sub: 'QB', hint: 'Vikings', alias: ['scramblin fran'] },
      { a: 'Ken Stabler', rk: '1974', sub: 'QB', hint: 'Raiders', alias: ['the snake','snake'] },
      { a: 'O.J. Simpson', rk: '1973', sub: 'RB', hint: 'Bills', alias: ['oj','o j','the juice','juice'] },
      { a: 'Larry Brown', rk: '1972', sub: 'RB', hint: 'Washington' },
      { a: 'Alan Page', rk: '1971', sub: 'DT', hint: 'Vikings' },
      { a: 'John Brodie', rk: '1970', sub: 'QB', hint: '49ers' }
    ]},
    { name: '1960s', items: [
      { a: 'Roman Gabriel', rk: '1969', sub: 'QB', hint: 'Rams' },
      { a: 'Earl Morrall', rk: '1968', sub: 'QB', hint: 'Colts' },
      { a: 'Johnny Unitas', rk: '1967', sub: 'QB', hint: 'Colts', alias: ['johnny u'] },
      { a: 'Bart Starr', rk: '1966', sub: 'QB', hint: 'Packers' },
      { a: 'Jim Brown', rk: '1965', sub: 'FB', hint: 'Browns' },
      { a: 'Johnny Unitas', rk: '1964', sub: 'QB', hint: 'Colts', alias: ['johnny u'] },
      { a: 'Y.A. Tittle', rk: '1963', sub: 'QB', hint: 'Giants', alias: ['ya tittle','y a tittle'] },
      { a: 'Jim Taylor', rk: '1962', sub: 'FB', hint: 'Packers' },
      { a: 'Paul Hornung', rk: '1961', sub: 'HB', hint: 'Packers', alias: ['golden boy'] },
      { a: 'Norm Van Brocklin', rk: '1960', sub: 'QB', hint: 'Eagles', alias: ['the dutchman','dutchman'] }
    ]},
    { name: '1950s', items: [
      { a: 'Johnny Unitas', rk: '1959', sub: 'QB', hint: 'Colts', alias: ['johnny u'] },
      { a: 'Jim Brown', rk: '1958', sub: 'FB', hint: 'Browns' },
      { a: 'Jim Brown', rk: '1957', sub: 'FB', hint: 'Browns' }
    ]}
  ]
},

{
  slug: 'nba-mvps',
  created: '2026-11-17T16:38:56-06:00',
  title: 'NBA MVPs',
  sub: 'Every MVP since 1955-56',
  blurb: 'Every NBA MVP from 1955-56 through 2025-26. The season, team and points per game are your clues. A name fills every season he won.',
  // Basketball-Reference /awards/mvp.html, pulled 2026-11-17; matches Steven's list exactly.
  category: 'Sports',
  tags: ['NBA', 'Basketball', 'All-Time', 'Awards'],
  mode: 'timed',
  time: 600,
  cols: 'multi',
  groups: [
    { name: '2020s', items: [
      { a: 'Shai Gilgeous-Alexander', rk: '2025-26', sub: 'OKC', hint: '31.1 ppg', alias: ['sga','gilgeous alexander'] },
      { a: 'Shai Gilgeous-Alexander', rk: '2024-25', sub: 'OKC', hint: '32.7 ppg', alias: ['sga','gilgeous alexander'] },
      { a: 'Nikola Jokić', rk: '2023-24', sub: 'DEN', hint: '26.4 ppg', alias: ['joker','the joker','jokic'] },
      { a: 'Joel Embiid', rk: '2022-23', sub: 'PHI', hint: '33.1 ppg', alias: ['the process'] },
      { a: 'Nikola Jokić', rk: '2021-22', sub: 'DEN', hint: '27.1 ppg', alias: ['joker','the joker','jokic'] },
      { a: 'Nikola Jokić', rk: '2020-21', sub: 'DEN', hint: '26.4 ppg', alias: ['joker','the joker','jokic'] }
    ]},
    { name: '2010s', items: [
      { a: 'Giannis Antetokounmpo', rk: '2019-20', sub: 'MIL', hint: '29.5 ppg', alias: ['greek freak','the greek freak'] },
      { a: 'Giannis Antetokounmpo', rk: '2018-19', sub: 'MIL', hint: '27.7 ppg', alias: ['greek freak','the greek freak'] },
      { a: 'James Harden', rk: '2017-18', sub: 'HOU', hint: '30.4 ppg', alias: ['the beard'] },
      { a: 'Russell Westbrook', rk: '2016-17', sub: 'OKC', hint: '31.6 ppg', alias: ['russ','brodie'] },
      { a: 'Stephen Curry', rk: '2015-16', sub: 'GSW', hint: '30.1 ppg', alias: ['steph','steph curry','chef curry'] },
      { a: 'Stephen Curry', rk: '2014-15', sub: 'GSW', hint: '23.8 ppg', alias: ['steph','steph curry','chef curry'] },
      { a: 'Kevin Durant', rk: '2013-14', sub: 'OKC', hint: '32.0 ppg', alias: ['kd','slim reaper'] },
      { a: 'LeBron James', rk: '2012-13', sub: 'MIA', hint: '26.8 ppg', alias: ['king james','bron'] },
      { a: 'LeBron James', rk: '2011-12', sub: 'MIA', hint: '27.1 ppg', alias: ['king james','bron'] },
      { a: 'Derrick Rose', rk: '2010-11', sub: 'CHI', hint: '25.0 ppg', alias: ['d rose','drose'] }
    ]},
    { name: '2000s', items: [
      { a: 'LeBron James', rk: '2009-10', sub: 'CLE', hint: '29.7 ppg', alias: ['king james','bron'] },
      { a: 'LeBron James', rk: '2008-09', sub: 'CLE', hint: '28.4 ppg', alias: ['king james','bron'] },
      { a: 'Kobe Bryant', rk: '2007-08', sub: 'LAL', hint: '28.3 ppg', alias: ['black mamba','mamba'] },
      { a: 'Dirk Nowitzki', rk: '2006-07', sub: 'DAL', hint: '24.6 ppg', alias: ['nowitski'] },
      { a: 'Steve Nash', rk: '2005-06', sub: 'PHO', hint: '18.8 ppg' },
      { a: 'Steve Nash', rk: '2004-05', sub: 'PHO', hint: '15.5 ppg' },
      { a: 'Kevin Garnett', rk: '2003-04', sub: 'MIN', hint: '24.2 ppg', alias: ['kg','the big ticket'] },
      { a: 'Tim Duncan', rk: '2002-03', sub: 'SAS', hint: '23.3 ppg', alias: ['the big fundamental','timmy d'] },
      { a: 'Tim Duncan', rk: '2001-02', sub: 'SAS', hint: '25.5 ppg', alias: ['the big fundamental','timmy d'] },
      { a: 'Allen Iverson', rk: '2000-01', sub: 'PHI', hint: '31.1 ppg', alias: ['ai','the answer'] }
    ]},
    { name: '1990s', items: [
      { a: 'Shaquille O\'Neal', rk: '1999-00', sub: 'LAL', hint: '29.7 ppg', alias: ['shaq','diesel'] },
      { a: 'Karl Malone', rk: '1998-99', sub: 'UTA', hint: '23.8 ppg', alias: ['the mailman','mailman'] },
      { a: 'Michael Jordan', rk: '1997-98', sub: 'CHI', hint: '28.7 ppg', alias: ['mj','air jordan'] },
      { a: 'Karl Malone', rk: '1996-97', sub: 'UTA', hint: '27.4 ppg', alias: ['the mailman','mailman'] },
      { a: 'Michael Jordan', rk: '1995-96', sub: 'CHI', hint: '30.4 ppg', alias: ['mj','air jordan'] },
      { a: 'David Robinson', rk: '1994-95', sub: 'SAS', hint: '27.6 ppg', alias: ['the admiral','admiral'] },
      { a: 'Hakeem Olajuwon', rk: '1993-94', sub: 'HOU', hint: '27.3 ppg', alias: ['the dream','olajuwan'] },
      { a: 'Charles Barkley', rk: '1992-93', sub: 'PHO', hint: '25.6 ppg', alias: ['sir charles','chuck'] },
      { a: 'Michael Jordan', rk: '1991-92', sub: 'CHI', hint: '30.1 ppg', alias: ['mj','air jordan'] },
      { a: 'Michael Jordan', rk: '1990-91', sub: 'CHI', hint: '31.5 ppg', alias: ['mj','air jordan'] }
    ]},
    { name: '1980s', items: [
      { a: 'Magic Johnson', rk: '1989-90', sub: 'LAL', hint: '22.3 ppg', alias: ['magic','earvin johnson'] },
      { a: 'Magic Johnson', rk: '1988-89', sub: 'LAL', hint: '22.5 ppg', alias: ['magic','earvin johnson'] },
      { a: 'Michael Jordan', rk: '1987-88', sub: 'CHI', hint: '35.0 ppg', alias: ['mj','air jordan'] },
      { a: 'Magic Johnson', rk: '1986-87', sub: 'LAL', hint: '23.9 ppg', alias: ['magic','earvin johnson'] },
      { a: 'Larry Bird', rk: '1985-86', sub: 'BOS', hint: '25.8 ppg', alias: ['larry legend'] },
      { a: 'Larry Bird', rk: '1984-85', sub: 'BOS', hint: '28.7 ppg', alias: ['larry legend'] },
      { a: 'Larry Bird', rk: '1983-84', sub: 'BOS', hint: '24.2 ppg', alias: ['larry legend'] },
      { a: 'Moses Malone', rk: '1982-83', sub: 'PHI', hint: '24.5 ppg', alias: ['chairman of the boards'] },
      { a: 'Moses Malone', rk: '1981-82', sub: 'HOU', hint: '31.1 ppg', alias: ['chairman of the boards'] },
      { a: 'Julius Erving', rk: '1980-81', sub: 'PHI', hint: '24.6 ppg', alias: ['dr j','doctor j','dr. j'] }
    ]},
    { name: '1970s', items: [
      { a: 'Kareem Abdul-Jabbar', rk: '1979-80', sub: 'LAL', hint: '24.8 ppg', alias: ['abdul jabbar','jabbar','kaj','lew alcindor','alcindor'] },
      { a: 'Moses Malone', rk: '1978-79', sub: 'HOU', hint: '24.8 ppg', alias: ['chairman of the boards'] },
      { a: 'Bill Walton', rk: '1977-78', sub: 'POR', hint: '18.9 ppg' },
      { a: 'Kareem Abdul-Jabbar', rk: '1976-77', sub: 'LAL', hint: '26.2 ppg', alias: ['abdul jabbar','jabbar','kaj','lew alcindor','alcindor'] },
      { a: 'Kareem Abdul-Jabbar', rk: '1975-76', sub: 'LAL', hint: '27.7 ppg', alias: ['abdul jabbar','jabbar','kaj','lew alcindor','alcindor'] },
      { a: 'Bob McAdoo', rk: '1974-75', sub: 'BUF', hint: '34.5 ppg', alias: ['mcadoo'] },
      { a: 'Kareem Abdul-Jabbar', rk: '1973-74', sub: 'MIL', hint: '27.0 ppg', alias: ['abdul jabbar','jabbar','kaj','lew alcindor','alcindor'] },
      { a: 'Dave Cowens', rk: '1972-73', sub: 'BOS', hint: '20.5 ppg', alias: ['big red'] },
      { a: 'Kareem Abdul-Jabbar', rk: '1971-72', sub: 'MIL', hint: '34.8 ppg', alias: ['abdul jabbar','jabbar','kaj','lew alcindor','alcindor'] },
      { a: 'Kareem Abdul-Jabbar', rk: '1970-71', sub: 'MIL', hint: '31.7 ppg', alias: ['abdul jabbar','jabbar','kaj','lew alcindor','alcindor'] }
    ]},
    { name: '1960s', items: [
      { a: 'Willis Reed', rk: '1969-70', sub: 'NYK', hint: '21.7 ppg', alias: ['the captain'] },
      { a: 'Wes Unseld', rk: '1968-69', sub: 'BAL', hint: '13.8 ppg' },
      { a: 'Wilt Chamberlain', rk: '1967-68', sub: 'PHI', hint: '24.3 ppg', alias: ['the stilt','wilt the stilt'] },
      { a: 'Wilt Chamberlain', rk: '1966-67', sub: 'PHI', hint: '24.1 ppg', alias: ['the stilt','wilt the stilt'] },
      { a: 'Wilt Chamberlain', rk: '1965-66', sub: 'PHI', hint: '33.5 ppg', alias: ['the stilt','wilt the stilt'] },
      { a: 'Bill Russell', rk: '1964-65', sub: 'BOS', hint: '14.1 ppg' },
      { a: 'Oscar Robertson', rk: '1963-64', sub: 'CIN', hint: '31.4 ppg', alias: ['big o','the big o'] },
      { a: 'Bill Russell', rk: '1962-63', sub: 'BOS', hint: '16.8 ppg' },
      { a: 'Bill Russell', rk: '1961-62', sub: 'BOS', hint: '18.9 ppg' },
      { a: 'Bill Russell', rk: '1960-61', sub: 'BOS', hint: '16.9 ppg' }
    ]},
    { name: '1950s', items: [
      { a: 'Wilt Chamberlain', rk: '1959-60', sub: 'PHW', hint: '37.6 ppg', alias: ['the stilt','wilt the stilt'] },
      { a: 'Bob Pettit', rk: '1958-59', sub: 'STL', hint: '29.2 ppg' },
      { a: 'Bill Russell', rk: '1957-58', sub: 'BOS', hint: '16.6 ppg' },
      { a: 'Bob Cousy', rk: '1956-57', sub: 'BOS', hint: '20.6 ppg', alias: ['the cooz','cooz'] },
      { a: 'Bob Pettit', rk: '1955-56', sub: 'STL', hint: '25.7 ppg' }
    ]}
  ]
},

{
  slug: 'nba-50-point-games',
  created: '2026-11-21T14:27:18-06:00',
  title: 'NBA 50-Point Games',
  sub: 'Most 50-point games, all time',
  blurb: 'The players with the most 50-point games in NBA regular-season history, through November 20, 2026. How many each one has is your clue.',
  category: 'Sports',
  tags: ['NBA', 'Basketball', 'Career Leaders'],
  mode: 'timed',
  time: 300,
  cols: 'two',
  groups: [
    { name: 'The top 10', note: 'with ties', items: [
      { a: 'Wilt Chamberlain', rk: '1', hint: '118', alias: ['wilt','the stilt','wilt the stilt','big dipper'] },
      { a: 'Michael Jordan', rk: '2', hint: '31', alias: ['mj','air jordan','his airness'] },
      { a: 'James Harden', rk: '3', hint: '26', alias: ['the beard'] },
      { a: 'Kobe Bryant', rk: '4', hint: '25', alias: ['black mamba','mamba'] },
      { a: 'Elgin Baylor', rk: '5', hint: '17' },
      { a: 'Damian Lillard', rk: 'T6', hint: '15', alias: ['dame','dame time','dame lillard'] },
      { a: 'Stephen Curry', rk: 'T6', hint: '15', alias: ['steph','steph curry','chef curry'] },
      { a: 'LeBron James', rk: 'T8', hint: '14', alias: ['bron','king james','lebron'] },
      { a: 'Rick Barry', rk: 'T8', hint: '14' },
      { a: 'Luka Dončić', rk: 'T10', hint: '11', alias: ['luka doncic','doncic'] },
      { a: 'Allen Iverson', rk: 'T10', hint: '11', alias: ['ai','the answer','a.i.'] }
    ]},
    { name: 'Six or more', items: [
      { a: 'Kareem Abdul-Jabbar', rk: '12', hint: '10', alias: ['kareem','abdul jabbar','kaj','lew alcindor','alcindor'] },
      { a: 'Giannis Antetokounmpo', rk: 'T13', hint: '9', alias: ['greek freak','the greek freak'] },
      { a: 'Kevin Durant', rk: 'T13', hint: '9', alias: ['kd','durantula','slim reaper'] },
      { a: 'Joel Embiid', rk: 'T15', hint: '8', alias: ['jojo'] },
      { a: 'Devin Booker', rk: 'T15', hint: '8', alias: ['book','d book'] },
      { a: 'Bernard King', rk: 'T15', hint: '8' },
      { a: 'Dominique Wilkins', rk: '18', hint: '7', alias: ['nique','human highlight film'] },
      { a: 'Kyrie Irving', rk: 'T19', hint: '6', alias: ['uncle drew'] },
      { a: 'Adrian Dantley', rk: 'T19', hint: '6' },
      { a: 'Pete Maravich', rk: 'T19', hint: '6', alias: ['pistol pete','pistol'] },
      { a: 'Bob Pettit', rk: 'T19', hint: '6' }
    ]}
  ]
},
{
  // Basketball-Reference NBA career points leaders (NBA only, regular season; ABA points not counted), read 2026-11-28. LeBron, Durant, Harden and Westbrook are still adding to theirs.
  // Last names count; "Malone" fills both Karl and Moses by design.
  slug: 'nba-top15-scorers',
  created: '2026-11-28T21:23:41-06:00',
  title: 'NBA\'s Top 15 Scorers',
  sub: 'Most career points, all time',
  blurb: 'The 15 players with the most points in NBA regular-season history (ABA not included), as of November 28, 2026. Their point totals are your clue. Last names count.',
  category: 'Sports',
  tags: ['NBA', 'Basketball', 'Career Leaders'],
  icon: '🏀',
  nope: {
    curry: 'Close! He\'s #17 and climbing.',
    stephcurry: 'Close! He\'s #17 and climbing.',
    derozan: 'Just outside, at #16.',
    oscarrobertson: 'Just outside, at #18.',
    duncan: 'Not quite top 15 (#20).',
    timduncan: 'Not quite top 15 (#20).',
    jerrywest: 'Not in the top 15.',
    bird: 'Not in the top 15.',
    larrybird: 'Not in the top 15.',
    magic: 'Not in the top 15.',
    iverson: 'Not in the top 15.',
    barkley: 'Not in the top 15.',
    giannis: 'Not in the top 15 yet.'
  },
  mode: 'timed',
  time: 240,
  cols: 'single',
  groups: [
    { name: 'Top 15', note: 'career points', items: [
      { a: 'LeBron James', rk: '1', hint: '43,718', alias: ['lebron', 'king james', 'bron'] },
      { a: 'Kareem Abdul-Jabbar', rk: '2', hint: '38,387', alias: ['kareem', 'abdul-jabbar', 'abdul jabbar', 'jabbar', 'lew alcindor'] },
      { a: 'Karl Malone', rk: '3', hint: '36,928', alias: ['the mailman'] },
      { a: 'Kobe Bryant', rk: '4', hint: '33,643', alias: ['kobe', 'black mamba'] },
      { a: 'Kevin Durant', rk: '5', hint: '33,006', alias: ['kd'] },
      { a: 'Michael Jordan', rk: '6', hint: '32,292', alias: ['mj'] },
      { a: 'Dirk Nowitzki', rk: '7', hint: '31,560', alias: ['dirk'] },
      { a: 'Wilt Chamberlain', rk: '8', hint: '31,419', alias: ['wilt', 'wilt the stilt'] },
      { a: 'James Harden', rk: '9', hint: '29,682', alias: ['the beard'] },
      { a: 'Shaquille O\'Neal', rk: '10', hint: '28,596', alias: ['shaq', 'oneal', 'o\'neal'] },
      { a: 'Carmelo Anthony', rk: '11', hint: '28,289', alias: ['melo'] },
      { a: 'Moses Malone', rk: '12', hint: '27,409', alias: ['moses'] },
      { a: 'Elvin Hayes', rk: '13', hint: '27,313', alias: ['big e'] },
      { a: 'Russell Westbrook', rk: '14', hint: '27,176', alias: ['russ', 'westbrook'] },
      { a: 'Hakeem Olajuwon', rk: '15', hint: '26,946', alias: ['hakeem', 'akeem', 'akeem olajuwon', 'the dream'] }
    ]}
  ]
},

{
  slug: 'mlb-career-hr',
  created: '2026-11-17T16:44:18-06:00',
  title: 'MLB All-Time Home Runs',
  sub: 'The top 50 career home run hitters',
  blurb: 'The 50 greatest home run hitters in MLB history, through the 2026 season. Career home runs are your clue.',
  // Baseball-Reference /leaders/HR_career.shtml, "Last Updated: Monday, November 16" (2026 season final).
  // Ties share a rank (three at 521, two at 512, 511, 493, 475, 462, 449, 434); #49-50 tie closes it at 50.
  category: 'Sports',
  tags: ['MLB', 'Baseball', 'All-Time', 'Career Leaders'],
  mode: 'timed',
  time: 480,
  cols: 'multi',
  groups: [
    { name: '1–10', items: [
      { a: 'Barry Bonds', rk: '1', hint: '762' },
      { a: 'Hank Aaron', rk: '2', hint: '755', alias: ['henry aaron','hammerin hank','hammer','the hammer'] },
      { a: 'Babe Ruth', rk: '3', hint: '714', alias: ['the bambino','bambino','sultan of swat','george herman ruth'] },
      { a: 'Albert Pujols', rk: '4', hint: '703', alias: ['the machine','el hombre'] },
      { a: 'Alex Rodriguez', rk: '5', hint: '696', alias: ['a rod','arod'] },
      { a: 'Willie Mays', rk: '6', hint: '660', alias: ['say hey kid','the say hey kid'] },
      { a: 'Ken Griffey Jr.', rk: '7', hint: '630', alias: ['junior','griffey jr','ken griffey'] },
      { a: 'Jim Thome', rk: '8', hint: '612', alias: ['thom'] },
      { a: 'Sammy Sosa', rk: '9', hint: '609', alias: ['slammin sammy'] },
      { a: 'Frank Robinson', rk: '10', hint: '586' }
    ]},
    { name: '11–20', items: [
      { a: 'Mark McGwire', rk: '11', hint: '583', alias: ['big mac'] },
      { a: 'Harmon Killebrew', rk: '12', hint: '573', alias: ['killer'] },
      { a: 'Rafael Palmeiro', rk: '13', hint: '569', alias: ['raffy'] },
      { a: 'Reggie Jackson', rk: '14', hint: '563', alias: ['mr october'] },
      { a: 'Manny Ramirez', rk: '15', hint: '555', alias: ['manny'] },
      { a: 'Mike Schmidt', rk: '16', hint: '548' },
      { a: 'David Ortiz', rk: '17', hint: '541', alias: ['big papi','papi'] },
      { a: 'Mickey Mantle', rk: '18', hint: '536', alias: ['the mick','mick'] },
      { a: 'Jimmie Foxx', rk: '19', hint: '534', alias: ['double x','jimmy foxx'] },
      { a: 'Willie McCovey', rk: '20', hint: '521', alias: ['stretch'] }
    ]},
    { name: '21–30', items: [
      { a: 'Frank Thomas', rk: '20', hint: '521', alias: ['the big hurt','big hurt'] },
      { a: 'Ted Williams', rk: '20', hint: '521', alias: ['teddy ballgame','the splendid splinter'] },
      { a: 'Ernie Banks', rk: '23', hint: '512', alias: ['mr cub'] },
      { a: 'Eddie Mathews', rk: '23', hint: '512' },
      { a: 'Miguel Cabrera', rk: '25', hint: '511', alias: ['miggy'] },
      { a: 'Mel Ott', rk: '25', hint: '511', alias: ['master melvin'] },
      { a: 'Gary Sheffield', rk: '27', hint: '509', alias: ['sheff'] },
      { a: 'Eddie Murray', rk: '28', hint: '504', alias: ['steady eddie'] },
      { a: 'Lou Gehrig', rk: '29', hint: '493', alias: ['the iron horse','iron horse'] },
      { a: 'Fred McGriff', rk: '29', hint: '493', alias: ['crime dog','the crime dog'] }
    ]},
    { name: '31–40', items: [
      { a: 'Adrian Beltré', rk: '31', hint: '477' },
      { a: 'Stan Musial', rk: '32', hint: '475', alias: ['stan the man'] },
      { a: 'Willie Stargell', rk: '32', hint: '475', alias: ['pops'] },
      { a: 'Carlos Delgado', rk: '34', hint: '473' },
      { a: 'Chipper Jones', rk: '35', hint: '468', alias: ['larry jones'] },
      { a: 'Dave Winfield', rk: '36', hint: '465' },
      { a: 'Nelson Cruz', rk: '37', hint: '464', alias: ['boomstick'] },
      { a: 'José Canseco', rk: '38', hint: '462', alias: ['jose canseco'] },
      { a: 'Adam Dunn', rk: '38', hint: '462', alias: ['big donkey'] },
      { a: 'Giancarlo Stanton', rk: '40', hint: '456', alias: ['mike stanton'] }
    ]},
    { name: '41–50', items: [
      { a: 'Carl Yastrzemski', rk: '41', hint: '452', alias: ['yaz'] },
      { a: 'Jeff Bagwell', rk: '42', hint: '449' },
      { a: 'Vladimir Guerrero', rk: '42', hint: '449', alias: ['vlad','vlad guerrero','vladimir guerrero sr'] },
      { a: 'Dave Kingman', rk: '44', hint: '442', alias: ['kong'] },
      { a: 'Jason Giambi', rk: '45', hint: '440', alias: ['the giambino','giambino'] },
      { a: 'Paul Konerko', rk: '46', hint: '439', alias: ['paulie'] },
      { a: 'Andre Dawson', rk: '47', hint: '438', alias: ['the hawk','hawk'] },
      { a: 'Carlos Beltrán', rk: '48', hint: '435' },
      { a: 'Juan González', rk: '49', hint: '434', alias: ['igor','juan gone','juan gonzalez'] },
      { a: 'Andruw Jones', rk: '49', hint: '434' }
    ]}
  ]
},

{
  slug: 'sp500-since-1957',
  created: '2026-11-17T17:03:54-06:00',
  title: 'Still in the S&P 500 Since 1957',
  sub: 'The original members that never left',
  blurb: 'When the S&P 500 launched on March 4, 1957, these 52 companies (or the companies they grew out of) were in it, and they still are. The sector and headquarters are your clues.',
  // Wikipedia "List of S&P 500 companies" (S&P data), 'Date added' 1957-03-04, pulled 2026-11-17.
  // Several are there through a predecessor: Altria (Philip Morris), RTX (United Aircraft), S&P Global
  // (McGraw-Hill), Exelon (Commonwealth Edison), Honeywell (Allied). Next-oldest member: Sherwin-Williams, 1964.
  // Company names need full names: 'general' or 'energy' alone must not count. Aliases carry the everyday names.
  category: 'Business',
  tags: ['S&P 500', 'Companies', 'All-Time'],
  match: 'full',
  mode: 'timed',
  time: 600,
  cols: 'multi',
  groups: [
    { name: 'Industrials', items: [
      { a: 'Boeing', hint: 'Arlington, VA', alias: ['the boeing company'] },
      { a: 'Norfolk Southern', hint: 'Atlanta, GA', alias: ['norfolk'] },
      { a: 'Lockheed Martin', hint: 'Bethesda, MD', alias: ['lockheed','martin marietta'] },
      { a: 'Honeywell', hint: 'Charlotte, NC', alias: ['honeywell international','allied signal','alliedsignal'] },
      { a: 'Eaton', hint: 'Dublin, Ireland', alias: ['eaton corporation'] },
      { a: 'GE Aerospace', hint: 'Evendale, OH', alias: ['ge','general electric'] },
      { a: 'Caterpillar', hint: 'Irving, TX', alias: ['cat'] },
      { a: 'CSX', hint: 'Jacksonville, FL', alias: ['csx corporation','csx transportation'] },
      { a: 'John Deere', hint: 'Moline, IL', alias: ['deere','deere and company','deere & company'] },
      { a: 'Union Pacific', hint: 'Omaha, NE', alias: ['union pacific railroad'] },
      { a: 'General Dynamics', hint: 'Reston, VA', alias: ['gd'] },
      { a: '3M', hint: 'Saint Paul, MN', alias: ['mmm','three m','minnesota mining'] },
      { a: 'RTX', hint: 'Waltham, MA', alias: ['raytheon','rtx corporation','raytheon technologies','united technologies','united aircraft'] },
      { a: 'Northrop Grumman', hint: 'West Falls Church, VA', alias: ['northrop'] }
    ]},
    { name: 'Consumer Staples', items: [
      { a: 'Coca-Cola', hint: 'Atlanta, GA', alias: ['coke','coca cola','the coca cola company','coca cola company'] },
      { a: 'Archer Daniels Midland', hint: 'Chicago, IL', alias: ['adm','archer daniels'] },
      { a: 'Kroger', hint: 'Cincinnati, OH', alias: ['the kroger company'] },
      { a: 'Procter & Gamble', hint: 'Cincinnati, OH', alias: ['p&g','p and g','pg','procter and gamble','proctor and gamble','proctor & gamble','proctor gamble'] },
      { a: 'General Mills', hint: 'Golden Valley, MN' },
      { a: 'Hershey', hint: 'Pennsylvania', alias: ['hersheys','the hershey company','hershey company','hershey foods'] },
      { a: 'Kimberly-Clark', hint: 'Irving, TX', alias: ['kimberly clark'] },
      { a: 'Colgate-Palmolive', hint: 'New York, NY', alias: ['colgate','colgate palmolive'] },
      { a: 'PepsiCo', hint: 'Purchase, NY', alias: ['pepsi','pepsi co'] },
      { a: 'Altria', hint: 'Richmond, VA', alias: ['philip morris','altria group'] }
    ]},
    { name: 'Utilities', items: [
      { a: 'Southern Company', hint: 'Atlanta, GA', alias: ['the southern company','georgia power'] },
      { a: 'Exelon', hint: 'Chicago, IL', alias: ['commonwealth edison','comed'] },
      { a: 'American Electric Power', hint: 'Columbus, OH', alias: ['aep'] },
      { a: 'DTE Energy', hint: 'Detroit, MI', alias: ['dte','detroit edison'] },
      { a: 'CMS Energy', hint: 'Jackson, MI', alias: ['cms','consumers energy','consumers power'] },
      { a: 'Xcel Energy', hint: 'Minneapolis, MN', alias: ['xcel','excel energy','northern states power'] },
      { a: 'Entergy', hint: 'New Orleans, LA', alias: ['entergy corporation'] },
      { a: 'Consolidated Edison', hint: 'New York, NY', alias: ['con ed','coned','con edison'] },
      { a: 'Public Service Enterprise Group', hint: 'Newark, NJ', alias: ['pseg','pse&g','public service'] },
      { a: 'Edison International', hint: 'Rosemead, CA', alias: ['southern california edison','socal edison','sce'] }
    ]},
    { name: 'Energy', items: [
      { a: 'Chevron', hint: 'Houston, TX', alias: ['chevron corporation','chevron texaco'] },
      { a: 'ConocoPhillips', hint: 'Houston, TX', alias: ['conoco','conoco phillips','phillips petroleum'] },
      { a: 'Halliburton', hint: 'Houston, TX' },
      { a: 'Occidental Petroleum', hint: 'Houston, TX', alias: ['occidental','oxy'] },
      { a: 'Schlumberger', hint: 'Houston, TX', alias: ['slb'] },
      { a: 'ExxonMobil', hint: 'Irving, TX', alias: ['exxon','exxon mobil','mobil','standard oil of new jersey'] }
    ]},
    { name: 'Health Care', items: [
      { a: 'Merck', hint: 'Kenilworth, NJ', alias: ['merck and co','merck & co'] },
      { a: 'Bristol Myers Squibb', hint: 'New York, NY', alias: ['bms','bristol myers','bristol-myers squibb'] },
      { a: 'Pfizer', hint: 'New York, NY' },
      { a: 'Abbott Laboratories', hint: 'North Chicago, IL', alias: ['abbott','abbott labs'] },
      { a: 'CVS Health', hint: 'Woonsocket, RI', alias: ['cvs','cvs pharmacy'] }
    ]},
    { name: 'Everything Else', items: [
      { a: 'IBM', hint: 'Armonk, NY', sub: 'Tech', alias: ['international business machines','big blue'] },
      { a: 'Motorola Solutions', hint: 'Chicago, IL', sub: 'Tech', alias: ['motorola'] },
      { a: 'Ford', hint: 'Dearborn, MI', sub: 'Autos', alias: ['ford motor','ford motor company'] },
      { a: 'The Hartford', hint: 'Connecticut', sub: 'Finance', alias: ['hartford','hartford financial'] },
      { a: 'International Paper', hint: 'Memphis, TN', sub: 'Materials', alias: ['ip'] },
      { a: 'S&P Global', hint: 'New York, NY', sub: 'Finance', alias: ['s&p','sp global','s and p global','standard and poors','standard & poors','mcgraw hill'] },
      { a: 'PPG Industries', hint: 'Pittsburgh, PA', sub: 'Materials', alias: ['ppg','pittsburgh plate glass'] }
    ]}
  ]
},

{
  slug: 'nfl-top3-wr-2010',
  created: '2026-11-17T20:09:46-06:00',
  title: 'NFL Top 3 WRs: 2010',
  sub: "Every team's top three receivers",
  blurb: 'Can you name the top 3 wide receivers for each 2010 NFL team? Their jersey numbers are your clue.',
  // Steven's list (2026-11-17), from a Sporcle-style sheet; team names as they were in 2010
  // (Redskins, Rams in St. Louis, Chargers in San Diego). Two Steve Smiths and two Mike Williamses:
  // one name fills both. Common surnames (Johnson x4, Williams x4) sweep several rows by design.
  category: 'Sports',
  tags: ['NFL', 'Football', 'Throwback'],
  mode: 'timed',
  time: 720,
  cols: 'four',
  groups: [
    { name: 'Bills', items: [
      { a: 'Lee Evans', rk: '1', hint: '#83' },
      { a: 'Steve Johnson', rk: '2', hint: '#13', alias: ['stevie johnson'] },
      { a: 'David Nelson', rk: '3', hint: '#86' }
    ]},
    { name: 'Dolphins', items: [
      { a: 'Brandon Marshall', rk: '1', hint: '#19' },
      { a: 'Davone Bess', rk: '2', hint: '#15' },
      { a: 'Brian Hartline', rk: '3', hint: '#82' }
    ]},
    { name: 'Patriots', items: [
      { a: 'Wes Welker', rk: '1', hint: '#83' },
      { a: 'Deion Branch', rk: '2', hint: '#84' },
      { a: 'Brandon Tate', rk: '3', hint: '#19' }
    ]},
    { name: 'Jets', items: [
      { a: 'Braylon Edwards', rk: '1', hint: '#17' },
      { a: 'Santonio Holmes', rk: '2', hint: '#10' },
      { a: 'Jerricho Cotchery', rk: '3', hint: '#89', alias: ['jericho cotchery'] }
    ]},
    { name: 'Ravens', items: [
      { a: 'Anquan Boldin', rk: '1', hint: '#81' },
      { a: 'T.J. Houshmandzadeh', rk: '2', hint: '#84', alias: ['tj houshmandzadeh','housh','houshmandzadeh'] },
      { a: 'Derrick Mason', rk: '3', hint: '#85' }
    ]},
    { name: 'Bengals', items: [
      { a: 'Terrell Owens', rk: '1', hint: '#81', alias: ['to','t.o.'] },
      { a: 'Chad Ochocinco', rk: '2', hint: '#85', alias: ['ochocinco','ocho','chad johnson','ocho cinco','chad ocho cinco'] },
      { a: 'Jordan Shipley', rk: '3', hint: '#11' }
    ]},
    { name: 'Browns', items: [
      { a: 'Mohamed Massaquoi', rk: '1', hint: '#11' },
      { a: 'Joshua Cribbs', rk: '2', hint: '#16', alias: ['josh cribbs'] },
      { a: 'Chansi Stuckey', rk: '3', hint: '#83' }
    ]},
    { name: 'Steelers', items: [
      { a: 'Hines Ward', rk: '1', hint: '#86' },
      { a: 'Mike Wallace', rk: '2', hint: '#17' },
      { a: 'Antwaan Randle El', rk: '3', hint: '#82', alias: ['randle el','antwaan randle-el'] }
    ]},
    { name: 'Texans', items: [
      { a: 'Andre Johnson', rk: '1', hint: '#80', alias: ['dre'] },
      { a: 'Kevin Walter', rk: '2', hint: '#83' },
      { a: 'Jacoby Jones', rk: '3', hint: '#12' }
    ]},
    { name: 'Colts', items: [
      { a: 'Reggie Wayne', rk: '1', hint: '#87' },
      { a: 'Austin Collie', rk: '2', hint: '#17' },
      { a: 'Pierre Garçon', rk: '3', hint: '#85', alias: ['pierre garcon','garcon'] }
    ]},
    { name: 'Jaguars', items: [
      { a: 'Mike Sims-Walker', rk: '1', hint: '#11', alias: ['sims walker','simswalker'] },
      { a: 'Mike Thomas', rk: '2', hint: '#80' },
      { a: 'Tiquan Underwood', rk: '3', hint: '#19' }
    ]},
    { name: 'Titans', items: [
      { a: 'Randy Moss', rk: '1', hint: '#84' },
      { a: 'Kenny Britt', rk: '2', hint: '#18' },
      { a: 'Nate Washington', rk: '3', hint: '#85' }
    ]},
    { name: 'Broncos', items: [
      { a: 'Brandon Lloyd', rk: '1', hint: '#84' },
      { a: 'Eddie Royal', rk: '2', hint: '#19' },
      { a: 'Jabar Gaffney', rk: '3', hint: '#10' }
    ]},
    { name: 'Chiefs', items: [
      { a: 'Dwayne Bowe', rk: '1', hint: '#82' },
      { a: 'Verran Tucker', rk: '2', hint: '#15' },
      { a: 'Dexter McCluster', rk: '3', hint: '#22' }
    ]},
    { name: 'Raiders', items: [
      { a: 'Darrius Heyward-Bey', rk: '1', hint: '#85', alias: ['dhb','heyward bey','heywardbey'] },
      { a: 'Louis Murphy', rk: '2', hint: '#18' },
      { a: 'Chaz Schilens', rk: '3', hint: '#81' }
    ]},
    { name: 'Chargers', items: [
      { a: 'Vincent Jackson', rk: '1', hint: '#83' },
      { a: 'Malcolm Floyd', rk: '2', hint: '#80' },
      { a: 'Patrick Crayton', rk: '3', hint: '#12' }
    ]},
    { name: 'Cowboys', items: [
      { a: 'Miles Austin', rk: '1', hint: '#19' },
      { a: 'Roy Williams', rk: '2', hint: '#11' },
      { a: 'Dez Bryant', rk: '3', hint: '#88', alias: ['dez'] }
    ]},
    { name: 'Giants', items: [
      { a: 'Hakeem Nicks', rk: '1', hint: '#88' },
      { a: 'Steve Smith', rk: '2', hint: '#12' },
      { a: 'Mario Manningham', rk: '3', hint: '#82', alias: ['manningham'] }
    ]},
    { name: 'Eagles', items: [
      { a: 'DeSean Jackson', rk: '1', hint: '#10', alias: ['desean','djax'] },
      { a: 'Jeremy Maclin', rk: '2', hint: '#18' },
      { a: 'Jason Avant', rk: '3', hint: '#81' }
    ]},
    { name: 'Redskins', items: [
      { a: 'Santana Moss', rk: '1', hint: '#89' },
      { a: 'Anthony Armstrong', rk: '2', hint: '#13' },
      { a: 'Roydell Williams', rk: '3', hint: '#87' }
    ]},
    { name: 'Bears', items: [
      { a: 'Devin Hester', rk: '1', hint: '#23', alias: ['windy city flyer'] },
      { a: 'Johnny Knox', rk: '2', hint: '#13' },
      { a: 'Earl Bennett', rk: '3', hint: '#80' }
    ]},
    { name: 'Lions', items: [
      { a: 'Calvin Johnson', rk: '1', hint: '#81', alias: ['megatron'] },
      { a: 'Nate Burleson', rk: '2', hint: '#13' },
      { a: 'Bryant Johnson', rk: '3', hint: '#80' }
    ]},
    { name: 'Packers', items: [
      { a: 'Greg Jennings', rk: '1', hint: '#85' },
      { a: 'Donald Driver', rk: '2', hint: '#80' },
      { a: 'James Jones', rk: '3', hint: '#89' }
    ]},
    { name: 'Vikings', items: [
      { a: 'Sidney Rice', rk: '1', hint: '#18' },
      { a: 'Percy Harvin', rk: '2', hint: '#12' },
      { a: 'Bernard Berrian', rk: '3', hint: '#87' }
    ]},
    { name: 'Falcons', items: [
      { a: 'Roddy White', rk: '1', hint: '#84' },
      { a: 'Michael Jenkins', rk: '2', hint: '#12' },
      { a: 'Harry Douglas', rk: '3', hint: '#83' }
    ]},
    { name: 'Panthers', items: [
      { a: 'Steve Smith', rk: '1', hint: '#89' },
      { a: 'David Gettis', rk: '2', hint: '#12' },
      { a: 'Brandon LaFell', rk: '3', hint: '#11', alias: ['lafell','brandon lafelle'] }
    ]},
    { name: 'Saints', items: [
      { a: 'Marques Colston', rk: '1', hint: '#12' },
      { a: 'Robert Meachem', rk: '2', hint: '#17' },
      { a: 'Lance Moore', rk: '3', hint: '#16' }
    ]},
    { name: 'Buccaneers', items: [
      { a: 'Mike Williams', rk: '1', hint: '#19' },
      { a: 'Arrelious Benn', rk: '2', hint: '#17' },
      { a: 'Sammie Stroughter', rk: '3', hint: '#18' }
    ]},
    { name: '49ers', items: [
      { a: 'Michael Crabtree', rk: '1', hint: '#15', alias: ['crabs'] },
      { a: 'Josh Morgan', rk: '2', hint: '#84' },
      { a: 'Ted Ginn Jr.', rk: '3', hint: '#19', alias: ['ted ginn'] }
    ]},
    { name: 'Seahawks', items: [
      { a: 'Mike Williams', rk: '1', hint: '#17' },
      { a: 'Deon Butler', rk: '2', hint: '#11' },
      { a: 'Ben Obomanu', rk: '3', hint: '#87', alias: ['benjamin obomanu','obomanu'] }
    ]},
    { name: 'Cardinals', items: [
      { a: 'Larry Fitzgerald', rk: '1', hint: '#11', alias: ['fitz'] },
      { a: 'Steve Breaston', rk: '2', hint: '#15' },
      { a: 'Early Doucet', rk: '3', hint: '#80' }
    ]},
    { name: 'Rams', items: [
      { a: 'Danny Amendola', rk: '1', hint: '#16' },
      { a: 'Brandon Gibson', rk: '2', hint: '#11' },
      { a: 'Laurent Robinson', rk: '3', hint: '#19' }
    ]}
  ]
},

{
  slug: 'nfl-first-overall-picks',
  created: '2026-11-17T17:20:36-06:00',
  title: 'No. 1 Overall NFL Draft Picks',
  sub: 'Every top pick since 1990',
  blurb: 'Every first overall pick in the NFL draft from 1990 through 2026. The year, position and drafting team are your clues.',
  // Wikipedia "List of first overall NFL draft picks", pulled 2026-11-17 (through the 2026 draft).
  category: 'Sports',
  tags: ['NFL', 'Football', 'Draft'],
  mode: 'timed',
  time: 360,
  cols: 'multi',
  groups: [
    { name: '2020s', items: [
      { a: 'Joe Burrow', rk: '2020', sub: 'QB', hint: 'Cincinnati Bengals', alias: ['joey b','joe brrr'] },
      { a: 'Trevor Lawrence', rk: '2021', sub: 'QB', hint: 'Jacksonville Jaguars', alias: ['t law'] },
      { a: 'Travon Walker', rk: '2022', sub: 'DE', hint: 'Jacksonville Jaguars' },
      { a: 'Bryce Young', rk: '2023', sub: 'QB', hint: 'Carolina Panthers' },
      { a: 'Caleb Williams', rk: '2024', sub: 'QB', hint: 'Chicago Bears' },
      { a: 'Cam Ward', rk: '2025', sub: 'QB', hint: 'Tennessee Titans' },
      { a: 'Fernando Mendoza', rk: '2026', sub: 'QB', hint: 'Las Vegas Raiders', alias: ['mendoza'] }
    ]},
    { name: '2010s', items: [
      { a: 'Sam Bradford', rk: '2010', sub: 'QB', hint: 'St. Louis Rams' },
      { a: 'Cam Newton', rk: '2011', sub: 'QB', hint: 'Carolina Panthers', alias: ['superman'] },
      { a: 'Andrew Luck', rk: '2012', sub: 'QB', hint: 'Indianapolis Colts' },
      { a: 'Eric Fisher', rk: '2013', sub: 'T', hint: 'Kansas City Chiefs' },
      { a: 'Jadeveon Clowney', rk: '2014', sub: 'DE', hint: 'Houston Texans', alias: ['clowney'] },
      { a: 'Jameis Winston', rk: '2015', sub: 'QB', hint: 'Tampa Bay Buccaneers' },
      { a: 'Jared Goff', rk: '2016', sub: 'QB', hint: 'Los Angeles Rams' },
      { a: 'Myles Garrett', rk: '2017', sub: 'DE', hint: 'Cleveland Browns' },
      { a: 'Baker Mayfield', rk: '2018', sub: 'QB', hint: 'Cleveland Browns' },
      { a: 'Kyler Murray', rk: '2019', sub: 'QB', hint: 'Arizona Cardinals' }
    ]},
    { name: '2000s', items: [
      { a: 'Courtney Brown', rk: '2000', sub: 'DE', hint: 'Cleveland Browns' },
      { a: 'Michael Vick', rk: '2001', sub: 'QB', hint: 'Atlanta Falcons', alias: ['mike vick'] },
      { a: 'David Carr', rk: '2002', sub: 'QB', hint: 'Houston Texans' },
      { a: 'Carson Palmer', rk: '2003', sub: 'QB', hint: 'Cincinnati Bengals' },
      { a: 'Eli Manning', rk: '2004', sub: 'QB', hint: 'SD Chargers' },
      { a: 'Alex Smith', rk: '2005', sub: 'QB', hint: 'San Francisco 49ers' },
      { a: 'Mario Williams', rk: '2006', sub: 'DE', hint: 'Houston Texans' },
      { a: 'JaMarcus Russell', rk: '2007', sub: 'QB', hint: 'Oakland Raiders', alias: ['jamarcus'] },
      { a: 'Jake Long', rk: '2008', sub: 'T', hint: 'Miami Dolphins' },
      { a: 'Matthew Stafford', rk: '2009', sub: 'QB', hint: 'Detroit Lions', alias: ['matt stafford'] }
    ]},
    { name: '1990s', items: [
      { a: 'Jeff George', rk: '1990', sub: 'QB', hint: 'Indianapolis Colts' },
      { a: 'Russell Maryland', rk: '1991', sub: 'DT', hint: 'Dallas Cowboys' },
      { a: 'Steve Emtman', rk: '1992', sub: 'DE', hint: 'Indianapolis Colts' },
      { a: 'Drew Bledsoe', rk: '1993', sub: 'QB', hint: 'New England Patriots' },
      { a: 'Dan Wilkinson', rk: '1994', sub: 'DT', hint: 'Cincinnati Bengals', alias: ['big daddy wilkinson','big daddy'] },
      { a: 'Ki-Jana Carter', rk: '1995', sub: 'HB', hint: 'Cincinnati Bengals', alias: ['kijana carter'] },
      { a: 'Keyshawn Johnson', rk: '1996', sub: 'WR', hint: 'New York Jets', alias: ['meyshawn'] },
      { a: 'Orlando Pace', rk: '1997', sub: 'T', hint: 'St. Louis Rams' },
      { a: 'Peyton Manning', rk: '1998', sub: 'QB', hint: 'Indianapolis Colts', alias: ['the sheriff'] },
      { a: 'Tim Couch', rk: '1999', sub: 'QB', hint: 'Cleveland Browns' }
    ]}
  ]
},

{
  slug: 'heisman-winners',
  created: '2026-11-17T17:20:36-06:00',
  title: 'Heisman Trophy Winners',
  sub: 'Every winner since 1980',
  blurb: 'Every Heisman Trophy winner from 1980 through 2025. The year, position and school are your clues.',
  // Wikipedia "List of Heisman Trophy winners", pulled 2026-11-17. 2005 Reggie Bush is listed (his trophy was reinstated in 2024).
  category: 'Sports',
  tags: ['NCAA', 'Football', 'Awards'],
  mode: 'timed',
  time: 480,
  cols: 'multi',
  groups: [
    { name: '2020s', items: [
      { a: 'DeVonta Smith', rk: '2020', sub: 'WR', hint: 'Alabama', alias: ['the slim reaper'] },
      { a: 'Bryce Young', rk: '2021', sub: 'QB', hint: 'Alabama' },
      { a: 'Caleb Williams', rk: '2022', sub: 'QB', hint: 'USC' },
      { a: 'Jayden Daniels', rk: '2023', sub: 'QB', hint: 'LSU' },
      { a: 'Travis Hunter', rk: '2024', sub: 'CB/WR', hint: 'Colorado' },
      { a: 'Fernando Mendoza', rk: '2025', sub: 'QB', hint: 'Indiana', alias: ['mendoza'] }
    ]},
    { name: '2010s', items: [
      { a: 'Cam Newton', rk: '2010', sub: 'QB', hint: 'Auburn' },
      { a: 'Robert Griffin III', rk: '2011', sub: 'QB', hint: 'Baylor', alias: ['rg3','rgiii','rg 3','robert griffin'] },
      { a: 'Johnny Manziel', rk: '2012', sub: 'QB', hint: 'Texas A&M', alias: ['johnny football'] },
      { a: 'Jameis Winston', rk: '2013', sub: 'QB', hint: 'Florida State' },
      { a: 'Marcus Mariota', rk: '2014', sub: 'QB', hint: 'Oregon' },
      { a: 'Derrick Henry', rk: '2015', sub: 'RB', hint: 'Alabama' },
      { a: 'Lamar Jackson', rk: '2016', sub: 'QB', hint: 'Louisville', alias: ['lamar'] },
      { a: 'Baker Mayfield', rk: '2017', sub: 'QB', hint: 'Oklahoma' },
      { a: 'Kyler Murray', rk: '2018', sub: 'QB', hint: 'Oklahoma' },
      { a: 'Joe Burrow', rk: '2019', sub: 'QB', hint: 'LSU', alias: ['joey b'] }
    ]},
    { name: '2000s', items: [
      { a: 'Chris Weinke', rk: '2000', sub: 'QB', hint: 'Florida State' },
      { a: 'Eric Crouch', rk: '2001', sub: 'QB', hint: 'Nebraska' },
      { a: 'Carson Palmer', rk: '2002', sub: 'QB', hint: 'USC' },
      { a: 'Jason White', rk: '2003', sub: 'QB', hint: 'Oklahoma' },
      { a: 'Matt Leinart', rk: '2004', sub: 'QB', hint: 'USC' },
      { a: 'Reggie Bush', rk: '2005', sub: 'RB', hint: 'USC' },
      { a: 'Troy Smith', rk: '2006', sub: 'QB', hint: 'Ohio State' },
      { a: 'Tim Tebow', rk: '2007', sub: 'QB', hint: 'Florida' },
      { a: 'Sam Bradford', rk: '2008', sub: 'QB', hint: 'Oklahoma' },
      { a: 'Mark Ingram II', rk: '2009', sub: 'RB', hint: 'Alabama', alias: ['mark ingram'] }
    ]},
    { name: '1990s', items: [
      { a: 'Ty Detmer', rk: '1990', sub: 'QB', hint: 'BYU' },
      { a: 'Desmond Howard', rk: '1991', sub: 'WR/PR', hint: 'Michigan', alias: ['magic man'] },
      { a: 'Gino Torretta', rk: '1992', sub: 'QB', hint: 'Miami (FL)' },
      { a: 'Charlie Ward', rk: '1993', sub: 'QB', hint: 'Florida State' },
      { a: 'Rashaan Salaam', rk: '1994', sub: 'RB', hint: 'Colorado' },
      { a: 'Eddie George', rk: '1995', sub: 'RB', hint: 'Ohio State' },
      { a: 'Danny Wuerffel', rk: '1996', sub: 'QB', hint: 'Florida' },
      { a: 'Charles Woodson', rk: '1997', sub: 'CB', hint: 'Michigan' },
      { a: 'Ricky Williams', rk: '1998', sub: 'RB', hint: 'Texas' },
      { a: 'Ron Dayne', rk: '1999', sub: 'RB', hint: 'Wisconsin' }
    ]},
    { name: '1980s', items: [
      { a: 'George Rogers', rk: '1980', sub: 'RB', hint: 'South Carolina' },
      { a: 'Marcus Allen', rk: '1981', sub: 'RB', hint: 'USC' },
      { a: 'Herschel Walker', rk: '1982', sub: 'RB', hint: 'Georgia' },
      { a: 'Mike Rozier', rk: '1983', sub: 'RB', hint: 'Nebraska' },
      { a: 'Doug Flutie', rk: '1984', sub: 'QB', hint: 'Boston College' },
      { a: 'Bo Jackson', rk: '1985', sub: 'RB', hint: 'Auburn', alias: ['bo knows'] },
      { a: 'Vinny Testaverde', rk: '1986', sub: 'QB', hint: 'Miami (FL)', alias: ['testaverde'] },
      { a: 'Tim Brown', rk: '1987', sub: 'WR', hint: 'Notre Dame' },
      { a: 'Barry Sanders', rk: '1988', sub: 'RB', hint: 'Oklahoma State' },
      { a: 'Andre Ware', rk: '1989', sub: 'QB', hint: 'Houston' }
    ]}
  ]
},

{
  slug: 'world-series-champions',
  created: '2026-11-17T17:20:36-06:00',
  title: 'World Series Champions',
  sub: 'Every champion since 1980',
  blurb: 'Every World Series champion from 1980 through 2026 (there was no Series in 1994). The year, the team they beat and the series score are your clues. A team fills every year it won.',
  // Wikipedia "List of World Series champions", pulled 2026-11-17 (2026: Brewers over Rays). Teams use the name they won under.
  category: 'Sports',
  tags: ['MLB', 'Baseball', 'Champions'],
  match: 'full',
  mode: 'timed',
  time: 360,
  cols: 'multi',
  groups: [
    { name: '2020s', items: [
      { a: 'Los Angeles Dodgers', rk: '2020', hint: 'beat Rays, 4–2', alias: ['dodgers','la dodgers'] },
      { a: 'Atlanta Braves', rk: '2021', hint: 'beat Astros, 4–2', alias: ['braves','atlanta'] },
      { a: 'Houston Astros', rk: '2022', hint: 'beat Phillies, 4–2', alias: ['astros','houston','stros'] },
      { a: 'Texas Rangers', rk: '2023', hint: 'beat Diamondbacks, 4–1', alias: ['rangers','texas'] },
      { a: 'Los Angeles Dodgers', rk: '2024', hint: 'beat Yankees, 4–1', alias: ['dodgers','la dodgers'] },
      { a: 'Los Angeles Dodgers', rk: '2025', hint: 'beat Blue Jays, 4–3', alias: ['dodgers','la dodgers'] },
      { a: 'Milwaukee Brewers', rk: '2026', hint: 'beat Rays, 4–1', alias: ['brewers','milwaukee','brew crew'] }
    ]},
    { name: '2010s', items: [
      { a: 'San Francisco Giants', rk: '2010', hint: 'beat Rangers, 4–1', alias: ['giants','san francisco','sf giants'] },
      { a: 'St. Louis Cardinals', rk: '2011', hint: 'beat Rangers, 4–3', alias: ['cardinals','st louis','cards'] },
      { a: 'San Francisco Giants', rk: '2012', hint: 'beat Tigers, 4–0', alias: ['giants','san francisco','sf giants'] },
      { a: 'Boston Red Sox', rk: '2013', hint: 'beat Cardinals, 4–2', alias: ['red sox','boston'] },
      { a: 'San Francisco Giants', rk: '2014', hint: 'beat Royals, 4–3', alias: ['giants','san francisco','sf giants'] },
      { a: 'Kansas City Royals', rk: '2015', hint: 'beat Mets, 4–1', alias: ['royals','kansas city','kc royals'] },
      { a: 'Chicago Cubs', rk: '2016', hint: 'beat Indians, 4–3', alias: ['cubs'] },
      { a: 'Houston Astros', rk: '2017', hint: 'beat Dodgers, 4–3', alias: ['astros','houston','stros'] },
      { a: 'Boston Red Sox', rk: '2018', hint: 'beat Dodgers, 4–1', alias: ['red sox','boston'] },
      { a: 'Washington Nationals', rk: '2019', hint: 'beat Astros, 4–3', alias: ['nationals','washington','nats'] }
    ]},
    { name: '2000s', items: [
      { a: 'New York Yankees', rk: '2000', hint: 'beat Mets, 4–1', alias: ['yankees','yanks'] },
      { a: 'Arizona Diamondbacks', rk: '2001', hint: 'beat Yankees, 4–3', alias: ['diamondbacks','arizona','dbacks','d backs'] },
      { a: 'Anaheim Angels', rk: '2002', hint: 'beat Giants, 4–3', alias: ['angels','anaheim','la angels','los angeles angels'] },
      { a: 'Florida Marlins', rk: '2003', hint: 'beat Yankees, 4–2', alias: ['marlins','florida','miami marlins'] },
      { a: 'Boston Red Sox', rk: '2004', hint: 'beat Cardinals, 4–0', alias: ['red sox','boston'] },
      { a: 'Chicago White Sox', rk: '2005', hint: 'beat Astros, 4–0', alias: ['white sox'] },
      { a: 'St. Louis Cardinals', rk: '2006', hint: 'beat Tigers, 4–1', alias: ['cardinals','st louis','cards'] },
      { a: 'Boston Red Sox', rk: '2007', hint: 'beat Rockies, 4–0', alias: ['red sox','boston'] },
      { a: 'Philadelphia Phillies', rk: '2008', hint: 'beat Rays, 4–1', alias: ['phillies','philadelphia','phils'] },
      { a: 'New York Yankees', rk: '2009', hint: 'beat Phillies, 4–2', alias: ['yankees','yanks'] }
    ]},
    { name: '1990s', items: [
      { a: 'Cincinnati Reds', rk: '1990', hint: 'beat Athletics, 4–0', alias: ['reds','cincinnati'] },
      { a: 'Minnesota Twins', rk: '1991', hint: 'beat Braves, 4–3', alias: ['twins','minnesota'] },
      { a: 'Toronto Blue Jays', rk: '1992', hint: 'beat Braves, 4–2', alias: ['blue jays','toronto','jays'] },
      { a: 'Toronto Blue Jays', rk: '1993', hint: 'beat Phillies, 4–2', alias: ['blue jays','toronto','jays'] },
      { a: 'Atlanta Braves', rk: '1995', hint: 'beat Indians, 4–2', alias: ['braves','atlanta'] },
      { a: 'New York Yankees', rk: '1996', hint: 'beat Braves, 4–2', alias: ['yankees','yanks'] },
      { a: 'Florida Marlins', rk: '1997', hint: 'beat Indians, 4–3', alias: ['marlins','florida','miami marlins'] },
      { a: 'New York Yankees', rk: '1998', hint: 'beat Padres, 4–0', alias: ['yankees','yanks'] },
      { a: 'New York Yankees', rk: '1999', hint: 'beat Braves, 4–0', alias: ['yankees','yanks'] }
    ]},
    { name: '1980s', items: [
      { a: 'Philadelphia Phillies', rk: '1980', hint: 'beat Royals, 4–2', alias: ['phillies','philadelphia','phils'] },
      { a: 'Los Angeles Dodgers', rk: '1981', hint: 'beat Yankees, 4–2', alias: ['dodgers','la dodgers'] },
      { a: 'St. Louis Cardinals', rk: '1982', hint: 'beat Brewers, 4–3', alias: ['cardinals','st louis','cards'] },
      { a: 'Baltimore Orioles', rk: '1983', hint: 'beat Phillies, 4–1', alias: ['orioles','baltimore','os'] },
      { a: 'Detroit Tigers', rk: '1984', hint: 'beat Padres, 4–1', alias: ['tigers','detroit'] },
      { a: 'Kansas City Royals', rk: '1985', hint: 'beat Cardinals, 4–3', alias: ['royals','kansas city','kc royals'] },
      { a: 'New York Mets', rk: '1986', hint: 'beat Red Sox, 4–3', alias: ['mets'] },
      { a: 'Minnesota Twins', rk: '1987', hint: 'beat Cardinals, 4–3', alias: ['twins','minnesota'] },
      { a: 'Los Angeles Dodgers', rk: '1988', hint: 'beat Athletics, 4–1', alias: ['dodgers','la dodgers'] },
      { a: 'Oakland Athletics', rk: '1989', hint: 'beat Giants, 4–0', alias: ['athletics','oakland','as','a\'s','oakland as'] }
    ]}
  ]
},

{
  slug: 'masters-champions',
  created: '2026-11-17T17:20:36-06:00',
  title: 'Masters Champions',
  sub: 'Every green jacket since 1980',
  blurb: 'Every Masters champion from 1980 through 2026. The year, country and winning score are your clues. A name fills every year he won.',
  // Wikipedia "List of Masters Tournament champions", pulled 2026-11-17 (2026: Rory McIlroy, back to back). Countries added by hand (the table uses flags).
  category: 'Sports',
  tags: ['Golf', 'Champions'],
  mode: 'timed',
  time: 360,
  cols: 'multi',
  groups: [
    { name: '2020s', items: [
      { a: 'Dustin Johnson', rk: '2020', sub: 'USA', hint: '−20', alias: ['dj'] },
      { a: 'Hideki Matsuyama', rk: '2021', sub: 'JPN', hint: '−10', alias: ['hideki'] },
      { a: 'Scottie Scheffler', rk: '2022', sub: 'USA', hint: '−10', alias: ['scottie'] },
      { a: 'Jon Rahm', rk: '2023', sub: 'ESP', hint: '−12', alias: ['rahmbo'] },
      { a: 'Scottie Scheffler', rk: '2024', sub: 'USA', hint: '−11', alias: ['scottie'] },
      { a: 'Rory McIlroy', rk: '2025', sub: 'NIR', hint: '−11', alias: ['rory'] },
      { a: 'Rory McIlroy', rk: '2026', sub: 'NIR', hint: '−12', alias: ['rory'] }
    ]},
    { name: '2010s', items: [
      { a: 'Phil Mickelson', rk: '2010', sub: 'USA', hint: '−16', alias: ['lefty'] },
      { a: 'Charl Schwartzel', rk: '2011', sub: 'RSA', hint: '−14' },
      { a: 'Bubba Watson', rk: '2012', sub: 'USA', hint: '−10', alias: ['bubba'] },
      { a: 'Adam Scott', rk: '2013', sub: 'AUS', hint: '−9' },
      { a: 'Bubba Watson', rk: '2014', sub: 'USA', hint: '−8', alias: ['bubba'] },
      { a: 'Jordan Spieth', rk: '2015', sub: 'USA', hint: '−18' },
      { a: 'Danny Willett', rk: '2016', sub: 'ENG', hint: '−5' },
      { a: 'Sergio García', rk: '2017', sub: 'ESP', hint: '−9', alias: ['sergio','el nino','sergio garcia'] },
      { a: 'Patrick Reed', rk: '2018', sub: 'USA', hint: '−15' },
      { a: 'Tiger Woods', rk: '2019', sub: 'USA', hint: '−13', alias: ['tiger'] }
    ]},
    { name: '2000s', items: [
      { a: 'Vijay Singh', rk: '2000', sub: 'FIJ', hint: '−10', alias: ['vijay'] },
      { a: 'Tiger Woods', rk: '2001', sub: 'USA', hint: '−16', alias: ['tiger'] },
      { a: 'Tiger Woods', rk: '2002', sub: 'USA', hint: '−12', alias: ['tiger'] },
      { a: 'Mike Weir', rk: '2003', sub: 'CAN', hint: '−7' },
      { a: 'Phil Mickelson', rk: '2004', sub: 'USA', hint: '−9', alias: ['lefty'] },
      { a: 'Tiger Woods', rk: '2005', sub: 'USA', hint: '−12', alias: ['tiger'] },
      { a: 'Phil Mickelson', rk: '2006', sub: 'USA', hint: '−7', alias: ['lefty'] },
      { a: 'Zach Johnson', rk: '2007', sub: 'USA', hint: '+1' },
      { a: 'Trevor Immelman', rk: '2008', sub: 'RSA', hint: '−8' },
      { a: 'Ángel Cabrera', rk: '2009', sub: 'ARG', hint: '−12', alias: ['angel cabrera'] }
    ]},
    { name: '1990s', items: [
      { a: 'Nick Faldo', rk: '1990', sub: 'ENG', hint: '−10', alias: ['sir nick'] },
      { a: 'Ian Woosnam', rk: '1991', sub: 'WAL', hint: '−11' },
      { a: 'Fred Couples', rk: '1992', sub: 'USA', hint: '−13', alias: ['boom boom'] },
      { a: 'Bernhard Langer', rk: '1993', sub: 'GER', hint: '−11' },
      { a: 'José María Olazábal', rk: '1994', sub: 'ESP', hint: '−9', alias: ['olazabal','chema','jose maria olazabal'] },
      { a: 'Ben Crenshaw', rk: '1995', sub: 'USA', hint: '−14', alias: ['gentle ben'] },
      { a: 'Nick Faldo', rk: '1996', sub: 'ENG', hint: '−12', alias: ['sir nick'] },
      { a: 'Tiger Woods', rk: '1997', sub: 'USA', hint: '−18', alias: ['tiger'] },
      { a: 'Mark O\'Meara', rk: '1998', sub: 'USA', hint: '−9', alias: ['omeara'] },
      { a: 'José María Olazábal', rk: '1999', sub: 'ESP', hint: '−8', alias: ['olazabal','chema','jose maria olazabal'] }
    ]},
    { name: '1980s', items: [
      { a: 'Seve Ballesteros', rk: '1980', sub: 'ESP', hint: '−13', alias: ['seve'] },
      { a: 'Tom Watson', rk: '1981', sub: 'USA', hint: '−8' },
      { a: 'Craig Stadler', rk: '1982', sub: 'USA', hint: '−4' },
      { a: 'Seve Ballesteros', rk: '1983', sub: 'ESP', hint: '−8', alias: ['seve'] },
      { a: 'Ben Crenshaw', rk: '1984', sub: 'USA', hint: '−11', alias: ['gentle ben'] },
      { a: 'Bernhard Langer', rk: '1985', sub: 'GER', hint: '−6' },
      { a: 'Jack Nicklaus', rk: '1986', sub: 'USA', hint: '−9', alias: ['the golden bear','golden bear'] },
      { a: 'Larry Mize', rk: '1987', sub: 'USA', hint: '−3' },
      { a: 'Sandy Lyle', rk: '1988', sub: 'SCO', hint: '−7' },
      { a: 'Nick Faldo', rk: '1989', sub: 'ENG', hint: '−5', alias: ['sir nick'] }
    ]}
  ]
},

{
  slug: 'highest-grossing-movies',
  created: '2026-11-17T17:20:36-06:00',
  title: 'Highest-Grossing Movies',
  sub: 'The worldwide top 25 of all time',
  blurb: 'The 25 biggest movies ever at the worldwide box office, as of November 8, 2026. The release year and worldwide gross are your clues. Two 2026 releases are still in theaters and still climbing.',
  // Wikipedia "List of highest-grossing films" (Box Office Mojo with Wikipedia's corrections), "as of November 8, 2026".
  // Still in release when pulled: Spider-Man: Brand New Day (#3) and The Odyssey (#11). Re-pull later.
  category: 'Movies',
  tags: ['Box Office', 'All-Time'],
  match: 'full',
  mode: 'timed',
  time: 360,
  cols: 'two',
  groups: [
    { name: 'Top 10', items: [
      { a: 'Avengers: Endgame', rk: '1', sub: '2019', hint: '$2.94B', alias: ['endgame','avengers endgame'] },
      { a: 'Avatar', rk: '2', sub: '2009', hint: '$2.92B', alias: ['avatar 1'] },
      { a: 'Spider-Man: Brand New Day', rk: '3', sub: '2026', hint: '$2.52B', alias: ['brand new day','spider man brand new day','spiderman 4'] },
      { a: 'Avatar: The Way of Water', rk: '4', sub: '2022', hint: '$2.33B', alias: ['the way of water','way of water','avatar 2','avatar way of water'] },
      { a: 'Titanic', rk: '5', sub: '1997', hint: '$2.26B' },
      { a: 'Ne Zha 2', rk: '6', sub: '2025', hint: '$2.22B', alias: ['nezha 2','ne zha','nezha'] },
      { a: 'Star Wars: The Force Awakens', rk: '7', sub: '2015', hint: '$2.07B', alias: ['the force awakens','force awakens','star wars force awakens','star wars episode vii','episode vii','star wars 7'] },
      { a: 'Avengers: Infinity War', rk: '8', sub: '2018', hint: '$2.05B', alias: ['infinity war','avengers infinity war'] },
      { a: 'Spider-Man: No Way Home', rk: '9', sub: '2021', hint: '$1.92B', alias: ['no way home','spider man no way home'] },
      { a: 'Zootopia 2', rk: '10', sub: '2025', hint: '$1.87B', alias: ['zootopia two'] }
    ]},
    { name: '11 to 25', items: [
      { a: 'The Odyssey', rk: '11', sub: '2026', hint: '$1.80B' },
      { a: 'Inside Out 2', rk: '12', sub: '2024', hint: '$1.70B', alias: ['inside out two'] },
      { a: 'Jurassic World', rk: '13', sub: '2015', hint: '$1.67B' },
      { a: 'The Lion King', rk: '14', sub: '2019', hint: '$1.66B' },
      { a: 'The Avengers', rk: '15', sub: '2012', hint: '$1.52B', alias: ['avengers 1'] },
      { a: 'Furious 7', rk: '16', sub: '2015', hint: '$1.52B', alias: ['fast and furious 7','fast 7','furious seven','fast & furious 7'] },
      { a: 'Top Gun: Maverick', rk: '17', sub: '2022', hint: '$1.50B', alias: ['top gun maverick','maverick'] },
      { a: 'Avatar: Fire and Ash', rk: '18', sub: '2025', hint: '$1.49B', alias: ['fire and ash','avatar 3','avatar fire and ash'] },
      { a: 'Frozen 2', rk: '19', sub: '2019', hint: '$1.45B', alias: ['frozen ii','frozen two'] },
      { a: 'Barbie', rk: '20', sub: '2023', hint: '$1.45B' },
      { a: 'Avengers: Age of Ultron', rk: '21', sub: '2015', hint: '$1.40B', alias: ['age of ultron','avengers age of ultron'] },
      { a: 'The Super Mario Bros. Movie', rk: '22', sub: '2023', hint: '$1.36B', alias: ['super mario bros movie','super mario bros','super mario','mario movie','mario'] },
      { a: 'Black Panther', rk: '23', sub: '2018', hint: '$1.35B' },
      { a: 'Harry Potter and the Deathly Hallows – Part 2', rk: '24', sub: '2011', hint: '$1.34B', alias: ['deathly hallows part 2','deathly hallows 2','deathly hallows','harry potter deathly hallows part 2','harry potter and the deathly hallows part 2','harry potter 8'] },
      { a: 'Deadpool & Wolverine', rk: '25', sub: '2024', hint: '$1.34B', alias: ['deadpool and wolverine','deadpool wolverine','deadpool 3'] }
    ]}
  ]
},

{
  slug: 'best-picture-winners',
  created: '2026-11-17T17:20:36-06:00',
  title: 'Best Picture Winners',
  sub: 'Every Oscar winner since 1990',
  blurb: 'Every Academy Award for Best Picture from the films of 1990 through 2025. The film year and director are your clues.',
  // Wikipedia "Academy Award for Best Picture" (winner = the bold row), pulled 2026-11-17; 2025 confirmed on "98th Academy Awards".
  category: 'Movies',
  tags: ['Oscars', 'Awards'],
  match: 'full',
  mode: 'timed',
  time: 420,
  cols: 'multi',
  groups: [
    { name: '2020s', items: [
      { a: 'Nomadland', rk: '2020', hint: 'Chloé Zhao' },
      { a: 'CODA', rk: '2021', hint: 'Siân Heder' },
      { a: 'Everything Everywhere All at Once', rk: '2022', hint: 'Daniels', alias: ['everything everywhere','eeaao'] },
      { a: 'Oppenheimer', rk: '2023', hint: 'Christopher Nolan' },
      { a: 'Anora', rk: '2024', hint: 'Sean Baker' },
      { a: 'One Battle After Another', rk: '2025', hint: 'Paul Thomas Anderson', alias: ['one battle'] }
    ]},
    { name: '2010s', items: [
      { a: 'The King\'s Speech', rk: '2010', hint: 'Tom Hooper', alias: ['kings speech'] },
      { a: 'The Artist', rk: '2011', hint: 'Michel Hazanavicius' },
      { a: 'Argo', rk: '2012', hint: 'Ben Affleck' },
      { a: '12 Years a Slave', rk: '2013', hint: 'Steve McQueen', alias: ['twelve years a slave'] },
      { a: 'Birdman', rk: '2014', hint: 'Alejandro G. Iñárritu', alias: ['birdman or the unexpected virtue of ignorance'] },
      { a: 'Spotlight', rk: '2015', hint: 'Tom McCarthy' },
      { a: 'Moonlight', rk: '2016', hint: 'Barry Jenkins' },
      { a: 'The Shape of Water', rk: '2017', hint: 'Guillermo del Toro' },
      { a: 'Green Book', rk: '2018', hint: 'Peter Farrelly' },
      { a: 'Parasite', rk: '2019', hint: 'Bong Joon Ho' }
    ]},
    { name: '2000s', items: [
      { a: 'Gladiator', rk: '2000', hint: 'Ridley Scott' },
      { a: 'A Beautiful Mind', rk: '2001', hint: 'Ron Howard' },
      { a: 'Chicago', rk: '2002', hint: 'Rob Marshall' },
      { a: 'The Lord of the Rings: The Return of the King', rk: '2003', hint: 'Peter Jackson', alias: ['return of the king','lord of the rings return of the king','lotr return of the king','lotr','the lord of the rings','lord of the rings'] },
      { a: 'Million Dollar Baby', rk: '2004', hint: 'Clint Eastwood' },
      { a: 'Crash', rk: '2005', hint: 'Paul Haggis' },
      { a: 'The Departed', rk: '2006', hint: 'Martin Scorsese' },
      { a: 'No Country for Old Men', rk: '2007', hint: 'Joel & Ethan Coen', alias: ['no country'] },
      { a: 'Slumdog Millionaire', rk: '2008', hint: 'Danny Boyle', alias: ['slumdog'] },
      { a: 'The Hurt Locker', rk: '2009', hint: 'Kathryn Bigelow' }
    ]},
    { name: '1990s', items: [
      { a: 'Dances With Wolves', rk: '1990', hint: 'Kevin Costner', alias: ['dances with wolfs'] },
      { a: 'The Silence of the Lambs', rk: '1991', hint: 'Jonathan Demme' },
      { a: 'Unforgiven', rk: '1992', hint: 'Clint Eastwood' },
      { a: 'Schindler\'s List', rk: '1993', hint: 'Steven Spielberg', alias: ['schindlers list'] },
      { a: 'Forrest Gump', rk: '1994', hint: 'Robert Zemeckis' },
      { a: 'Braveheart', rk: '1995', hint: 'Mel Gibson' },
      { a: 'The English Patient', rk: '1996', hint: 'Anthony Minghella' },
      { a: 'Titanic', rk: '1997', hint: 'James Cameron' },
      { a: 'Shakespeare in Love', rk: '1998', hint: 'John Madden' },
      { a: 'American Beauty', rk: '1999', hint: 'Sam Mendes' }
    ]}
  ]
},

{
  slug: 'biggest-us-companies',
  created: '2026-11-17T17:20:36-06:00',
  title: 'Biggest US Companies Right Now',
  sub: 'The top 25 by market value',
  blurb: 'The 25 most valuable U.S. companies by stock market value on November 17, 2026. Their market value is your clue.',
  // companiesmarketcap.com/usa/largest-companies-in-the-usa-by-market-cap/, pulled 2026-11-17. This one goes stale fast: re-pull and change the date in the blurb.
  category: 'Business',
  tags: ['Companies', 'Stocks'],
  match: 'full',
  mode: 'timed',
  time: 300,
  cols: 'two',
  groups: [
    { name: 'Worth $1 trillion or more', items: [
      { a: 'Apple', rk: '1', hint: '$5.11T' },
      { a: 'Microsoft', rk: '2', hint: '$3.76T' },
      { a: 'Nvidia', rk: '3', hint: '$3.75T' },
      { a: 'Alphabet', rk: '4', hint: '$3.41T', alias: ['google','alphabet google'] },
      { a: 'Amazon', rk: '5', hint: '$2.79T' },
      { a: 'SpaceX', rk: '6', hint: '$1.92T', alias: ['space x'] },
      { a: 'Broadcom', rk: '7', hint: '$1.63T' },
      { a: 'Meta', rk: '8', hint: '$1.58T', alias: ['facebook','meta platforms'] },
      { a: 'Tesla', rk: '9', hint: '$1.50T' },
      { a: 'Eli Lilly', rk: '10', hint: '$1.26T', alias: ['lilly','eli lilly and company'] },
      { a: 'Berkshire Hathaway', rk: '11', hint: '$1.25T', alias: ['berkshire'] },
      { a: 'Walmart', rk: '12', hint: '$1.01T', alias: ['wal mart'] }
    ]},
    { name: 'Under $1 trillion', items: [
      { a: 'JPMorgan Chase', rk: '13', hint: '$876B', alias: ['jp morgan','jpmorgan','chase','jp morgan chase','jpm'] },
      { a: 'AMD', rk: '14', hint: '$833B', alias: ['advanced micro devices'] },
      { a: 'Micron', rk: '15', hint: '$806B', alias: ['micron technology'] },
      { a: 'Visa', rk: '16', hint: '$778B' },
      { a: 'ExxonMobil', rk: '17', hint: '$682B', alias: ['exxon','exxon mobil'] },
      { a: 'Johnson & Johnson', rk: '18', hint: '$671B', alias: ['j&j','jnj','johnson and johnson'] },
      { a: 'Mastercard', rk: '19', hint: '$563B', alias: ['master card'] },
      { a: 'AbbVie', rk: '20', hint: '$518B', alias: ['abbvie'] },
      { a: 'Costco', rk: '21', hint: '$492B', alias: ['costco wholesale'] },
      { a: 'Coca-Cola', rk: '22', hint: '$425B', alias: ['coke','coca cola','the coca cola company'] },
      { a: 'Chevron', rk: '23', hint: '$422B' },
      { a: 'Procter & Gamble', rk: '24', hint: '$398B', alias: ['p&g','procter and gamble','proctor and gamble','proctor & gamble'] },
      { a: 'Palantir', rk: '25', hint: '$377B' }
    ]}
  ]
},
{
  // companiesmarketcap.com "Largest oil and gas companies by market cap", read 2026-11-28. Utilities (Southern Co., Duke) and pipelines (Enbridge) in that list are skipped: oil producers only.
  slug: 'biggest-oil-companies',
  created: '2026-11-28T21:25:47-06:00',
  title: 'World\'s Biggest Oil Companies',
  sub: 'Top 10 by market cap',
  blurb: 'The 10 most valuable oil companies in the world by market cap, as of November 28, 2026. The country and market value are your clues.',
  category: 'Business',
  tags: ['Companies', 'Stocks'],
  icon: '🛢️',
  match: 'full',
  nope: {
    sinopec: 'Just outside, at #11.',
    enbridge: 'A pipeline company, and just outside anyway.',
    occidental: 'Not in the top 10.',
    oxy: 'Not in the top 10.',
    marathon: 'Not in the top 10.',
    marathonpetroleum: 'Not in the top 10.',
    valero: 'Not in the top 10.',
    phillips66: 'Not in the top 10.',
    eog: 'Not in the top 10.',
    equinor: 'Not in the top 10.',
    statoil: 'Not in the top 10.',
    eni: 'Not in the top 10.',
    lukoil: 'Not in the top 10.',
    rosneft: 'Not in the top 10.',
    gazprom: 'A gas giant, but not in this top 10.',
    repsol: 'Not in the top 10.',
    suncor: 'Not in the top 10.',
    canadiannatural: 'Not in the top 10.',
    slb: 'An oilfield services company, not in this top 10.',
    schlumberger: 'An oilfield services company, not in this top 10.',
    halliburton: 'An oilfield services company, not in this top 10.',
    bakerhughes: 'An oilfield services company, not in this top 10.',
    mobil: 'Now part of ExxonMobil.',
    texaco: 'Now part of Chevron.',
    gulf: 'Long since folded into Chevron.',
    amoco: 'Now part of BP.',
    citgo: 'Not in the top 10.',
    reliance: 'Not in the top 10.',
    pemex: 'State-owned, so it has no market cap.',
    kuwaitpetroleum: 'State-owned, so it has no market cap.'
  },
  mode: 'timed',
  time: 150,
  cols: 'single',
  groups: [
    { name: 'Top 10', note: 'market cap', items: [
      { a: 'Saudi Aramco', rk: '1', hint: 'Saudi Arabia · $1.70T', alias: ['aramco', 'saudi arabian oil', 'saudi arabian oil company'] },
      { a: 'ExxonMobil', rk: '2', hint: 'USA · $653B', alias: ['exxon', 'exon', 'exxonmobile', 'exxon mobile'] },
      { a: 'Chevron', rk: '3', hint: 'USA · $415B', alias: ['chevron texaco'] },
      { a: 'Shell', rk: '4', hint: 'UK · $269B', alias: ['royal dutch shell', 'shell oil', 'shell plc'] },
      { a: 'PetroChina', rk: '5', hint: 'China · $227B', alias: ['china national petroleum', 'cnpc'] },
      { a: 'TotalEnergies', rk: '6', hint: 'France · $188B', alias: ['total', 'total sa', 'totalenergy'] },
      { a: 'ConocoPhillips', rk: '7', hint: 'USA · $162B', alias: ['conoco', 'conocophilips'] },
      { a: 'CNOOC', rk: '8', hint: 'China · $130B', alias: ['china national offshore oil', 'china national offshore oil corporation'] },
      { a: 'BP', rk: '9', hint: 'UK · $111B', alias: ['british petroleum', 'bp plc'] },
      { a: 'Petrobras', rk: '10', hint: 'Brazil · $109B', alias: ['petroleo brasileiro', 'petróleo brasileiro'] }
    ]}
  ]
},
{
  // Pasted by Steven; matches Wikipedia's Most traded currencies template (BIS Triennial Central Bank Survey, April 2025). Shares sum to 200% because every trade has two sides.
  slug: 'most-traded-currencies',
  created: '2026-11-28T15:51:45-06:00',
  title: 'Most Traded Currencies',
  sub: 'The top 10 in global FX',
  blurb: 'The 10 most traded currencies in the world, by share of daily foreign-exchange trading (BIS survey, April 2025). Every trade involves two currencies, so the shares add up to 200%. The code and share are your clues.',
  category: 'Business',
  tags: ['World', 'Currencies'],
  icon: '💱',
  match: 'full',
  nope: {
    dollar: 'Which dollar? There are five in the top 10.',
    dollars: 'Which dollar? There are five in the top 10.',
    indianrupee: 'Traded a lot, but not in the top 10.',
    rupee: 'Traded a lot, but not in the top 10.',
    inr: 'Traded a lot, but not in the top 10.',
    won: 'Traded a lot, but not in the top 10.',
    koreanwon: 'Traded a lot, but not in the top 10.',
    krw: 'Traded a lot, but not in the top 10.',
    peso: 'Traded a lot, but not in the top 10.',
    mexicanpeso: 'Traded a lot, but not in the top 10.',
    mxn: 'Traded a lot, but not in the top 10.',
    ruble: 'Traded a lot, but not in the top 10.',
    rouble: 'Traded a lot, but not in the top 10.',
    krona: 'Traded a lot, but not in the top 10.',
    swedishkrona: 'Traded a lot, but not in the top 10.',
    sek: 'Traded a lot, but not in the top 10.',
    krone: 'Traded a lot, but not in the top 10.',
    norwegiankrone: 'Traded a lot, but not in the top 10.',
    nok: 'Traded a lot, but not in the top 10.',
    real: 'Traded a lot, but not in the top 10.',
    brazilianreal: 'Traded a lot, but not in the top 10.',
    rand: 'Traded a lot, but not in the top 10.',
    lira: 'Traded a lot, but not in the top 10.',
    newzealanddollar: 'Close, but the kiwi is just outside the top 10.',
    nzd: 'Close, but the kiwi is just outside the top 10.',
    kiwi: 'Close, but the kiwi is just outside the top 10.',
    bitcoin: 'Not a government currency, so not on this list.'
  },
  mode: 'timed',
  time: 120,
  cols: 'single',
  groups: [
    { name: 'Top 10', note: 'share of FX trades', items: [
      { a: 'US Dollar', rk: '1', hint: 'USD · 89.2%', alias: ['american dollar', 'united states dollar', 'greenback', 'buck'] },
      { a: 'Euro', rk: '2', hint: 'EUR · 28.9%', alias: ['euros'] },
      { a: 'Japanese Yen', rk: '3', hint: 'JPY · 16.8%', alias: ['yen'] },
      { a: 'British Pound', rk: '4', hint: 'GBP · 10.2%', alias: ['pound', 'pounds', 'pound sterling', 'sterling', 'british pound sterling', 'quid', 'uk pound'] },
      { a: 'Chinese Renminbi', rk: '5', hint: 'CNY · 8.5%', alias: ['renminbi', 'yuan', 'chinese yuan', 'rmb', 'remnimbi', 'renmimbi'] },
      { a: 'Swiss Franc', rk: '6', hint: 'CHF · 6.4%', alias: ['franc', 'swiss francs'] },
      { a: 'Australian Dollar', rk: '7', hint: 'AUD · 6.1%', alias: ['aussie dollar', 'aussie'] },
      { a: 'Canadian Dollar', rk: '8', hint: 'CAD · 5.8%', alias: ['loonie', 'canada dollar'] },
      { a: 'Hong Kong Dollar', rk: '9', hint: 'HKD · 3.8%', alias: ['hk dollar'] },
      { a: 'Singapore Dollar', rk: '10', hint: 'SGD · 2.4%', alias: ['sing dollar'] }
    ]}
  ]
},

{
  slug: 'best-selling-sodas',
  created: '2026-11-17T17:20:36-06:00',
  title: 'America\'s Best-Selling Sodas',
  sub: 'The top 10 soft drinks in the U.S.',
  blurb: 'The 10 best-selling soft drinks in America by volume, per Beverage Digest. A short description of each one is your clue.',
  // Beverage Digest via AJC (Apr 2026) and others: 2025 top 5 = Coca-Cola 18.5%, Dr Pepper 8.8%, Pepsi, Diet Coke, Sprite.
  // 6-10 (Mountain Dew, Coke Zero, Diet Pepsi, Fanta, Canada Dry) are the last fully published order (2024), matching secondary 2025 lists.
  category: 'Food & Drink',
  tags: ['Drinks', 'Companies'],
  match: 'full',
  mode: 'timed',
  time: 120,
  cols: 'single',
  groups: [
    { name: 'Top 10', items: [
      { a: 'Coca-Cola', rk: '1', hint: 'The original cola, since 1886', alias: ['coke','coca cola','coke classic','classic coke','coca cola classic','regular coke'] },
      { a: 'Dr Pepper', rk: '2', hint: '23 flavors, born in Waco', alias: ['dr. pepper','doctor pepper','drpepper'] },
      { a: 'Pepsi', rk: '3', hint: 'The other big cola', alias: ['pepsi cola'] },
      { a: 'Diet Coke', rk: '4', hint: 'Sugar-free cola, since 1982', alias: ['diet coca cola','diet coca-cola'] },
      { a: 'Sprite', rk: '5', hint: 'Lemon-lime, in a green bottle' },
      { a: 'Mountain Dew', rk: '6', hint: 'Neon-green citrus, extra caffeine', alias: ['mtn dew','dew','mt dew'] },
      { a: 'Coke Zero', rk: '7', hint: 'No sugar, tastes like the original, since 2005', alias: ['coke zero sugar','coca cola zero','coca-cola zero sugar','coca cola zero sugar'] },
      { a: 'Diet Pepsi', rk: '8', hint: 'Sugar-free cola, since 1964' },
      { a: 'Fanta', rk: '9', hint: 'Orange, and lots of other fruit flavors', alias: ['fanta orange'] },
      { a: 'Canada Dry', rk: '10', hint: 'Ginger ale', alias: ['canada dry ginger ale'] }
    ]}
  ]
},

{
  slug: 'biggest-fast-food-chains',
  created: '2026-11-17T17:20:36-06:00',
  title: 'Biggest Fast-Food Chains',
  sub: 'The top 25 by U.S. sales',
  blurb: 'The 25 biggest fast-food chains in America by 2025 U.S. systemwide sales, from the 2026 QSR 50. The food type and sales are your clues.',
  // QSR Magazine "QSR 50 2026" (2025 U.S. systemwide sales; Starbucks, Chick-fil-A, Subway, Panera, Papa Johns are QSR estimates).
  category: 'Food & Drink',
  tags: ['Restaurants', 'Companies'],
  match: 'full',
  mode: 'timed',
  time: 300,
  cols: 'two',
  groups: [
    { name: 'Top 10', items: [
      { a: 'McDonald\'s', rk: '1', sub: 'Burgers', hint: '$55.1B', alias: ['mcdonalds','mickey ds','mcds','mickey d'] },
      { a: 'Starbucks', rk: '2', sub: 'Coffee', hint: '$30.2B', alias: ['starbies'] },
      { a: 'Chick-fil-A', rk: '3', sub: 'Chicken', hint: '$23.9B', alias: ['chick fil a','chickfila','cfa','chikfila'] },
      { a: 'Taco Bell', rk: '4', sub: 'Mexican', hint: '$17.2B' },
      { a: 'Dunkin\'', rk: '5', sub: 'Coffee', hint: '$13.1B', alias: ['dunkin','dunkin donuts'] },
      { a: 'Wendy\'s', rk: '6', sub: 'Burgers', hint: '$11.9B', alias: ['wendys'] },
      { a: 'Chipotle', rk: '7', sub: 'Mexican', hint: '$11.7B', alias: ['chipotle mexican grill'] },
      { a: 'Burger King', rk: '8', sub: 'Burgers', hint: '$11.1B', alias: ['bk'] },
      { a: 'Domino\'s', rk: '9', sub: 'Pizza', hint: '$10.0B', alias: ['dominos','dominos pizza'] },
      { a: 'Subway', rk: '10', sub: 'Sandwiches', hint: '$9.2B' }
    ]},
    { name: '11 to 25', items: [
      { a: 'Panda Express', rk: '11', sub: 'Chinese', hint: '$6.4B', alias: ['panda'] },
      { a: 'Panera', rk: '12', sub: 'Bakery-café', hint: '$5.9B', alias: ['panera bread'] },
      { a: 'Popeyes', rk: '13', sub: 'Chicken', hint: '$5.7B', alias: ['popeyes louisiana kitchen','popeye'] },
      { a: 'Raising Cane\'s', rk: '14', sub: 'Chicken', hint: '$5.5B', alias: ['canes','raising canes'] },
      { a: 'Wingstop', rk: '15', sub: 'Wings', hint: '$5.3B', alias: ['wing stop'] },
      { a: 'Sonic', rk: '16', sub: 'Burgers', hint: '$5.2B', alias: ['sonic drive in','sonic drive-in'] },
      { a: 'Pizza Hut', rk: '17', sub: 'Pizza', hint: '$5.1B' },
      { a: 'Dairy Queen', rk: '18', sub: 'Burgers', hint: '$5.0B', alias: ['dq'] },
      { a: 'KFC', rk: '19', sub: 'Chicken', hint: '$4.7B', alias: ['kentucky fried chicken'] },
      { a: 'Whataburger', rk: '20', sub: 'Burgers', hint: '$4.3B', alias: ['what a burger'] },
      { a: 'Arby\'s', rk: '21', sub: 'Sandwiches', hint: '$4.2B', alias: ['arbys'] },
      { a: 'Jersey Mike\'s', rk: '22', sub: 'Sandwiches', hint: '$4.2B', alias: ['jersey mikes','jersey mikes subs'] },
      { a: 'Jack in the Box', rk: '23', sub: 'Burgers', hint: '$4.2B', alias: ['jack in the box'] },
      { a: 'Culver\'s', rk: '24', sub: 'Burgers', hint: '$4.2B', alias: ['culvers'] },
      { a: 'Papa Johns', rk: '25', sub: 'Pizza', hint: '$3.7B', alias: ['papa john\'s','papa john'] }
    ]}
  ]
},

{
  slug: 'us-wars-in-order',
  created: '2026-12-05T11:00:00-06:00',
  title: 'US Wars in Order',
  sub: 'The Revolution through Afghanistan',
  blurb: 'Name the twelve major wars the United States has fought, in order. The years are your clue.',
  // Steven's pick, 2026-12-05. Years and names from Wikipedia's articles on each
  // war (US involvement years for the World Wars). Vietnam uses the war's own
  // 1955–1975 span. Common short names are aliases; the Cold War and the War on
  // Terror get `nope` replies since neither is one war.
  category: 'History',
  tags: ['US History', 'All-Time'],
  icon: '⚔️',
  match: 'full',
  mode: 'timed',
  time: 240,
  cols: 'two',
  groups: [
    { name: 'Building the nation', note: 'years', items: [
      { a: 'Revolutionary War', hint: '1775–1783', alias: ['american revolution', 'the revolution', 'revolution', 'american revolutionary war', 'war of independence', 'revolutionary'] },
      { a: 'War of 1812', hint: '1812–1815', alias: ['1812'] },
      { a: 'Mexican-American War', hint: '1846–1848', alias: ['mexican war', 'mexican american', 'war with mexico'] },
      { a: 'Civil War', hint: '1861–1865', alias: ['american civil war', 'war between the states'] },
      { a: 'Spanish-American War', hint: '1898', alias: ['spanish american', 'spanish war'] },
      { a: 'World War I', hint: '1917–1918', alias: ['world war 1', 'world war one', 'ww1', 'wwi', 'first world war', 'great war', 'the great war'] }
    ]},
    { name: 'The modern era', note: 'years', items: [
      { a: 'World War II', hint: '1941–1945', alias: ['world war 2', 'world war two', 'ww2', 'wwii', 'second world war'] },
      { a: 'Korean War', hint: '1950–1953', alias: ['korea'] },
      { a: 'Vietnam War', hint: '1955–1975', alias: ['vietnam', 'viet nam'] },
      { a: 'Gulf War', hint: '1990–1991', alias: ['persian gulf war', 'desert storm', 'operation desert storm', 'first gulf war', 'gulf'] },
      { a: 'War in Afghanistan', hint: '2001–2021', alias: ['afghanistan', 'afghanistan war', 'afghan war', 'operation enduring freedom'] },
      { a: 'Iraq War', hint: '2003–2011', alias: ['iraq', 'operation iraqi freedom', 'second gulf war', 'war in iraq'] }
    ]}
  ],
  nope: {
    coldwar: 'Cold, never a shooting war between the two. Not on the board.',
    waronterror: 'Too big to be one war. Try the wars inside it.',
    frenchandindianwar: 'Before there was a United States. Not on the board.',
    warof1776: 'Close. Try the name it goes by.'
  }
},
{
  slug: 'famous-inventions',
  created: '2026-12-05T11:00:00-06:00',
  title: 'Famous Inventions',
  sub: 'Who invented it?',
  blurb: 'The invention and the year are your clue. Name the inventor.',
  // Steven's pick, 2026-12-05. The textbook answer for each (Edison for the
  // practical light bulb, Bell for the telephone, the Wrights for the
  // airplane), with the year it is usually credited. Clues never use the
  // inventor's name ("riveted blue jeans", not "Levi's").
  category: 'History',
  tags: ['World History', 'All-Time'],
  icon: '💡',
  mode: 'timed',
  time: 360,
  cols: 'two',
  groups: [
    { name: 'Before 1850', note: 'invention', items: [
      { a: 'Johannes Gutenberg', hint: 'Printing press · c. 1440' },
      { a: 'Benjamin Franklin', hint: 'Lightning rod · 1752', alias: ['ben franklin'] },
      { a: 'James Watt', hint: 'Improved steam engine · 1769' },
      { a: 'Eli Whitney', hint: 'Cotton gin · 1793' },
      { a: 'Robert Fulton', hint: 'Commercial steamboat · 1807' },
      { a: 'Cyrus McCormick', hint: 'Mechanical reaper · 1831', alias: ['mccormack'] },
      { a: 'Samuel Colt', hint: 'Mass-produced revolver · 1836' },
      { a: 'Samuel Morse', hint: 'Electric telegraph and its code · 1837' },
      { a: 'Charles Goodyear', hint: 'Vulcanized rubber · 1844' }
    ]},
    { name: '1850 to 1900', note: 'invention', items: [
      { a: 'Elisha Otis', hint: 'Elevator safety brake · 1852' },
      { a: 'Louis Pasteur', hint: 'Heating milk to kill germs · 1864' },
      { a: 'Alfred Nobel', hint: 'Dynamite · 1867' },
      { a: 'Levi Strauss', hint: 'Riveted blue jeans · 1873' },
      { a: 'Alexander Graham Bell', hint: 'Telephone · 1876', alias: ['graham bell'] },
      { a: 'Thomas Edison', hint: 'Practical light bulb · 1879' },
      { a: 'Karl Benz', hint: 'Gas-powered automobile · 1886' },
      { a: 'George Eastman', hint: 'Kodak roll-film camera · 1888' },
      { a: 'Nikola Tesla', hint: 'AC induction motor · 1888' },
      { a: 'Guglielmo Marconi', hint: 'Radio · 1895' }
    ]},
    { name: 'The 1900s', note: 'invention', items: [
      { a: 'Willis Carrier', hint: 'Air conditioning · 1902' },
      { a: 'Wright Brothers', hint: 'Powered airplane · 1903', alias: ['wright', 'wrights', 'orville wright', 'wilbur wright', 'orville and wilbur', 'wilbur and orville', 'the wright brothers'] },
      { a: 'Henry Ford', hint: 'Moving assembly line · 1913' },
      { a: 'Philo Farnsworth', hint: 'Electronic television · 1927' },
      { a: 'Alexander Fleming', hint: 'Penicillin · 1928' },
      { a: 'Jonas Salk', hint: 'Polio vaccine · 1955' },
      { a: 'Tim Berners-Lee', hint: 'World Wide Web · 1989', alias: ['berners lee', 'bernerslee'] }
    ]}
  ]
},
{
  slug: 'who-said-it',
  created: '2026-12-05T11:00:00-06:00',
  title: 'Who Said It?',
  sub: 'Famous lines from history',
  blurb: 'A famous line is your clue. Name the person who said it.',
  // Steven's pick, 2026-12-05. Only lines with a well-documented source;
  // the two famous attributions (Marie Antoinette, Archimedes) say so in the
  // clue. Misattributed favorites (Gandhi's "be the change") left out on purpose.
  category: 'History',
  tags: ['World History', 'All-Time'],
  icon: '💬',
  mode: 'timed',
  time: 420,
  cols: 'single',
  groups: [
    { name: 'Ancient and early', note: 'the line', items: [
      { a: 'Socrates', hint: '“The unexamined life is not worth living.”' },
      { a: 'Archimedes', hint: '“Eureka!” (as the story goes)' },
      { a: 'Julius Caesar', hint: '“I came, I saw, I conquered.”', alias: ['caesar'] },
      { a: 'René Descartes', hint: '“I think, therefore I am.”' },
      { a: 'Isaac Newton', hint: '“If I have seen further, it is by standing on the shoulders of giants.”' }
    ]},
    { name: 'The 1700s and 1800s', note: 'the line', items: [
      { a: 'Patrick Henry', hint: '“Give me liberty, or give me death!”' },
      { a: 'Nathan Hale', hint: '“I only regret that I have but one life to lose for my country.”' },
      { a: 'John Paul Jones', hint: '“I have not yet begun to fight!”', alias: ['jp jones'] },
      { a: 'Thomas Jefferson', hint: '“We hold these truths to be self-evident, that all men are created equal.”' },
      { a: 'Benjamin Franklin', hint: '“In this world nothing can be said to be certain, except death and taxes.”', alias: ['ben franklin'] },
      { a: 'Marie Antoinette', hint: '“Let them eat cake.” (so the story goes)' },
      { a: 'Abraham Lincoln', hint: '“Four score and seven years ago…”', alias: ['abe lincoln', 'honest abe'] },
      { a: 'Sojourner Truth', hint: '“Ain’t I a woman?”' },
      { a: 'Alexander Graham Bell', hint: '“Mr. Watson, come here. I want to see you.”', alias: ['graham bell'] }
    ]},
    { name: 'The 1900s', note: 'the line', items: [
      { a: 'Theodore Roosevelt', hint: '“Speak softly and carry a big stick.”', alias: ['teddy roosevelt', 'teddy', 'tr'] },
      { a: 'Franklin D. Roosevelt', hint: '“The only thing we have to fear is fear itself.”', alias: ['fdr', 'franklin roosevelt'] },
      { a: 'Winston Churchill', hint: '“We shall fight on the beaches.”' },
      { a: 'Douglas MacArthur', hint: '“I shall return.”', alias: ['mcarthur'] },
      { a: 'Harry Truman', hint: '“The buck stops here.”', alias: ['harry s truman'] },
      { a: 'John F. Kennedy', hint: '“Ask not what your country can do for you.”', alias: ['jfk', 'john kennedy'] },
      { a: 'Martin Luther King Jr.', hint: '“I have a dream.”', alias: ['mlk', 'martin luther king', 'dr king', 'king'] },
      { a: 'Neil Armstrong', hint: '“That’s one small step for man, one giant leap for mankind.”' },
      { a: 'Muhammad Ali', hint: '“Float like a butterfly, sting like a bee.”', alias: ['cassius clay', 'ali'] },
      { a: 'Richard Nixon', hint: '“I am not a crook.”' },
      { a: 'Ronald Reagan', hint: '“Mr. Gorbachev, tear down this wall!”' },
      { a: 'George H. W. Bush', hint: '“Read my lips: no new taxes.”', alias: ['george hw bush', 'bush sr', 'bush 41', 'george bush'] }
    ]},
    { name: 'This century', note: 'the line', items: [
      { a: 'Barack Obama', hint: '“Yes we can.”' }
    ]}
  ],
  nope: {
    gandhi: 'Famous for lots of lines, but not this one.',
    shakespeare: 'A great guess for a play. These are real people, really talking.'
  }
},
{
  slug: 'famous-firsts',
  created: '2026-12-05T11:00:00-06:00',
  title: 'Famous Firsts',
  sub: 'Who did it first?',
  blurb: 'The first and the year are your clue. Name who did it.',
  // Steven's pick, 2026-12-05. Textbook firsts, with the years from each
  // person's Wikipedia article. Hillary and Tenzing summited Everest together,
  // so each has a row. Magellan led the first voyage around the world but died
  // on the way; the clue says "led".
  category: 'History',
  tags: ['World History', 'All-Time'],
  icon: '🥇',
  mode: 'timed',
  time: 360,
  cols: 'two',
  groups: [
    { name: 'Sky and space', note: 'first', items: [
      { a: 'Wright Brothers', hint: 'Powered airplane flight · 1903', alias: ['wright', 'wrights', 'orville wright', 'wilbur wright', 'orville and wilbur', 'the wright brothers'] },
      { a: 'Charles Lindbergh', hint: 'Solo nonstop flight across the Atlantic · 1927' },
      { a: 'Amelia Earhart', hint: 'Woman to fly solo across the Atlantic · 1932', alias: ['earheart'] },
      { a: 'Yuri Gagarin', hint: 'Person in space · 1961' },
      { a: 'Alan Shepard', hint: 'American in space · 1961' },
      { a: 'John Glenn', hint: 'American to orbit Earth · 1962' },
      { a: 'Neil Armstrong', hint: 'Person to walk on the Moon · 1969' },
      { a: 'Sally Ride', hint: 'American woman in space · 1983' }
    ]},
    { name: 'Explorers and athletes', note: 'first', items: [
      { a: 'Leif Erikson', hint: 'European known to reach North America · c. 1000', alias: ['leif ericson', 'leif eriksson', 'erikson', 'ericson', 'eriksson'] },
      { a: 'Ferdinand Magellan', hint: 'Led a voyage around the world · 1519' },
      { a: 'Roald Amundsen', hint: 'To reach the South Pole · 1911' },
      { a: 'Jackie Robinson', hint: 'Black player in modern MLB · 1947' },
      { a: 'Edmund Hillary', hint: 'Atop Mount Everest, the New Zealander · 1953' },
      { a: 'Tenzing Norgay', hint: 'Atop Mount Everest, the Sherpa · 1953', alias: ['tenzing'] },
      { a: 'Roger Bannister', hint: 'Mile under four minutes · 1954' }
    ]},
    { name: 'Politics and power', note: 'first', items: [
      { a: 'George Washington', hint: 'US president · 1789' },
      { a: 'John Adams', hint: 'President to live in the White House · 1800' },
      { a: 'Marie Curie', hint: 'Woman to win a Nobel Prize · 1903' },
      { a: 'John F. Kennedy', hint: 'Catholic US president · 1961', alias: ['jfk', 'john kennedy'] },
      { a: 'Thurgood Marshall', hint: 'Black Supreme Court justice · 1967' },
      { a: 'Richard Nixon', hint: 'President to resign · 1974' },
      { a: "Sandra Day O'Connor", hint: 'Woman on the Supreme Court · 1981', alias: ['oconnor', 'sandra oconnor'] },
      { a: 'Barack Obama', hint: 'Black US president · 2009' },
      { a: 'Kamala Harris', hint: 'Woman vice president · 2021' }
    ]}
  ],
  nope: {
    columbus: 'Famous, but the Vikings got there about 500 years earlier.',
    buzzaldrin: 'Second, by about 19 minutes.',
    aldrin: 'Second, by about 19 minutes.'
  }
},
{
  slug: 'ancient-wonders',
  created: '2026-12-05T11:00:00-06:00',
  title: 'Wonders of the Ancient World',
  sub: 'All seven',
  blurb: 'Name all Seven Wonders of the Ancient World. Only one is still standing.',
  // Steven's pick, 2026-12-05. The classic list (Wikipedia "Seven Wonders of
  // the Ancient World"), with where each stood and when it was built. The
  // 2007 "New Seven Wonders" and other famous sites get `nope` replies.
  category: 'History',
  tags: ['World History', 'World'],
  icon: '🏛️',
  match: 'full',
  mode: 'timed',
  time: 150,
  cols: 'single',
  groups: [
    { name: 'The Seven Wonders', note: 'where · built', items: [
      { a: 'Great Pyramid of Giza', hint: 'Egypt · c. 2560 BC, still standing', alias: ['great pyramid', 'pyramid of giza', 'pyramids of giza', 'pyramids', 'pyramid', 'the pyramids', 'giza', 'giza pyramid', 'pyramid of khufu'] },
      { a: 'Hanging Gardens of Babylon', hint: 'Mesopotamia · c. 600 BC', alias: ['hanging gardens', 'gardens of babylon', 'babylon gardens', 'babylon'] },
      { a: 'Temple of Artemis', hint: 'Ephesus, Turkey · c. 550 BC', alias: ['temple of artemis at ephesus', 'artemis', 'temple of diana'] },
      { a: 'Statue of Zeus', hint: 'Olympia, Greece · c. 435 BC', alias: ['statue of zeus at olympia', 'zeus', 'zeus statue'] },
      { a: 'Mausoleum at Halicarnassus', hint: 'Bodrum, Turkey · c. 350 BC', alias: ['mausoleum', 'mausoleum of halicarnassus', 'halicarnassus', 'tomb of mausolus', 'mausoleum of mausolus'] },
      { a: 'Colossus of Rhodes', hint: 'Rhodes, Greece · c. 280 BC', alias: ['colossus', 'rhodes'] },
      { a: 'Lighthouse of Alexandria', hint: 'Egypt · c. 280 BC', alias: ['lighthouse', 'pharos', 'pharos of alexandria', 'alexandria', 'alexandria lighthouse'] }
    ]}
  ],
  nope: {
    greatwall: 'One of the New Seven Wonders (2007), not the ancient list.',
    greatwallofchina: 'One of the New Seven Wonders (2007), not the ancient list.',
    colosseum: 'One of the New Seven Wonders (2007), not the ancient list.',
    coliseum: 'One of the New Seven Wonders (2007), not the ancient list.',
    machupicchu: 'One of the New Seven Wonders (2007), not the ancient list.',
    tajmahal: 'One of the New Seven Wonders (2007), not the ancient list.',
    petra: 'One of the New Seven Wonders (2007), not the ancient list.',
    chichenitza: 'One of the New Seven Wonders (2007), not the ancient list.',
    christtheredeemer: 'One of the New Seven Wonders (2007), not the ancient list.',
    stonehenge: 'Ancient and wonderful, but not on the list.',
    sphinx: 'Right neighborhood, wrong wonder.',
    greatsphinx: 'Right neighborhood, wrong wonder.',
    parthenon: 'Ancient and wonderful, but not on the list.',
    acropolis: 'Ancient and wonderful, but not on the list.'
  }
},
{
  slug: 'founding-fathers',
  created: '2026-12-05T11:00:00-06:00',
  title: 'Founding Fathers',
  sub: 'The men who made America',
  blurb: 'Name the Founding Fathers from what they did. The big seven come first.',
  // Steven's pick, 2026-12-05. "The big seven" is historian Richard B. Morris's
  // list (Wikipedia "Founding Fathers of the United States"); the second group
  // are five more every textbook names. "Adams" fills both Adamses, like any
  // shared surname on the site.
  category: 'History',
  tags: ['US History', 'Presidents'],
  icon: '📜',
  mode: 'timed',
  time: 240,
  cols: 'single',
  groups: [
    { name: 'The big seven', note: 'known for', items: [
      { a: 'George Washington', hint: 'Led the Continental Army, then the country' },
      { a: 'John Adams', hint: 'Second president; pushed hard for independence' },
      { a: 'Thomas Jefferson', hint: 'Wrote the Declaration of Independence' },
      { a: 'Benjamin Franklin', hint: 'Oldest signer; won France to our side', alias: ['ben franklin'] },
      { a: 'Alexander Hamilton', hint: 'First Treasury secretary; now a Broadway hit' },
      { a: 'James Madison', hint: 'Father of the Constitution' },
      { a: 'John Jay', hint: 'First Chief Justice of the Supreme Court' }
    ]},
    { name: 'Five more', note: 'known for', items: [
      { a: 'John Hancock', hint: 'The biggest signature on the Declaration' },
      { a: 'Samuel Adams', hint: 'Boston rabble-rouser; now on a beer label', alias: ['sam adams'] },
      { a: 'Thomas Paine', hint: 'Wrote the pamphlet Common Sense', alias: ['tom paine'] },
      { a: 'Patrick Henry', hint: 'Liberty or death' },
      { a: 'Gouverneur Morris', hint: 'Wrote the Constitution’s Preamble', alias: ['governor morris'] }
    ]}
  ],
  nope: {
    paulrevere: 'Famous ride, but not usually counted as a Founding Father.',
    revere: 'Famous ride, but not usually counted as a Founding Father.'
  }
},
{
  slug: 'faces-on-money',
  created: '2026-12-05T11:00:00-06:00',
  title: 'Faces on US Money',
  sub: 'Who is on it?',
  blurb: 'Name the face on every everyday US coin and bill. Careful: two of them were never president.',
  // Steven's pick ("US Presidents on Money"), 2026-12-05. US Mint and
  // BEP current designs. Hamilton ($10) and Franklin ($100) are the two
  // non-presidents. One name fills every row it is on (Lincoln: penny and $5).
  category: 'History',
  tags: ['US History', 'Presidents'],
  icon: '💵',
  mode: 'timed',
  time: 90,
  cols: 'two',
  groups: [
    { name: 'Coins', note: 'coin', items: [
      { a: 'Abraham Lincoln', hint: 'Penny', alias: ['abe lincoln', 'honest abe'] },
      { a: 'Thomas Jefferson', hint: 'Nickel' },
      { a: 'Franklin D. Roosevelt', hint: 'Dime', alias: ['fdr', 'franklin roosevelt', 'roosevelt'] },
      { a: 'George Washington', hint: 'Quarter' },
      { a: 'John F. Kennedy', hint: 'Half dollar', alias: ['jfk', 'john kennedy'] }
    ]},
    { name: 'Bills', note: 'bill', items: [
      { a: 'George Washington', hint: '$1' },
      { a: 'Thomas Jefferson', hint: '$2' },
      { a: 'Abraham Lincoln', hint: '$5', alias: ['abe lincoln', 'honest abe'] },
      { a: 'Alexander Hamilton', hint: '$10' },
      { a: 'Andrew Jackson', hint: '$20', alias: ['old hickory'] },
      { a: 'Ulysses S. Grant', hint: '$50', alias: ['ulysses grant', 'us grant'] },
      { a: 'Benjamin Franklin', hint: '$100', alias: ['ben franklin'] }
    ]}
  ],
  nope: {
    harriettubman: 'Planned for the $20, but not on it yet.',
    tubman: 'Planned for the $20, but not on it yet.',
    sacagawea: 'She is on a golden dollar coin, but this board sticks to the everyday ones.',
    susanbanthony: 'She was on a dollar coin, but this board sticks to the everyday ones.'
  }
},
{
  // Steven's list, 2026-12-08. Characters from the Peter Jackson films (cast
  // table on Wikipedia "The Lord of the Rings (film series)"); clues are roles
  // and never use a name that is the answer.
  slug: 'lord-of-the-rings',
  created: '2026-12-08T17:00:00-06:00',
  title: 'Lord of the Rings Characters',
  sub: 'The Fellowship and everyone around them',
  blurb: 'Name the Fellowship of the Ring, their friends and their enemies from the Lord of the Rings films. Each clue is the character’s role.',
  category: 'Movies',
  tags: ['Lord of the Rings'],
  icon: '💍',
  mode: 'timed',
  time: 360,
  cols: 'two',
  groups: [
    { name: 'The Fellowship', note: 'role', items: [
      { a: 'Frodo Baggins', hint: 'The Ring-bearer, from Bag End', alias: ['frodo'] },
      { a: 'Samwise Gamgee', hint: 'Gardener and loyal friend to the end', alias: ['sam', 'samwise', 'sam gamgee'] },
      { a: 'Merry Brandybuck', hint: 'Hobbit who stabs the Witch-king', alias: ['merry', 'meriadoc', 'meriadoc brandybuck'] },
      { a: 'Pippin Took', hint: 'Hobbit who looks into the palantír', alias: ['pippin', 'peregrin', 'peregrin took'] },
      { a: 'Gandalf', hint: 'Wizard who falls fighting the Balrog', alias: ['gandalf the grey', 'gandalf the gray', 'gandalf the white', 'mithrandir'] },
      { a: 'Aragorn', hint: 'Ranger of the North, heir of Isildur', alias: ['strider', 'elessar', 'king elessar'] },
      { a: 'Legolas', hint: 'Elf archer, prince of Mirkwood', alias: ['legolas greenleaf'] },
      { a: 'Gimli', hint: 'Dwarf with an axe, son of Glóin', alias: ['gimli son of gloin'] },
      { a: 'Boromir', hint: 'Man of Gondor who tries to take the Ring' }
    ]},
    { name: 'Friends and allies', note: 'role', items: [
      { a: 'Bilbo Baggins', hint: 'Found the Ring; throws the long-expected party', alias: ['bilbo'] },
      { a: 'Arwen', hint: 'Elf who gives up immortality for love', alias: ['arwen evenstar', 'evenstar'] },
      { a: 'Elrond', hint: 'Lord of Rivendell, calls the council' },
      { a: 'Galadriel', hint: 'Lady of Lothlórien, gives Frodo a glowing phial', alias: ['lady galadriel'] },
      { a: 'Théoden', hint: 'King of Rohan', alias: ['king theoden'] },
      { a: 'Éowyn', hint: 'Shieldmaiden of Rohan: “I am no man!”', alias: ['eowyn'] },
      { a: 'Éomer', hint: 'Marshal of Rohan, the king’s nephew', alias: ['eomer'] },
      { a: 'Faramir', hint: 'Captain of Gondor, the younger brother' },
      { a: 'Denethor', hint: 'Steward of Gondor', alias: ['steward denethor'] },
      { a: 'Treebeard', hint: 'Oldest of the Ents', alias: ['fangorn'] }
    ]},
    { name: 'Enemies', note: 'role', items: [
      { a: 'Sauron', hint: 'The Dark Lord, the Great Eye', alias: ['dark lord', 'eye of sauron'] },
      { a: 'Saruman', hint: 'Wizard of Isengard who turns traitor', alias: ['saruman the white'] },
      { a: 'Gollum', hint: '“My precious”', alias: ['smeagol'] },
      { a: 'Witch-king of Angmar', hint: 'Lord of the Nazgûl', alias: ['witch king', 'witchking', 'witch-king', 'angmar', 'lord of the nazgul'] },
      { a: 'Gríma Wormtongue', hint: 'The king’s whispering adviser', alias: ['wormtongue', 'grima'] },
      { a: 'Shelob', hint: 'Giant spider in the pass of Cirith Ungol' },
      { a: 'Balrog', hint: 'Demon of fire and shadow in Moria', alias: ['the balrog', 'durins bane'] }
    ]}
  ],
  nope: {
    tombombadil: 'In the books, but cut from the films.',
    bombadil: 'In the books, but cut from the films.',
    nazgul: 'Nine of them. Name their lord.',
    ringwraith: 'Nine of them. Name their lord.',
    ringwraiths: 'Nine of them. Name their lord.',
    smaug: 'Wrong trilogy. Smaug is in The Hobbit.',
    thorin: 'Wrong trilogy. Thorin is in The Hobbit.'
  }
},
{
  // Steven's list, 2026-12-08. The common principles from design-school lists
  // (99designs "Principles of design", Wikipedia "Design principles", plus the
  // classic art-class trio of rhythm, unity and variety). The elements of
  // design (line, shape, color...) get a kind `nope`.
  slug: 'principles-of-design',
  created: '2026-12-08T17:00:00-06:00',
  title: 'Principles of Design',
  sub: 'The rules every designer learns',
  blurb: 'Name the principles of design from what each one means. One word each, mostly.',
  category: 'Culture',
  tags: ['Design'],
  icon: '🎨',
  match: 'full',
  mode: 'timed',
  time: 240,
  cols: 'single',
  groups: [
    { name: 'The principles', note: 'what it means', items: [
      { a: 'Balance', hint: 'Visual weight spread out so nothing tips over', alias: ['symmetry', 'asymmetry', 'visual balance'] },
      { a: 'Contrast', hint: 'Strong differences, like dark against light' },
      { a: 'Emphasis', hint: 'The focal point your eye lands on first', alias: ['focal point', 'focus', 'dominance'] },
      { a: 'Hierarchy', hint: 'Ordering things so the most important reads first', alias: ['visual hierarchy'] },
      { a: 'Alignment', hint: 'Lining things up along shared edges', alias: ['align', 'grid'] },
      { a: 'Repetition', hint: 'Reusing the same fonts, colors and shapes throughout', alias: ['consistency', 'repeat'] },
      { a: 'Pattern', hint: 'A motif repeated across a surface, like wallpaper', alias: ['patterns'] },
      { a: 'Rhythm', hint: 'Repeated elements with a beat the eye can feel' },
      { a: 'Movement', hint: 'The path your eye travels through a design', alias: ['motion', 'flow'] },
      { a: 'Proportion', hint: 'How the sizes of the parts relate to each other and the whole' },
      { a: 'Scale', hint: 'Making something huge or tiny to change its importance', alias: ['size'] },
      { a: 'White Space', hint: 'Empty room left around things so they can breathe', alias: ['whitespace', 'negative space', 'empty space'] },
      { a: 'Unity', hint: 'Everything looks like it belongs together', alias: ['harmony', 'cohesion'] },
      { a: 'Variety', hint: 'Mixing different elements to keep it interesting', alias: ['diversity'] }
    ]}
  ],
  nope: {
    line: 'That is an element of design. This board wants principles.',
    shape: 'That is an element of design. This board wants principles.',
    color: 'That is an element of design. This board wants principles.',
    colour: 'That is an element of design. This board wants principles.',
    texture: 'That is an element of design. This board wants principles.',
    value: 'That is an element of design. This board wants principles.',
    form: 'That is an element of design. This board wants principles.',
    space: 'That is an element of design. Which kind of space is the principle?',
    typography: 'Important, but not one of the principles.'
  }
},
{
  // Steven's list, 2026-12-08. One nickname per state: the main one Wikipedia
  // "List of U.S. state and territory nicknames" bolds (Washington has none
  // bolded; Evergreen State is on its plates). Mottos were skipped as too hard.
  slug: 'state-nicknames',
  scoreKey: 'state-nicknames-v2',
  created: '2026-12-08T17:00:00-06:00',
  title: 'State Nicknames',
  sub: 'Name the nickname, all 50',
  blurb: 'Texas is the Lone Star State. Each state is shown, you type its nickname. The key word is enough: lone star, garden, show me.',
  category: 'Geography',
  tags: ['US States'],
  match: 'full',
  mode: 'timed',
  time: 600,
  cols: 'two',
  groups: [
    { name: 'Northeast', note: 'state', items: [
      { a: 'Constitution State', hint: 'Connecticut', alias: ['constitution'] },
      { a: 'Pine Tree State', hint: 'Maine', alias: ['pine tree'] },
      { a: 'Bay State', hint: 'Massachusetts', alias: ['bay'] },
      { a: 'Granite State', hint: 'New Hampshire', alias: ['granite'] },
      { a: 'Garden State', hint: 'New Jersey', alias: ['garden'] },
      { a: 'Empire State', hint: 'New York', alias: ['empire'] },
      { a: 'Keystone State', hint: 'Pennsylvania', alias: ['keystone'] },
      { a: 'Ocean State', hint: 'Rhode Island', alias: ['ocean'] },
      { a: 'Green Mountain State', hint: 'Vermont', alias: ['green mountain'] }
    ]},
    { name: 'Midwest', note: 'state', items: [
      { a: 'Prairie State', hint: 'Illinois', alias: ['prairie'] },
      { a: 'Hoosier State', hint: 'Indiana', alias: ['hoosier'] },
      { a: 'Hawkeye State', hint: 'Iowa', alias: ['hawkeye'] },
      { a: 'Sunflower State', hint: 'Kansas', alias: ['sunflower'] },
      { a: 'Great Lakes State', hint: 'Michigan', alias: ['great lakes'] },
      { a: 'Land of 10,000 Lakes', hint: 'Minnesota', alias: ['10,000 lakes', '10000 lakes', 'ten thousand lakes', 'land of lakes'] },
      { a: 'Show-Me State', hint: 'Missouri', alias: ['show-me', 'show me'] },
      { a: 'Cornhusker State', hint: 'Nebraska', alias: ['cornhusker'] },
      { a: 'Peace Garden State', hint: 'North Dakota', alias: ['peace garden'] },
      { a: 'Buckeye State', hint: 'Ohio', alias: ['buckeye'] },
      { a: 'Mount Rushmore State', hint: 'South Dakota', alias: ['mount rushmore', 'rushmore'] },
      { a: 'Badger State', hint: 'Wisconsin', alias: ['badger'] }
    ]},
    { name: 'South', note: 'state', items: [
      { a: 'Yellowhammer State', hint: 'Alabama', alias: ['yellowhammer'] },
      { a: 'Natural State', hint: 'Arkansas', alias: ['natural'] },
      { a: 'First State', hint: 'Delaware', alias: ['first'] },
      { a: 'Sunshine State', hint: 'Florida', alias: ['sunshine'] },
      { a: 'Peach State', hint: 'Georgia', alias: ['peach'] },
      { a: 'Bluegrass State', hint: 'Kentucky', alias: ['bluegrass'] },
      { a: 'Pelican State', hint: 'Louisiana', alias: ['pelican'] },
      { a: 'Old Line State', hint: 'Maryland', alias: ['old line'] },
      { a: 'Magnolia State', hint: 'Mississippi', alias: ['magnolia'] },
      { a: 'Tar Heel State', hint: 'North Carolina', alias: ['tar heel', 'tarheel'] },
      { a: 'Sooner State', hint: 'Oklahoma', alias: ['sooner'] },
      { a: 'Palmetto State', hint: 'South Carolina', alias: ['palmetto'] },
      { a: 'Volunteer State', hint: 'Tennessee', alias: ['volunteer', 'vol state'] },
      { a: 'Lone Star State', hint: 'Texas', alias: ['lone star'] },
      { a: 'Old Dominion', hint: 'Virginia', alias: ['old dominion state'] },
      { a: 'Mountain State', hint: 'West Virginia', alias: ['mountain'] }
    ]},
    { name: 'West', note: 'state', items: [
      { a: 'Last Frontier', hint: 'Alaska', alias: [] },
      { a: 'Grand Canyon State', hint: 'Arizona', alias: ['grand canyon'] },
      { a: 'Golden State', hint: 'California', alias: ['golden'] },
      { a: 'Centennial State', hint: 'Colorado', alias: ['centennial'] },
      { a: 'Aloha State', hint: 'Hawaii', alias: ['aloha'] },
      { a: 'Gem State', hint: 'Idaho', alias: ['gem'] },
      { a: 'Treasure State', hint: 'Montana', alias: ['treasure'] },
      { a: 'Silver State', hint: 'Nevada', alias: ['silver'] },
      { a: 'Land of Enchantment', hint: 'New Mexico', alias: ['enchantment'] },
      { a: 'Beaver State', hint: 'Oregon', alias: ['beaver'] },
      { a: 'Beehive State', hint: 'Utah', alias: ['beehive'] },
      { a: 'Evergreen State', hint: 'Washington', alias: ['evergreen'] },
      { a: 'Equality State', hint: 'Wyoming', alias: ['equality'] }
    ]}
  ],
  nope: {
    puertorico: 'Isla del Encanto, but not a state.',
    washingtondc: 'Not a state.',
    dc: 'Not a state.',
    massachusetts: 'That is the state. Type its nickname.',
    connecticut: 'That is the state. Type its nickname.',
    newyork: 'That is the state. Type its nickname.',
    newjersey: 'That is the state. Type its nickname.',
    newhampshire: 'That is the state. Type its nickname.',
    vermont: 'That is the state. Type its nickname.',
    pennsylvania: 'That is the state. Type its nickname.',
    rhodeisland: 'That is the state. Type its nickname.',
    maine: 'That is the state. Type its nickname.',
    wisconsin: 'That is the state. Type its nickname.',
    ohio: 'That is the state. Type its nickname.',
    nebraska: 'That is the state. Type its nickname.',
    michigan: 'That is the state. Type its nickname.',
    iowa: 'That is the state. Type its nickname.',
    indiana: 'That is the state. Type its nickname.',
    minnesota: 'That is the state. Type its nickname.',
    southdakota: 'That is the state. Type its nickname.',
    northdakota: 'That is the state. Type its nickname.',
    illinois: 'That is the state. Type its nickname.',
    missouri: 'That is the state. Type its nickname.',
    kansas: 'That is the state. Type its nickname.',
    kentucky: 'That is the state. Type its nickname.',
    delaware: 'That is the state. Type its nickname.',
    texas: 'That is the state. Type its nickname.',
    mississippi: 'That is the state. Type its nickname.',
    westvirginia: 'That is the state. Type its nickname.',
    arkansas: 'That is the state. Type its nickname.',
    virginia: 'That is the state. Type its nickname.',
    maryland: 'That is the state. Type its nickname.',
    southcarolina: 'That is the state. Type its nickname.',
    georgia: 'That is the state. Type its nickname.',
    louisiana: 'That is the state. Type its nickname.',
    oklahoma: 'That is the state. Type its nickname.',
    florida: 'That is the state. Type its nickname.',
    northcarolina: 'That is the state. Type its nickname.',
    tennessee: 'That is the state. Type its nickname.',
    alabama: 'That is the state. Type its nickname.',
    hawaii: 'That is the state. Type its nickname.',
    oregon: 'That is the state. Type its nickname.',
    utah: 'That is the state. Type its nickname.',
    colorado: 'That is the state. Type its nickname.',
    wyoming: 'That is the state. Type its nickname.',
    washington: 'That is the state. Type its nickname.',
    idaho: 'That is the state. Type its nickname.',
    california: 'That is the state. Type its nickname.',
    arizona: 'That is the state. Type its nickname.',
    newmexico: 'That is the state. Type its nickname.',
    alaska: 'That is the state. Type its nickname.',
    nevada: 'That is the state. Type its nickname.',
    montana: 'That is the state. Type its nickname.'
  }
},
{
  // Steven's list, 2026-12-08 ("state birds/animals/flowers"). Birds only:
  // most state flowers are one-offs nobody knows, while birds repeat (seven
  // cardinals), so each bird is one answer and its states are the clue.
  // Wikipedia "List of U.S. state birds". Oregon's meadowlark is its state
  // songbird and Pennsylvania's grouse its state game bird; both are what the
  // list shows.
  slug: 'state-birds',
  created: '2026-12-08T17:00:00-06:00',
  title: 'State Birds',
  sub: '28 birds cover all 50 states',
  blurb: 'Name every official state bird. The clue is which states picked it. Seven states chose the same one.',
  category: 'Geography',
  tags: ['US States'],
  icon: '🐦',
  match: 'full',
  mode: 'timed',
  time: 360,
  cols: 'two',
  groups: [
    { name: 'Picked by several states', note: 'states', items: [
      { a: 'Northern Cardinal', hint: 'IL, IN, KY, NC, OH, VA, WV', alias: ['cardinal', 'cardinals', 'red cardinal', 'redbird'] },
      { a: 'Western Meadowlark', hint: 'KS, MT, NE, ND, OR, WY', alias: ['meadowlark', 'meadowlarks'] },
      { a: 'Northern Mockingbird', hint: 'AR, FL, MS, TN, TX', alias: ['mockingbird', 'mockingbirds'] },
      { a: 'American Robin', hint: 'CT, MI, WI', alias: ['robin', 'robins'] },
      { a: 'American Goldfinch', hint: 'IA, NJ, WA', alias: ['goldfinch', 'eastern goldfinch', 'willow goldfinch'] },
      { a: 'Black-capped Chickadee', hint: 'ME, MA', alias: ['chickadee', 'blackcapped chickadee', 'black capped chickadee'] },
      { a: 'Mountain Bluebird', hint: 'ID, NV', alias: ['bluebird', 'bluebirds'] },
      { a: 'Eastern Bluebird', hint: 'MO, NY', alias: ['bluebird', 'bluebirds'] }
    ]},
    { name: 'One state each', note: 'state', items: [
      { a: 'Yellowhammer', hint: 'Alabama', alias: ['northern flicker', 'flicker'] },
      { a: 'Willow Ptarmigan', hint: 'Alaska', alias: ['ptarmigan'] },
      { a: 'Cactus Wren', hint: 'Arizona', alias: ['wren'] },
      { a: 'California Quail', hint: 'California', alias: ['quail'] },
      { a: 'Lark Bunting', hint: 'Colorado', alias: ['bunting'] },
      { a: 'Blue Hen Chicken', hint: 'Delaware', alias: ['blue hen', 'chicken'] },
      { a: 'Brown Thrasher', hint: 'Georgia', alias: ['thrasher'] },
      { a: 'Nene', hint: 'Hawaii', alias: ['hawaiian goose', 'goose'] },
      { a: 'Brown Pelican', hint: 'Louisiana', alias: ['pelican', 'eastern brown pelican'] },
      { a: 'Baltimore Oriole', hint: 'Maryland', alias: ['oriole'] },
      { a: 'Common Loon', hint: 'Minnesota', alias: ['loon'] },
      { a: 'Purple Finch', hint: 'New Hampshire', alias: ['finch'] },
      { a: 'Roadrunner', hint: 'New Mexico', alias: ['greater roadrunner'] },
      { a: 'Scissor-tailed Flycatcher', hint: 'Oklahoma', alias: ['flycatcher', 'scissortail', 'scissor tailed flycatcher'] },
      { a: 'Ruffed Grouse', hint: 'Pennsylvania', alias: ['grouse'] },
      { a: 'Rhode Island Red', hint: 'Rhode Island', alias: ['chicken'] },
      { a: 'Carolina Wren', hint: 'South Carolina', alias: ['wren'] },
      { a: 'Ring-necked Pheasant', hint: 'South Dakota', alias: ['pheasant', 'ring necked pheasant'] },
      { a: 'California Gull', hint: 'Utah', alias: ['gull', 'seagull'] },
      { a: 'Hermit Thrush', hint: 'Vermont', alias: ['thrush'] }
    ]}
  ],
  nope: {
    baldeagle: 'The national bird, but no state picked it.',
    eagle: 'The national bird, but no state picked it.',
    turkey: 'Ben Franklin liked it, but no state picked it.',
    wildturkey: 'Ben Franklin liked it, but no state picked it.',
    bluejay: 'No state picked the blue jay.',
    cardinalis: 'Close. Try the common name.'
  }
},
{
  // Steven's list, 2026-12-08. The world's best-known ranges by continent;
  // highest peaks from each range's Wikipedia infobox (Mount Whitney from its
  // own article).
  slug: 'mountain-ranges',
  created: '2026-12-08T17:00:00-06:00',
  title: 'Mountain Ranges',
  sub: 'Name the range from its highest peak',
  blurb: 'Everest is in the Himalayas. Name 22 of the world’s great mountain ranges from where they are and their highest peak.',
  category: 'Geography',
  tags: ['World'],
  icon: '🏔️',
  match: 'full',
  mode: 'timed',
  time: 360,
  cols: 'two',
  groups: [
    { name: 'North America', note: 'where · highest peak', items: [
      { a: 'Rocky Mountains', hint: 'US and Canada · Mount Elbert', alias: ['rockies', 'rocky', 'the rockies'] },
      { a: 'Appalachian Mountains', hint: 'Eastern US · Mount Mitchell', alias: ['appalachians', 'appalachian', 'appalachia'] },
      { a: 'Sierra Nevada', hint: 'California · Mount Whitney', alias: ['sierras', 'the sierra', 'sierra nevadas'] },
      { a: 'Cascade Range', hint: 'Pacific Northwest · Mount Rainier', alias: ['cascades', 'cascade mountains'] },
      { a: 'Alaska Range', hint: 'Alaska · Denali' },
      { a: 'Teton Range', hint: 'Wyoming · Grand Teton', alias: ['tetons', 'the tetons', 'grand tetons'] }
    ]},
    { name: 'South America', note: 'where · highest peak', items: [
      { a: 'Andes', hint: 'Seven countries · Aconcagua', alias: ['andes mountains', 'the andes'] }
    ]},
    { name: 'Europe', note: 'where · highest peak', items: [
      { a: 'Alps', hint: 'France to Austria · Mont Blanc', alias: ['the alps', 'swiss alps', 'alps mountains'] },
      { a: 'Pyrenees', hint: 'France and Spain · Aneto', alias: ['pyrenees mountains', 'the pyrenees'] },
      { a: 'Apennines', hint: 'Italy’s spine · Corno Grande', alias: ['apennine mountains', 'apennine', 'appennines'] },
      { a: 'Carpathian Mountains', hint: 'Central and Eastern Europe · Gerlach Peak', alias: ['carpathians', 'carpathian'] },
      { a: 'Ural Mountains', hint: 'Divides Europe and Asia · Mount Narodnaya', alias: ['urals', 'ural', 'the urals'] },
      { a: 'Caucasus Mountains', hint: 'Russia, Georgia, Azerbaijan · Mount Elbrus', alias: ['caucasus', 'the caucasus'] },
      { a: 'Scandinavian Mountains', hint: 'Norway and Sweden · Galdhøpiggen', alias: ['scandes', 'scandinavian'] }
    ]},
    { name: 'Asia', note: 'where · highest peak', items: [
      { a: 'Himalayas', hint: 'Nepal, India, China and more · Mount Everest', alias: ['himalaya', 'the himalayas', 'himalayan mountains', 'himalayan'] },
      { a: 'Karakoram', hint: 'Pakistan, China, India · K2', alias: ['karakorum', 'karakoram range'] },
      { a: 'Hindu Kush', hint: 'Afghanistan and Pakistan · Tirich Mir', alias: ['hindu kush mountains'] }
    ]},
    { name: 'Africa', note: 'where · highest peak', items: [
      { a: 'Atlas Mountains', hint: 'Morocco to Tunisia · Toubkal', alias: ['atlas', 'the atlas'] },
      { a: 'Drakensberg', hint: 'South Africa and Lesotho · Thabana Ntlenyana', alias: ['drakensberg mountains', 'dragon mountains'] }
    ]},
    { name: 'Oceania and Antarctica', note: 'where · highest peak', items: [
      { a: 'Great Dividing Range', hint: 'Eastern Australia · Mount Kosciuszko', alias: ['great divide', 'australian alps'] },
      { a: 'Southern Alps', hint: 'New Zealand · Aoraki / Mount Cook', alias: ['new zealand alps'] },
      { a: 'Transantarctic Mountains', hint: 'Antarctica · Mount Kirkpatrick', alias: ['transantarctic'] }
    ]}
  ],
  nope: {
    smokymountains: 'Part of the Appalachians. Name the whole range.',
    greatsmokymountains: 'Part of the Appalachians. Name the whole range.',
    smokies: 'Part of the Appalachians. Name the whole range.',
    blueridge: 'Part of the Appalachians. Name the whole range.',
    blueridgemountains: 'Part of the Appalachians. Name the whole range.',
    kilimanjaro: 'A lone volcano, not a range.',
    everest: 'That is the peak. Which range is it in?',
    mounteverest: 'That is the peak. Which range is it in?'
  }
},
{
  // Steven's list, 2026-12-08. Wikipedia "List of lakes by area", top 20 in
  // page order (the Caspian counts there; Lake Vostok is under the Antarctic
  // ice). Areas converted from km2 and rounded to the nearest 100 sq mi.
  slug: 'largest-lakes',
  created: '2026-12-08T17:00:00-06:00',
  title: 'Largest Lakes in the World',
  sub: 'The top 20 by area',
  blurb: 'Name the 20 largest lakes on Earth. The clue is where each one is and how big it is.',
  category: 'Geography',
  tags: ['World'],
  icon: '🌊',
  match: 'full',
  mode: 'timed',
  time: 360,
  cols: 'single',
  groups: [
    { name: 'By surface area', note: 'where · area', items: [
      { a: 'Caspian Sea', hint: 'Iran, Kazakhstan, Russia + 2 more · 150,200 sq mi', alias: ['caspian'] },
      { a: 'Lake Superior', hint: 'Canada, US · 31,700 sq mi', alias: ['superior'] },
      { a: 'Lake Victoria', hint: 'Tanzania, Uganda, Kenya · 23,100 sq mi', alias: ['victoria'] },
      { a: 'Lake Huron', hint: 'Canada, US · 23,000 sq mi', alias: ['huron'] },
      { a: 'Lake Michigan', hint: 'US only · 22,300 sq mi', alias: ['michigan'] },
      { a: 'Lake Tanganyika', hint: 'Tanzania, DR Congo, Burundi, Zambia · 12,700 sq mi', alias: ['tanganyika'] },
      { a: 'Lake Baikal', hint: 'Russia (Siberia) · 12,200 sq mi', alias: ['baikal'] },
      { a: 'Great Bear Lake', hint: 'Canada (Northwest Territories) · 12,000 sq mi', alias: ['great bear'] },
      { a: 'Lake Malawi', hint: 'East Africa, 3 countries · 11,400 sq mi', alias: ['malawi', 'lake nyasa', 'nyasa'] },
      { a: 'Great Slave Lake', hint: 'Canada (Northwest Territories) · 10,500 sq mi', alias: ['great slave'] },
      { a: 'Lake Erie', hint: 'Canada, US · 9,900 sq mi', alias: ['erie'] },
      { a: 'Lake Winnipeg', hint: 'Canada (Manitoba) · 9,500 sq mi', alias: ['winnipeg'] },
      { a: 'Lake Ontario', hint: 'Canada, US · 7,300 sq mi', alias: ['ontario'] },
      { a: 'Lake Ladoga', hint: 'Russia, near St. Petersburg · 6,800 sq mi', alias: ['ladoga'] },
      { a: 'Lake Balkhash', hint: 'Kazakhstan · 6,300 sq mi', alias: ['balkhash', 'balkash'] },
      { a: 'Lake Vostok', hint: 'Under Antarctica’s ice · 4,800 sq mi', alias: ['vostok'] },
      { a: 'Lake Onega', hint: 'Russia · 3,700 sq mi', alias: ['onega'] },
      { a: 'Lake Titicaca', hint: 'Peru, Bolivia · 3,200 sq mi', alias: ['titicaca'] },
      { a: 'Lake Nicaragua', hint: 'Central America · 3,200 sq mi', alias: ['nicaragua', 'cocibolca'] },
      { a: 'Lake Athabasca', hint: 'Canada (Alberta, Saskatchewan) · 3,000 sq mi', alias: ['athabasca'] }
    ]}
  ],
  nope: {
    greatsaltlake: 'Famous, but far too small for the top 20.',
    laketahoe: 'Beautiful, but far too small for the top 20.',
    tahoe: 'Beautiful, but far too small for the top 20.',
    deadsea: 'Famous, but far too small for the top 20.',
    aralsea: 'It was once 4th largest, but it has mostly dried up.',
    lakeokeechobee: 'Biggest in Florida, but far too small for the top 20.',
    okeechobee: 'Biggest in Florida, but far too small for the top 20.'
  }
},
{
  // Steven's list, 2026-12-08. Wikipedia "List of countries by GDP (nominal)",
  // IMF column (2026 projections, October 2025 World Economic Outlook, page
  // read 2026-12-08). Re-pull when the IMF updates (April and October).
  slug: 'biggest-economies',
  created: '2026-12-08T17:00:00-06:00',
  title: 'Biggest Economies in the World',
  sub: 'Top 20 countries by GDP',
  blurb: 'Name the 20 countries with the biggest economies, by the IMF’s 2026 GDP figures. The clue is each one’s GDP.',
  category: 'Geography',
  tags: ['World'],
  icon: '💰',
  match: 'full',
  mode: 'timed',
  time: 300,
  cols: 'two',
  groups: [
    { name: 'Nominal GDP, 2026', note: 'GDP', items: [
      { a: 'United States', hint: '$32.64 trillion', alias: ['usa', 'us', 'america', 'united states of america'] },
      { a: 'China', hint: '$21.55 trillion', alias: ['prc'] },
      { a: 'Germany', hint: '$5.47 trillion' },
      { a: 'Japan', hint: '$4.34 trillion' },
      { a: 'United Kingdom', hint: '$4.27 trillion', alias: ['uk', 'britain', 'great britain', 'england'] },
      { a: 'India', hint: '$4.06 trillion' },
      { a: 'France', hint: '$3.55 trillion' },
      { a: 'Russia', hint: '$2.86 trillion' },
      { a: 'Italy', hint: '$2.70 trillion' },
      { a: 'Brazil', hint: '$2.65 trillion' },
      { a: 'Canada', hint: '$2.49 trillion' },
      { a: 'South Korea', hint: '$2.25 trillion', alias: ['korea'] },
      { a: 'Mexico', hint: '$2.18 trillion' },
      { a: 'Australia', hint: '$2.11 trillion' },
      { a: 'Spain', hint: '$2.09 trillion' },
      { a: 'Turkey', hint: '$1.82 trillion', alias: ['turkiye'] },
      { a: 'Indonesia', hint: '$1.48 trillion' },
      { a: 'Netherlands', hint: '$1.42 trillion', alias: ['holland', 'the netherlands'] },
      { a: 'Saudi Arabia', hint: '$1.34 trillion', alias: ['saudi'] },
      { a: 'Switzerland', hint: '$1.14 trillion' }
    ]}
  ],
  nope: {
    poland: 'So close. Poland is 21st.',
    taiwan: 'Just outside, at 22nd.',
    belgium: 'Not quite. Belgium is 23rd.',
    europeanunion: 'Not a country.',
    eu: 'Not a country.'
  }
},
{
  // Steven's list, 2026-12-08. Wikipedia "List of largest empires" (peak land
  // area and year, mostly Taagepera). A pick of the 24 famous ones, not the
  // strict top 24 (which is full of steppe khaganates). Largest first.
  slug: 'great-empires',
  created: '2026-12-08T17:00:00-06:00',
  title: 'Great Empires and Dynasties',
  sub: 'From the British Empire to the Aztecs',
  blurb: 'Name 24 of history’s great empires and dynasties, biggest first. The clue is each one’s size at its peak and when.',
  category: 'History',
  tags: ['World History'],
  icon: '👑',
  match: 'full',
  mode: 'timed',
  time: 420,
  cols: 'two',
  groups: [
    { name: 'Largest first', note: 'peak size · year', items: [
      { a: 'British Empire', hint: '13.7M sq mi · 1920', alias: ['british', 'britain', 'uk'] },
      { a: 'Mongol Empire', hint: '9.3M sq mi · 1270', alias: ['mongol', 'mongols', 'mongolian empire'] },
      { a: 'Russian Empire', hint: '8.8M sq mi · 1895', alias: ['russian', 'russia', 'tsarist russia'] },
      { a: 'Qing Dynasty', hint: '5.7M sq mi · 1790', alias: ['qing', 'ching', 'manchu'] },
      { a: 'Spanish Empire', hint: '5.3M sq mi · 1810', alias: ['spanish', 'spain'] },
      { a: 'French Colonial Empire', hint: '4.4M sq mi · 1920', alias: ['french', 'france', 'french empire'] },
      { a: 'Empire of Japan', hint: '2.9M sq mi · 1942', alias: ['japanese empire', 'japan', 'japanese', 'imperial japan'] },
      { a: 'Ming Dynasty', hint: '2.5M sq mi · 1450', alias: ['ming'] },
      { a: 'Han Dynasty', hint: '2.5M sq mi · AD 100', alias: ['han'] },
      { a: 'Persian Empire', hint: '2.1M sq mi · 500 BC', alias: ['persian', 'persia', 'achaemenid', 'achaemenid empire'] },
      { a: 'Portuguese Empire', hint: '2.1M sq mi · 1820', alias: ['portuguese', 'portugal'] },
      { a: 'Tang Dynasty', hint: '2.1M sq mi · AD 715', alias: ['tang'] },
      { a: 'Macedonian Empire', hint: '2.0M sq mi · 323 BC', alias: ['macedonian', 'macedonia', 'alexander the great', 'alexander', 'alexanders empire', 'empire of alexander the great'] },
      { a: 'Ottoman Empire', hint: '2.0M sq mi · 1683', alias: ['ottoman', 'ottomans', 'ottoman turks'] },
      { a: 'Roman Empire', hint: '1.9M sq mi · AD 117', alias: ['roman', 'romans', 'rome', 'ancient rome'] },
      { a: 'Mughal Empire', hint: '1.5M sq mi · 1690', alias: ['mughal', 'mughals', 'mogul', 'mogul empire'] },
      { a: 'Byzantine Empire', hint: '1.0M sq mi · AD 555', alias: ['byzantine', 'byzantium', 'eastern roman empire'] },
      { a: 'Inca Empire', hint: '770,000 sq mi · 1527', alias: ['inca', 'incas', 'incan', 'incan empire'] },
      { a: 'Mali Empire', hint: '420,000 sq mi · 1380', alias: ['mali'] },
      { a: 'Holy Roman Empire', hint: '390,000 sq mi · 1050', alias: ['holy roman', 'hre'] },
      { a: 'Egyptian Empire', hint: '390,000 sq mi · 1450 BC', alias: ['egypt', 'egyptian', 'ancient egypt', 'new kingdom', 'new kingdom of egypt'] },
      { a: 'Babylonian Empire', hint: '190,000 sq mi · 562 BC', alias: ['babylon', 'babylonian', 'babylonians', 'neo babylonian empire'] },
      { a: 'Carthage', hint: '120,000 sq mi · 220 BC', alias: ['carthaginian', 'carthaginians', 'carthaginian empire'] },
      { a: 'Aztec Empire', hint: '80,000 sq mi · 1520', alias: ['aztec', 'aztecs'] }
    ]}
  ],
  nope: {
    greece: 'Ancient Greece was city-states. Try the empire Alexander built.',
    ancientgreece: 'Ancient Greece was city-states. Try the empire Alexander built.',
    vikings: 'Raiders and settlers, but not one empire.',
    viking: 'Raiders and settlers, but not one empire.',
    sovietunion: 'A country, not an empire, on this list.',
    ussr: 'A country, not an empire, on this list.',
    nazigermany: 'Not on this board.',
    maya: 'Mayan city-states never formed one empire.',
    mayan: 'Mayan city-states never formed one empire.'
  }
},
{
  // Steven's list, 2026-12-08 ("top animals eaten for food annually"). FAOSTAT
  // Production (QCL bulk download, read 2026-12-08), World, 2024, element
  // "Producing Animals/Slaughtered". Land animals only: FAO counts fish by
  // weight, not by head. "Other domestic rodents" are mostly guinea pigs.
  slug: 'animals-eaten',
  created: '2026-12-08T17:00:00-06:00',
  title: 'Animals Eaten Most Around the World',
  sub: 'Ranked by how many are eaten each year',
  blurb: 'Name the 14 land animals the world eats the most, ranked by how many are slaughtered for meat each year (UN FAO, 2024).',
  category: 'Food & Drink',
  tags: ['World'],
  icon: '🍗',
  match: 'full',
  mode: 'timed',
  time: 180,
  cols: 'two',
  groups: [
    { name: 'Per year, worldwide', note: 'how many', items: [
      { a: 'Chickens', hint: '78.5 billion', alias: ['chicken', 'hen', 'hens', 'broiler', 'broilers'] },
      { a: 'Ducks', hint: '4.2 billion', alias: ['duck'] },
      { a: 'Pigs', hint: '1.5 billion', alias: ['pig', 'pork', 'hog', 'hogs', 'swine'] },
      { a: 'Geese', hint: '803 million', alias: ['goose'] },
      { a: 'Sheep', hint: '704 million', alias: ['lamb', 'lambs', 'mutton'] },
      { a: 'Rabbits', hint: '604 million', alias: ['rabbit', 'hare', 'hares', 'bunny', 'bunnies'] },
      { a: 'Goats', hint: '564 million', alias: ['goat'] },
      { a: 'Turkeys', hint: '504 million', alias: ['turkey'] },
      { a: 'Cattle', hint: '305 million', alias: ['cow', 'cows', 'beef', 'steer', 'steers', 'bull', 'bulls'] },
      { a: 'Guinea Pigs', hint: '69 million', alias: ['guinea pig', 'cuy', 'rodent', 'rodents', 'cavy'] },
      { a: 'Pigeons', hint: '49 million', alias: ['pigeon', 'squab', 'dove', 'doves'] },
      { a: 'Buffalo', hint: '29 million', alias: ['water buffalo', 'buffaloes', 'buffalos'] },
      { a: 'Horses', hint: '4.5 million', alias: ['horse', 'horsemeat'] },
      { a: 'Camels', hint: '3.1 million', alias: ['camel'] }
    ]}
  ],
  nope: {
    fish: 'The UN counts fish by weight, not by head, so they are off this board.',
    shrimp: 'The UN counts seafood by weight, not by head, so it is off this board.',
    poultry: 'Be specific. Which bird?',
    bison: 'Close. These are water buffalo.',
    deer: 'Mostly hunted, not farmed, so not counted here.',
    venison: 'Mostly hunted, not farmed, so not counted here.'
  }
},
{
  // Steven's idea, 2026-12-08 ("most popular board games all time"). There is
  // no Wikipedia best-sellers list, so this is the household classics plus the
  // modern hits, with years from each game's Wikipedia article (Scrabble = the
  // 1948 trademark, Battleship = the 1967 plastic board, Life = the 1960
  // remake of 1860's original). Card and dice games get `nope` replies.
  slug: 'board-games',
  created: '2026-12-08T19:45:00-06:00',
  title: 'Most Popular Board Games',
  sub: 'The classics everyone has played',
  blurb: 'Name 34 of the most popular board games ever, from Monopoly to Catan. The clue is the year it came out and how you play.',
  category: 'Games',
  tags: ['Board Games'],
  match: 'full',
  mode: 'timed',
  time: 480,
  cols: 'two',
  groups: [
    { name: '1930s to 1950s', note: 'year · how you play', items: [
      { a: 'Sorry!', hint: '1934 · Bump rivals back to start, then apologize', alias: ['sorry'] },
      { a: 'Monopoly', hint: '1935 · Buy property, collect rent, pass Go' },
      { a: 'Stratego', hint: '1946 · Capture the flag with hidden ranks' },
      { a: 'Scrabble', hint: '1948 · Letter tiles and triple word scores' },
      { a: 'Clue', hint: '1949 · Who did it, in which room, with what weapon', alias: ['cluedo'] },
      { a: 'Candy Land', hint: '1949 · Follow the colors to the castle', alias: ['candyland'] },
      { a: 'Risk', hint: '1957 · Conquer the world, 42 territories at a time' }
    ]},
    { name: '1960s and 1970s', note: 'year · how you play', items: [
      { a: 'The Game of Life', hint: '1960 · Spin, fill your car with pegs, retire', alias: ['life', 'game of life'] },
      { a: 'Mouse Trap', hint: '1963 · Build a Rube Goldberg contraption', alias: ['mousetrap'] },
      { a: 'Operation', hint: '1965 · Tweezers, a buzzer and a red nose' },
      { a: 'Trouble', hint: '1965 · Press the Pop-O-Matic dice bubble' },
      { a: 'Twister', hint: '1966 · Right hand red, left foot green' },
      { a: 'Battleship', hint: '1967 · Call your shots: B-4!', alias: ['battleships'] },
      { a: 'Mastermind', hint: '1970 · Crack the hidden color code', alias: ['master mind'] },
      { a: 'Boggle', hint: '1973 · Shake the letter cubes, find words fast' },
      { a: 'Connect Four', hint: '1974 · Drop discs into a standing grid', alias: ['connect 4'] },
      { a: 'Hungry Hungry Hippos', hint: '1978 · Slam the lever, gobble the marbles', alias: ['hungry hippos', 'hippos'] },
      { a: 'Guess Who?', hint: '1979 · Does your person wear glasses?', alias: ['guess who'] }
    ]},
    { name: '1980s and later', note: 'year · how you play', items: [
      { a: 'Trivial Pursuit', hint: '1981 · Answer questions, fill your pie with wedges' },
      { a: 'Jenga', hint: '1983 · Pull a block without toppling the tower' },
      { a: 'Pictionary', hint: '1985 · Draw it before the timer runs out' },
      { a: 'Taboo', hint: '1989 · Describe it without the forbidden words' },
      { a: 'Catan', hint: '1995 · Trade wood for sheep, build roads', alias: ['settlers of catan', 'settlers', 'the settlers of catan'] },
      { a: 'Cranium', hint: '1998 · Sculpt, hum, draw and spell, all in one box' },
      { a: 'Carcassonne', hint: '2000 · Lay tiles to build a medieval city', alias: ['carcasonne'] },
      { a: 'Ticket to Ride', hint: '2004 · Claim train routes across the map' },
      { a: 'Pandemic', hint: '2008 · Work together to cure four diseases' }
    ]},
    { name: 'Older than your grandparents', note: 'from · how you play', items: [
      { a: 'Chess', hint: 'Modern rules from the 1400s · Checkmate the king' },
      { a: 'Checkers', hint: 'Ancient · Jump pieces, get crowned', alias: ['draughts'] },
      { a: 'Backgammon', hint: 'Ancient · Race your pieces home with two dice' },
      { a: 'Go', hint: 'China, by 548 BC · Surround territory with black and white stones', alias: ['weiqi', 'baduk'] },
      { a: 'Mancala', hint: 'Ancient · Sow stones around the pits' },
      { a: 'Snakes and Ladders', hint: 'Ancient India · Climb up, slide down', alias: ['chutes and ladders', 'snakes and ladders', 'snakes & ladders', 'chutes & ladders'] },
      { a: 'Othello', hint: '1883 as Reversi · Flip discs from black to white', alias: ['reversi'] }
    ]}
  ],
  nope: {
    uno: 'A card game, not a board game.',
    phase10: 'A card game, not a board game.',
    skipbo: 'A card game, not a board game.',
    applestoapples: 'A card game, not a board game.',
    cardsagainsthumanity: 'A card game, not a board game.',
    explodingkittens: 'A card game, not a board game.',
    codenames: 'A card game, not on this board.',
    yahtzee: 'A dice game. No board.',
    dominoes: 'Tiles, but no board.',
    poker: 'A card game, not a board game.',
    parcheesi: 'A classic, but not on this board.',
    ludo: 'A classic, but not on this board. Its American cousin Sorry! is.',
    chinesecheckers: 'A classic, but not on this board.',
    chutes: 'Keep going. What goes with the chutes?',
    snakes: 'Keep going. What goes with the snakes?'
  }
},
{
  slug: 'us-presidents',
  created: '2026-11-18T10:12:18-06:00',
  title: 'US Presidents',
  sub: 'All 47 presidencies, in order',
  blurb: 'Name every president from Washington to today. The years in office are your clue. Two men served twice, non-consecutively.',
  category: 'History',
  tags: ['Presidents', 'All-Time'],
  mode: 'timed',
  time: 600,
  cols: 'multi',
  groups: [
    { name: 'The founders and the frontier', note: '1789–1850', items: [
      { a: 'George Washington', rk: '1', hint: '1789–1797' },
      { a: 'John Adams', rk: '2', hint: '1797–1801' },
      { a: 'Thomas Jefferson', rk: '3', hint: '1801–1809' },
      { a: 'James Madison', rk: '4', hint: '1809–1817' },
      { a: 'James Monroe', rk: '5', hint: '1817–1825' },
      { a: 'John Quincy Adams', rk: '6', hint: '1825–1829', alias: ['jqa'] },
      { a: 'Andrew Jackson', rk: '7', hint: '1829–1837', alias: ['old hickory'] },
      { a: 'Martin Van Buren', rk: '8', hint: '1837–1841', alias: ['vanburen'] },
      { a: 'William Henry Harrison', rk: '9', hint: '1841', alias: ['tippecanoe'] },
      { a: 'John Tyler', rk: '10', hint: '1841–1845' },
      { a: 'James K. Polk', rk: '11', hint: '1845–1849', alias: ['james polk'] },
      { a: 'Zachary Taylor', rk: '12', hint: '1849–1850' }
    ]},
    { name: 'Civil War and the Gilded Age', note: '1850–1897', items: [
      { a: 'Millard Fillmore', rk: '13', hint: '1850–1853' },
      { a: 'Franklin Pierce', rk: '14', hint: '1853–1857' },
      { a: 'James Buchanan', rk: '15', hint: '1857–1861' },
      { a: 'Abraham Lincoln', rk: '16', hint: '1861–1865', alias: ['abe','abe lincoln','honest abe'] },
      { a: 'Andrew Johnson', rk: '17', hint: '1865–1869' },
      { a: 'Ulysses S. Grant', rk: '18', hint: '1869–1877', alias: ['ulysses grant'] },
      { a: 'Rutherford B. Hayes', rk: '19', hint: '1877–1881', alias: ['rutherford hayes'] },
      { a: 'James A. Garfield', rk: '20', hint: '1881', alias: ['james garfield'] },
      { a: 'Chester A. Arthur', rk: '21', hint: '1881–1885', alias: ['chester arthur'] },
      { a: 'Grover Cleveland', rk: '22', hint: '1885–1889' },
      { a: 'Benjamin Harrison', rk: '23', hint: '1889–1893' },
      { a: 'Grover Cleveland', rk: '24', hint: '1893–1897' }
    ]},
    { name: 'World wars and the American century', note: '1897–1969', items: [
      { a: 'William McKinley', rk: '25', hint: '1897–1901', alias: ['mckinly','mckinnley'] },
      { a: 'Theodore Roosevelt', rk: '26', hint: '1901–1909', alias: ['teddy','teddy roosevelt','tr'] },
      { a: 'William Howard Taft', rk: '27', hint: '1909–1913', alias: ['william taft'] },
      { a: 'Woodrow Wilson', rk: '28', hint: '1913–1921' },
      { a: 'Warren G. Harding', rk: '29', hint: '1921–1923', alias: ['warren harding'] },
      { a: 'Calvin Coolidge', rk: '30', hint: '1923–1929', alias: ['silent cal','cal coolidge'] },
      { a: 'Herbert Hoover', rk: '31', hint: '1929–1933' },
      { a: 'Franklin D. Roosevelt', rk: '32', hint: '1933–1945', alias: ['fdr','franklin roosevelt','franklin delano roosevelt'] },
      { a: 'Harry S. Truman', rk: '33', hint: '1945–1953', alias: ['harry truman'] },
      { a: 'Dwight D. Eisenhower', rk: '34', hint: '1953–1961', alias: ['ike','dwight eisenhower','eisenhour'] },
      { a: 'John F. Kennedy', rk: '35', hint: '1961–1963', alias: ['jfk','john kennedy'] },
      { a: 'Lyndon B. Johnson', rk: '36', hint: '1963–1969', alias: ['lbj','lyndon johnson'] }
    ]},
    { name: 'Modern era', note: '1969–now', items: [
      { a: 'Richard Nixon', rk: '37', hint: '1969–1974', alias: ['tricky dick'] },
      { a: 'Gerald Ford', rk: '38', hint: '1974–1977', alias: ['jerry ford'] },
      { a: 'Jimmy Carter', rk: '39', hint: '1977–1981', alias: ['james carter'] },
      { a: 'Ronald Reagan', rk: '40', hint: '1981–1989', alias: ['the gipper','reagen'] },
      { a: 'George H. W. Bush', rk: '41', hint: '1989–1993', alias: ['george hw bush','bush 41','bush sr','george bush sr','poppy bush'] },
      { a: 'Bill Clinton', rk: '42', hint: '1993–2001', alias: ['william clinton'] },
      { a: 'George W. Bush', rk: '43', hint: '2001–2009', alias: ['dubya','bush 43','bush jr','george bush jr'] },
      { a: 'Barack Obama', rk: '44', hint: '2009–2017', alias: ['barak obama','obama'] },
      { a: 'Donald Trump', rk: '45', hint: '2017–2021', alias: ['the donald'] },
      { a: 'Joe Biden', rk: '46', hint: '2021–2025', alias: ['joseph biden'] },
      { a: 'Donald Trump', rk: '47', hint: '2025–present', alias: ['the donald'] }
    ]}
  ]
},

{
  slug: 'us-states',
  created: '2026-11-18T10:57:45-06:00',
  title: 'US States',
  sub: 'Name all 50',
  blurb: 'Every state, A to Z. No clues, just 50 blanks.',
  category: 'Geography',
  tags: ['US States'],
  match: 'full',
  mode: 'timed',
  time: 600,
  cols: 'four',      // four columns on desktop so 50 blanks aren't one long strip
  nope: {
    puertorico: 'A territory, not a state.',
    guam: 'A territory, not a state.',
    dc: 'Not a state.',
    washingtondc: 'Not a state.',
    districtofcolumbia: 'Not a state.'
  },
  groups: [
    { name: '1 to 13', items: [
      { a: 'Alabama', rk: '1' },
      { a: 'Alaska', rk: '2' },
      { a: 'Arizona', rk: '3' },
      { a: 'Arkansas', rk: '4' },
      { a: 'California', rk: '5' },
      { a: 'Colorado', rk: '6' },
      { a: 'Connecticut', rk: '7' },
      { a: 'Delaware', rk: '8' },
      { a: 'Florida', rk: '9' },
      { a: 'Georgia', rk: '10' },
      { a: 'Hawaii', rk: '11', alias: ['hawai','hawii'] },
      { a: 'Idaho', rk: '12' },
      { a: 'Illinois', rk: '13' }
    ]},
    { name: '14 to 25', items: [
      { a: 'Indiana', rk: '14' },
      { a: 'Iowa', rk: '15' },
      { a: 'Kansas', rk: '16' },
      { a: 'Kentucky', rk: '17' },
      { a: 'Louisiana', rk: '18' },
      { a: 'Maine', rk: '19' },
      { a: 'Maryland', rk: '20' },
      { a: 'Massachusetts', rk: '21' },
      { a: 'Michigan', rk: '22' },
      { a: 'Minnesota', rk: '23' },
      { a: 'Mississippi', rk: '24' },
      { a: 'Missouri', rk: '25' }
    ]},
    { name: '26 to 38', items: [
      { a: 'Montana', rk: '26' },
      { a: 'Nebraska', rk: '27' },
      { a: 'Nevada', rk: '28' },
      { a: 'New Hampshire', rk: '29' },
      { a: 'New Jersey', rk: '30' },
      { a: 'New Mexico', rk: '31' },
      { a: 'New York', rk: '32' },
      { a: 'North Carolina', rk: '33' },
      { a: 'North Dakota', rk: '34' },
      { a: 'Ohio', rk: '35' },
      { a: 'Oklahoma', rk: '36' },
      { a: 'Oregon', rk: '37' },
      { a: 'Pennsylvania', rk: '38' }
    ]},
    { name: '39 to 50', items: [
      { a: 'Rhode Island', rk: '39' },
      { a: 'South Carolina', rk: '40' },
      { a: 'South Dakota', rk: '41' },
      { a: 'Tennessee', rk: '42' },
      { a: 'Texas', rk: '43' },
      { a: 'Utah', rk: '44' },
      { a: 'Vermont', rk: '45' },
      { a: 'Virginia', rk: '46' },
      { a: 'Washington', rk: '47' },
      { a: 'West Virginia', rk: '48' },
      { a: 'Wisconsin', rk: '49' },
      { a: 'Wyoming', rk: '50' }
    ]}
  ]
},

{
  slug: 'us-state-capitals',
  created: '2026-11-18T10:14:21-06:00',
  title: 'US State Capitals',
  sub: 'All 50, state by state',
  blurb: 'Name the capital of every state. The state is your clue. Careful: the biggest city is usually not the answer.',
  category: 'Geography',
  tags: ['US States'],
  match: 'full',
  mode: 'timed',
  time: 480,
  cols: 'multi',
  nope: {
    losangeles: 'Big city, but not the capital.',
    sanfrancisco: 'Big city, but not the capital.',
    sandiego: 'Big city, but not the capital.',
    sanjose: 'Big city, but not the capital.',
    newyork: 'Big city, but not the capital.',
    newyorkcity: 'Big city, but not the capital.',
    nyc: 'Big city, but not the capital.',
    chicago: 'Big city, but not the capital.',
    houston: 'Big city, but not the capital.',
    dallas: 'Big city, but not the capital.',
    sanantonio: 'Big city, but not the capital.',
    philadelphia: 'Big city, but not the capital.',
    philly: 'Big city, but not the capital.',
    pittsburgh: 'Big city, but not the capital.',
    miami: 'Big city, but not the capital.',
    jacksonville: 'Big city, but not the capital.',
    tampa: 'Big city, but not the capital.',
    orlando: 'Big city, but not the capital.',
    seattle: 'Big city, but not the capital.',
    spokane: 'Big city, but not the capital.',
    lasvegas: 'Big city, but not the capital.',
    vegas: 'Big city, but not the capital.',
    detroit: 'Big city, but not the capital.',
    portland: 'Big city, but not the capital.',
    louisville: 'Big city, but not the capital.',
    lexington: 'Big city, but not the capital.',
    neworleans: 'Big city, but not the capital.',
    kansascity: 'Big city, but not the capital.',
    stlouis: 'Big city, but not the capital.',
    milwaukee: 'Big city, but not the capital.',
    baltimore: 'Big city, but not the capital.',
    burlington: 'Big city, but not the capital.',
    wilmington: 'Big city, but not the capital.',
    anchorage: 'Big city, but not the capital.',
    birmingham: 'Big city, but not the capital.',
    memphis: 'Big city, but not the capital.',
    charlotte: 'Big city, but not the capital.',
    omaha: 'Big city, but not the capital.',
    wichita: 'Big city, but not the capital.',
    albuquerque: 'Big city, but not the capital.',
    tucson: 'Big city, but not the capital.',
    siouxfalls: 'Big city, but not the capital.',
    fargo: 'Big city, but not the capital.',
    billings: 'Big city, but not the capital.',
    cleveland: 'Big city, but not the capital.',
    cincinnati: 'Big city, but not the capital.',
    minneapolis: 'Big city, but not the capital.',
    newark: 'Big city, but not the capital.',
    manchester: 'Big city, but not the capital.',
    boulder: 'Big city, but not the capital.',
    chattanooga: 'Big city, but not the capital.',
    savannah: 'Big city, but not the capital.',
    tulsa: 'Big city, but not the capital.',
    provo: 'Big city, but not the capital.',
    reno: 'Big city, but not the capital.',
    washingtondc: 'That one is the nation\'s capital. Washington State has its own.',
    dc: 'That one is the nation\'s capital. Washington State has its own.'
  },
  groups: [
    { name: 'Northeast', note: '9 states', items: [
      { a: 'Hartford', hint: 'Connecticut' },
      { a: 'Augusta', hint: 'Maine' },
      { a: 'Boston', hint: 'Massachusetts' },
      { a: 'Concord', hint: 'New Hampshire' },
      { a: 'Trenton', hint: 'New Jersey' },
      { a: 'Albany', hint: 'New York' },
      { a: 'Harrisburg', hint: 'Pennsylvania', alias: ['harrisberg'] },
      { a: 'Providence', hint: 'Rhode Island' },
      { a: 'Montpelier', hint: 'Vermont', alias: ['montpellier'] }
    ]},
    { name: 'Midwest', note: '12 states', items: [
      { a: 'Springfield', hint: 'Illinois' },
      { a: 'Indianapolis', hint: 'Indiana', alias: ['indy'] },
      { a: 'Des Moines', hint: 'Iowa', alias: ['des moine','desmoines'] },
      { a: 'Topeka', hint: 'Kansas' },
      { a: 'Lansing', hint: 'Michigan' },
      { a: 'Saint Paul', hint: 'Minnesota', alias: ['st paul','st. paul'] },
      { a: 'Jefferson City', hint: 'Missouri', alias: ['jefferson'] },
      { a: 'Lincoln', hint: 'Nebraska' },
      { a: 'Bismarck', hint: 'North Dakota', alias: ['bismark'] },
      { a: 'Columbus', hint: 'Ohio' },
      { a: 'Pierre', hint: 'South Dakota', alias: ['peer'] },
      { a: 'Madison', hint: 'Wisconsin' }
    ]},
    { name: 'South', note: '16 states', items: [
      { a: 'Montgomery', hint: 'Alabama' },
      { a: 'Little Rock', hint: 'Arkansas' },
      { a: 'Dover', hint: 'Delaware' },
      { a: 'Tallahassee', hint: 'Florida', alias: ['talahassee','tallahasee'] },
      { a: 'Atlanta', hint: 'Georgia', alias: ['hotlanta'] },
      { a: 'Frankfort', hint: 'Kentucky', alias: ['frankfurt'] },
      { a: 'Baton Rouge', hint: 'Louisiana' },
      { a: 'Annapolis', hint: 'Maryland' },
      { a: 'Jackson', hint: 'Mississippi' },
      { a: 'Raleigh', hint: 'North Carolina', alias: ['raleigh nc'] },
      { a: 'Oklahoma City', hint: 'Oklahoma', alias: ['okc','ok city'] },
      { a: 'Columbia', hint: 'South Carolina' },
      { a: 'Nashville', hint: 'Tennessee' },
      { a: 'Austin', hint: 'Texas' },
      { a: 'Richmond', hint: 'Virginia' },
      { a: 'Charleston', hint: 'West Virginia' }
    ]},
    { name: 'West', note: '13 states', items: [
      { a: 'Juneau', hint: 'Alaska' },
      { a: 'Phoenix', hint: 'Arizona' },
      { a: 'Sacramento', hint: 'California' },
      { a: 'Denver', hint: 'Colorado' },
      { a: 'Honolulu', hint: 'Hawaii' },
      { a: 'Boise', hint: 'Idaho' },
      { a: 'Helena', hint: 'Montana' },
      { a: 'Carson City', hint: 'Nevada', alias: ['carson'] },
      { a: 'Santa Fe', hint: 'New Mexico', alias: ['santafe'] },
      { a: 'Salem', hint: 'Oregon' },
      { a: 'Salt Lake City', hint: 'Utah', alias: ['salt lake','slc'] },
      { a: 'Olympia', hint: 'Washington' },
      { a: 'Cheyenne', hint: 'Wyoming', alias: ['cheyene'] }
    ]}
  ]
},

{
  slug: 'nfl-career-passing-tds',
  created: '2026-11-21T16:36:20-06:00',
  title: 'NFL Career Passing TDs',
  sub: 'The top 25 of all time',
  blurb: 'The 25 quarterbacks with the most career passing touchdowns, regular season, through the Thursday game of Week 11, 2026. Touchdowns are your clue.',
  category: 'Sports',
  tags: ['NFL', 'Football', 'Career Leaders'],
  mode: 'timed',
  time: 360,
  cols: 'two',
  groups: [
    { name: 'Top 10', items: [
      { a: 'Tom Brady', rk: '1', hint: '649', alias: ['tb12', 'brady'] },
      { a: 'Drew Brees', rk: '2', hint: '571' },
      { a: 'Aaron Rodgers', rk: '3', hint: '542', alias: ['a-rod qb'] },
      { a: 'Peyton Manning', rk: '4', hint: '539' },
      { a: 'Brett Favre', rk: '5', hint: '508' },
      { a: 'Matthew Stafford', rk: '6', hint: '442', alias: ['matt stafford'] },
      { a: 'Philip Rivers', rk: '7', hint: '425', alias: ['phillip rivers'] },
      { a: 'Dan Marino', rk: '8', hint: '420' },
      { a: 'Ben Roethlisberger', rk: '9', hint: '418', alias: ['big ben'] },
      { a: 'Matt Ryan', rk: '10', hint: '381', alias: ['matty ice'] }
    ]},
    { name: '11 to 25', items: [
      { a: 'Eli Manning', rk: '11', hint: '366' },
      { a: 'Russell Wilson', rk: '12', hint: '353', alias: ['russ', 'dangeruss'] },
      { a: 'Fran Tarkenton', rk: '13', hint: '342' },
      { a: 'Kirk Cousins', rk: '14', hint: '320' },
      { a: 'John Elway', rk: '15', hint: '300' },
      { a: 'Carson Palmer', rk: '16', hint: '294' },
      { a: 'Warren Moon', rk: '17', hint: '291' },
      { a: 'Johnny Unitas', rk: '18', hint: '290', alias: ['johnny u'] },
      { a: 'Patrick Mahomes', rk: '19', hint: '286', alias: ['pat mahomes'] },
      { a: 'Vinny Testaverde', rk: '20', hint: '275' },
      { a: 'Jared Goff', rk: '21', hint: '274' },
      { a: 'Joe Montana', rk: '22', hint: '273', alias: ['joe cool'] },
      { a: 'Joe Flacco', rk: '23', hint: '272' },
      { a: 'Dak Prescott', rk: '24', hint: '264' },
      { a: 'Dave Krieg', rk: '25', hint: '261' }
    ]}
  ]
},
{
  // Sums of each player's regular-season yards in the 2000 through 2020 seasons only, from ESPN season-by-season stats (pulled 2026-11-28; mid-season trade "Totals" rows skipped).
  // So Peyton Manning's 1998–99 and Brady's 2021–22 don't count; checked against known career totals (Brees 80,358, Gore 16,000, Fitzgerald 17,492).
  slug: 'nfl-yardage-leaders-2000-2020',
  created: '2026-11-28T21:23:41-06:00',
  title: 'NFL Yardage Leaders: 2000–2020',
  sub: 'Top 5 in passing, rushing and receiving yards',
  blurb: 'The most regular-season yards from 2000 through 2020, counting only those 21 seasons (so Peyton Manning\'s first two years and Tom Brady\'s Tampa finale don\'t count). The yards are your clue. Last names count.',
  category: 'Sports',
  tags: ['NFL', 'Football', 'Career Leaders'],
  icon: '🏈',
  nope: {
    elimanning: 'Close! He\'s 6th.',
    mattryan: 'Close! He\'s 7th.',
    rodgers: '8th, so just outside.',
    aaronrodgers: '8th, so just outside.',
    marshawnlynch: 'Not top 5 in this span.',
    lynch: 'Not top 5 in this span.',
    edgerrinjames: '7th in this span (his 1999 doesn\'t count).',
    tonygonzalez: 'Close! He\'s 6th once his 1990s seasons are left out.',
    gonzalez: 'Close! He\'s 6th once his 1990s seasons are left out.',
    witten: 'Close! 7th.',
    jasonwitten: 'Close! 7th.',
    terrellowens: 'Not top 5 once his 1990s seasons are left out.',
    owens: 'Not top 5 once his 1990s seasons are left out.',
    randymoss: 'Not top 5 once his 1990s seasons are left out.',
    moss: 'Not top 5 once his 1990s seasons are left out.',
    jerryrice: 'Most of his yards came before 2000.',
    rice: 'Most of his yards came before 2000.',
    emmittsmith: 'Most of his yards came before 2000.'
  },
  mode: 'timed',
  time: 240,
  cols: 'multi',
  groups: [
    { name: 'Passing yards', note: '2000–2020', items: [
      { a: 'Drew Brees', rk: '1', hint: '80,358' },
      { a: 'Tom Brady', rk: '2', hint: '79,204', alias: ['tb12'] },
      { a: 'Peyton Manning', rk: '3', hint: '64,066', alias: ['peyton'] },
      { a: 'Philip Rivers', rk: '4', hint: '63,440', alias: ['phillip rivers'] },
      { a: 'Ben Roethlisberger', rk: '5', hint: '60,348', alias: ['big ben', 'roethlisburger', 'rothlisberger'] }
    ]},
    { name: 'Rushing yards', note: '2000–2020', items: [
      { a: 'Frank Gore', rk: '1', hint: '16,000' },
      { a: 'Adrian Peterson', rk: '2', hint: '14,820', alias: ['ap', 'all day'] },
      { a: 'LaDainian Tomlinson', rk: '3', hint: '13,684', alias: ['lt', 'ladanian tomlinson'] },
      { a: 'Steven Jackson', rk: '4', hint: '11,438', alias: ['stephen jackson', 'sjax'] },
      { a: 'LeSean McCoy', rk: '5', hint: '11,102', alias: ['shady', 'shady mccoy', 'mccoy'] }
    ]},
    { name: 'Receiving yards', note: '2000–2020', items: [
      { a: 'Larry Fitzgerald', rk: '1', hint: '17,492', alias: ['fitz'] },
      { a: 'Steve Smith Sr.', rk: '2', hint: '14,731', alias: ['steve smith'] },
      { a: 'Reggie Wayne', rk: '3', hint: '14,345' },
      { a: 'Andre Johnson', rk: '4', hint: '14,185', alias: ['dre johnson'] },
      { a: 'Anquan Boldin', rk: '5', hint: '13,779' }
    ]}
  ]
},

{
  slug: 'texans-all-time-leaders',
  created: '2026-11-21T16:36:20-06:00',
  title: 'Texans All-Time Leaders',
  sub: 'Top 5 in passing, rushing, receiving and sacks',
  blurb: 'The Houston Texans franchise leaders, through the Thursday win over the Colts in Week 11, 2026. The numbers are your clue.',
  category: 'Sports',
  tags: ['NFL', 'Football', 'Career Leaders'],
  mode: 'timed',
  time: 300,
  cols: 'four',
  groups: [
    { name: 'Passing yards', items: [
      { a: 'Matt Schaub', rk: '1', hint: '23,221' },
      { a: 'Deshaun Watson', rk: '2', hint: '14,539' },
      { a: 'C.J. Stroud', rk: '3', hint: '13,532', alias: ['cj stroud'] },
      { a: 'David Carr', rk: '4', hint: '13,391' },
      { a: 'Davis Mills', rk: '5', hint: '7,088' }
    ]},
    { name: 'Rushing yards', items: [
      { a: 'Arian Foster', rk: '1', hint: '6,472' },
      { a: 'Domanick Williams', rk: '2', hint: '3,195', alias: ['domanick davis'] },
      { a: 'Lamar Miller', rk: '3', hint: '2,934' },
      { a: 'Alfred Blue', rk: '4', hint: '2,407' },
      { a: 'Ben Tate', rk: '5', hint: '1,992' }
    ]},
    { name: 'Receiving yards', items: [
      { a: 'Andre Johnson', rk: '1', hint: '13,597', alias: ['dre'] },
      { a: 'DeAndre Hopkins', rk: '2', hint: '8,602', alias: ['nuk', 'd hop', 'dhop', 'deandre hopkins'] },
      { a: 'Nico Collins', rk: '3', hint: '4,883' },
      { a: 'Owen Daniels', rk: '4', hint: '4,617' },
      { a: 'Kevin Walter', rk: '5', hint: '4,083' }
    ]},
    { name: 'Sacks', items: [
      { a: 'J.J. Watt', rk: '1', hint: '101', alias: ['jj watt'] },
      { a: 'Whitney Mercilus', rk: '2', hint: '57' },
      { a: 'Mario Williams', rk: '3', hint: '53' },
      { a: 'Will Anderson Jr.', rk: '4', hint: '41.5', alias: ['will anderson'] },
      { a: 'Jadeveon Clowney', rk: '5', hint: '34.5', alias: ['clowney'] }
    ]}
  ]
},
{
  // Basketball-Reference, Houston Rockets career leaders (franchise totals incl. San Diego, 1967–71), read Nov 28 2026. Regular season only.
  slug: 'rockets-all-time-leaders',
  created: '2026-11-28T15:51:45-06:00',
  title: 'Rockets All-Time Leaders',
  sub: 'Top 5 in points, rebounds, assists, steals, blocks and 3s',
  blurb: 'The Houston Rockets franchise leaders (regular season, San Diego years included), as of late November 2026. The numbers are your clue. Last names count.',
  category: 'Sports',
  tags: ['NBA', 'Basketball', 'Career Leaders'],
  icon: '🚀',
  nope: {
    tmac: 'T-Mac was a star, but he\'s not in these top 5s.',
    mcgrady: 'T-Mac was a star, but he\'s not in these top 5s.',
    drexler: 'Clyde starred in Portland; he\'s not in these Rockets top 5s.',
    barkley: 'Not in these top 5s.',
    sengun: 'Rising fast, but not top 5 yet.'
  },
  mode: 'timed',
  time: 360,
  cols: 'multi',
  groups: [
    { name: 'Points', items: [
      { a: 'Hakeem Olajuwon', rk: '1', hint: '26,511', alias: ['hakeem', 'akeem', 'akeem olajuwon', 'the dream', 'dream'] },
      { a: 'James Harden', rk: '2', hint: '18,365', alias: ['the beard'] },
      { a: 'Calvin Murphy', rk: '3', hint: '17,949' },
      { a: 'Rudy Tomjanovich', rk: '4', hint: '13,383', alias: ['rudy t', 'rudy'] },
      { a: 'Elvin Hayes', rk: '5', hint: '11,762', alias: ['big e'] }
    ]},
    { name: 'Rebounds', items: [
      { a: 'Hakeem Olajuwon', rk: '1', hint: '13,382', alias: ['hakeem', 'akeem', 'akeem olajuwon', 'the dream', 'dream'] },
      { a: 'Elvin Hayes', rk: '2', hint: '6,974', alias: ['big e'] },
      { a: 'Moses Malone', rk: '3', hint: '6,959', alias: ['moses'] },
      { a: 'Rudy Tomjanovich', rk: '4', hint: '6,198', alias: ['rudy t', 'rudy'] },
      { a: 'Otis Thorpe', rk: '5', hint: '5,010' }
    ]},
    { name: 'Assists', items: [
      { a: 'James Harden', rk: '1', hint: '4,796', alias: ['the beard'] },
      { a: 'Calvin Murphy', rk: '2', hint: '4,402' },
      { a: 'Allen Leavell', rk: '3', hint: '3,339' },
      { a: 'Hakeem Olajuwon', rk: '4', hint: '2,992', alias: ['hakeem', 'akeem', 'akeem olajuwon', 'the dream', 'dream'] },
      { a: 'Mike Newlin', rk: '5', hint: '2,581' }
    ]},
    { name: 'Steals', items: [
      { a: 'Hakeem Olajuwon', rk: '1', hint: '2,088', alias: ['hakeem', 'akeem', 'akeem olajuwon', 'the dream', 'dream'] },
      { a: 'Calvin Murphy', rk: '2', hint: '1,165' },
      { a: 'James Harden', rk: '3', hint: '1,087', alias: ['the beard'] },
      { a: 'Allen Leavell', rk: '4', hint: '929' },
      { a: 'Robert Reid', rk: '5', hint: '881' }
    ]},
    { name: 'Blocks', items: [
      { a: 'Hakeem Olajuwon', rk: '1', hint: '3,740', alias: ['hakeem', 'akeem', 'akeem olajuwon', 'the dream', 'dream'] },
      { a: 'Yao Ming', rk: '2', hint: '920', alias: ['yao', 'ming'] },
      { a: 'Moses Malone', rk: '3', hint: '758', alias: ['moses'] },
      { a: 'Ralph Sampson', rk: '4', hint: '585' },
      { a: 'Clint Capela', rk: '5', hint: '558' }
    ]},
    { name: '3-pointers', items: [
      { a: 'James Harden', rk: '1', hint: '2,029', alias: ['the beard'] },
      { a: 'Eric Gordon', rk: '2', hint: '1,054', alias: ['eg'] },
      { a: 'Trevor Ariza', rk: '3', hint: '876' },
      { a: 'Jalen Green', rk: '4', hint: '779' },
      { a: 'Vernon Maxwell', rk: '5', hint: '730', alias: ['mad max'] }
    ]}
  ]
},
{
  // Wikipedia, "Texas A&M Aggies football statistical leaders" (career tables, from the 12th Man record book), read 2026-11-28.
  // Marcel Reed (7,119) is active; ESPN season stats agree (374 + 1,864 + 3,169 + 1,712 in 2026 so far).
  slug: 'texas-am-career-leaders',
  created: '2026-11-28T21:25:47-06:00',
  title: 'Texas A&M All-Time Leaders',
  sub: 'Top 5 in passing, rushing and receiving yards',
  blurb: 'Texas A&M\'s career leaders in passing, rushing and receiving yards, as of November 28, 2026 (Marcel Reed is still adding to his). The yards and years are your clue. Last names count.',
  category: 'Sports',
  tags: ['NCAA', 'Football', 'Career Leaders'],
  icon: '👍',
  nope: {
    mikeevans: 'Close! He\'s 6th in receiving.',
    evans: 'Close! He\'s 6th in receiving.',
    rodneythomas: 'Close! He\'s 6th in rushing.',
    thomas: 'Rodney Thomas? Close! He\'s 6th in rushing.',
    coreypullig: 'Close! He\'s 6th in passing.',
    pullig: 'Close! He\'s 6th in passing.',
    tannehill: 'Not top 5 in passing.',
    ryantannehill: 'Not top 5 in passing.',
    johnstallings: 'He was the coach!',
    bearbryant: 'He was the coach!',
    jimbofisher: 'He was the coach!',
    kevinsumlin: 'He was the coach!',
    johndavidcrow: 'A Heisman winner, but not top 5 in rushing yards.',
    crow: 'A Heisman winner, but not top 5 in rushing yards.'
  },
  mode: 'timed',
  time: 240,
  cols: 'multi',
  groups: [
    { name: 'Passing yards', note: 'career', items: [
      { a: 'Kellen Mond', rk: '1', hint: '9,661 · 2017–20' },
      { a: 'Jerrod Johnson', rk: '2', hint: '8,011 · 2007–10' },
      { a: 'Johnny Manziel', rk: '3', hint: '7,820 · 2012–13', alias: ['johnny football', 'johnny'] },
      { a: 'Marcel Reed', rk: '4', hint: '7,119 · 2023–26' },
      { a: 'Reggie McNeal', rk: '5', hint: '6,992 · 2002–05', alias: ['mcneal'] }
    ]},
    { name: 'Rushing yards', note: 'career', items: [
      { a: 'Darren Lewis', rk: '1', hint: '5,012 · 1987–90' },
      { a: 'Curtis Dickey', rk: '2', hint: '3,703 · 1976–79' },
      { a: 'Trayveon Williams', rk: '3', hint: '3,379 · 2016–18', alias: ['trayvon williams'] },
      { a: 'Cyrus Gray', rk: '4', hint: '3,298 · 2008–11' },
      { a: 'Greg Hill', rk: '5', hint: '3,262 · 1991–93' }
    ]},
    { name: 'Receiving yards', note: 'career', items: [
      { a: 'Ryan Swope', rk: '1', hint: '3,117 · 2009–12' },
      { a: 'Jeff Fuller', rk: '2', hint: '3,092 · 2008–11' },
      { a: 'Christian Kirk', rk: '3', hint: '2,856 · 2015–17' },
      { a: 'Josh Reynolds', rk: '4', hint: '2,788 · 2014–16' },
      { a: 'Terrence Murphy', rk: '5', hint: '2,600 · 2001–04', alias: ['terrance murphy'] }
    ]}
  ]
},

{
  slug: 'nfl-week1-qbs-2026',
  created: '2026-11-21T16:36:20-06:00',
  title: 'NFL Week 1 Starting QBs: 2026',
  sub: 'Every team\'s opening-day starter',
  blurb: 'The quarterback who took the first snap for every team in Week 1 of the 2026 season. The team is your clue. (Sam Darnold and Kyler Murray started but were hurt in the first quarter.)',
  category: 'Sports',
  tags: ['NFL', 'Football', 'This Season'],
  mode: 'timed',
  time: 300,
  cols: 'four',
  groups: [
    { name: 'AFC East', items: [
      { a: 'Josh Allen', hint: 'Bills' },
      { a: 'Malik Willis', hint: 'Dolphins' },
      { a: 'Drake Maye', hint: 'Patriots' },
      { a: 'Geno Smith', hint: 'Jets' }
    ]},
    { name: 'AFC North', items: [
      { a: 'Lamar Jackson', hint: 'Ravens' },
      { a: 'Joe Burrow', hint: 'Bengals' },
      { a: 'Deshaun Watson', hint: 'Browns' },
      { a: 'Aaron Rodgers', hint: 'Steelers' }
    ]},
    { name: 'AFC South', items: [
      { a: 'C.J. Stroud', hint: 'Texans', alias: ['cj stroud'] },
      { a: 'Daniel Jones', hint: 'Colts', alias: ['danny dimes'] },
      { a: 'Trevor Lawrence', hint: 'Jaguars' },
      { a: 'Cam Ward', hint: 'Titans' }
    ]},
    { name: 'AFC West', items: [
      { a: 'Bo Nix', hint: 'Broncos' },
      { a: 'Patrick Mahomes', hint: 'Chiefs', alias: ['pat mahomes'] },
      { a: 'Kirk Cousins', hint: 'Raiders' },
      { a: 'Justin Herbert', hint: 'Chargers' }
    ]},
    { name: 'NFC East', items: [
      { a: 'Dak Prescott', hint: 'Cowboys' },
      { a: 'Jaxson Dart', hint: 'Giants', alias: ['jackson dart'] },
      { a: 'Jalen Hurts', hint: 'Eagles' },
      { a: 'Jayden Daniels', hint: 'Commanders' }
    ]},
    { name: 'NFC North', items: [
      { a: 'Caleb Williams', hint: 'Bears' },
      { a: 'Jared Goff', hint: 'Lions' },
      { a: 'Jordan Love', hint: 'Packers' },
      { a: 'Kyler Murray', hint: 'Vikings' }
    ]},
    { name: 'NFC South', items: [
      { a: 'Cooper Rush', hint: 'Falcons' },
      { a: 'Bryce Young', hint: 'Panthers' },
      { a: 'Tyler Shough', hint: 'Saints' },
      { a: 'Baker Mayfield', hint: 'Buccaneers' }
    ]},
    { name: 'NFC West', items: [
      { a: 'Jacoby Brissett', hint: 'Cardinals' },
      { a: 'Matthew Stafford', hint: 'Rams', alias: ['matt stafford'] },
      { a: 'Brock Purdy', hint: '49ers' },
      { a: 'Sam Darnold', hint: 'Seahawks' }
    ]}
  ]
},

{
  slug: 'nba-50-40-90-club',
  created: '2026-11-21T16:36:20-06:00',
  title: 'NBA 50-40-90 Club',
  sub: 'Every 50-40-90 season in NBA history',
  blurb: 'Shoot 50% from the field, 40% from three and 90% from the line in one season. Only nine players have done it, 14 times in all (none in 2025-26). The season and team are your clue.',
  category: 'Sports',
  tags: ['NBA', 'Basketball', 'All-Time'],
  mode: 'timed',
  time: 180,
  cols: 'single',
  groups: [
    { name: 'Every 50-40-90 season', note: '9 players', items: [
      { a: 'Larry Bird', rk: '1986-87', hint: 'Celtics', alias: ['larry legend'] },
      { a: 'Larry Bird', rk: '1987-88', hint: 'Celtics', alias: ['larry legend'] },
      { a: 'Mark Price', rk: '1988-89', hint: 'Cavaliers' },
      { a: 'Reggie Miller', rk: '1993-94', hint: 'Pacers' },
      { a: 'Steve Nash', rk: '2005-06', hint: 'Suns', alias: ['nash'] },
      { a: 'Dirk Nowitzki', rk: '2006-07', hint: 'Mavericks', alias: ['dirk', 'nowitski'] },
      { a: 'Steve Nash', rk: '2007-08', hint: 'Suns', alias: ['nash'] },
      { a: 'Steve Nash', rk: '2008-09', hint: 'Suns', alias: ['nash'] },
      { a: 'Steve Nash', rk: '2009-10', hint: 'Suns', alias: ['nash'] },
      { a: 'Kevin Durant', rk: '2012-13', hint: 'Thunder', alias: ['kd', 'durantula', 'slim reaper'] },
      { a: 'Stephen Curry', rk: '2015-16', hint: 'Warriors', alias: ['steph', 'steph curry', 'chef curry'] },
      { a: 'Malcolm Brogdon', rk: '2018-19', hint: 'Bucks' },
      { a: 'Kyrie Irving', rk: '2020-21', hint: 'Nets', alias: ['uncle drew'] },
      { a: 'Kevin Durant', rk: '2022-23', hint: 'Nets', alias: ['kd', 'durantula', 'slim reaper'] }
    ]}
  ]
},

{
  slug: 'mlb-3000-hit-club',
  created: '2026-11-21T16:36:20-06:00',
  scoreKey: 'mlb-3000-hit-club-modern',
  title: 'MLB 3,000-Hit Club',
  sub: 'The 26 members since 1940',
  blurb: 'Every player with 3,000 career hits who debuted in 1940 or later, through the 2026 season. The rank shown is all-time. Career hits are your clue.',
  category: 'Sports',
  tags: ['MLB', 'Baseball', 'Career Leaders'],
  mode: 'timed',
  time: 360,
  cols: 'multi',
  groups: [
    { name: '3,300 or more', items: [
      { a: 'Pete Rose', rk: '1', hint: '4,256', alias: ['charlie hustle'] },
      { a: 'Hank Aaron', rk: '3', hint: '3,771', alias: ['henry aaron', 'hammerin hank'] },
      { a: 'Stan Musial', rk: '4', hint: '3,630', alias: ['stan the man'] },
      { a: 'Derek Jeter', rk: '6', hint: '3,465', alias: ['the captain'] },
      { a: 'Carl Yastrzemski', rk: '8', hint: '3,419', alias: ['yaz'] },
      { a: 'Albert Pujols', rk: '9', hint: '3,384' },
      { a: 'Paul Molitor', rk: '10', hint: '3,319' }
    ]},
    { name: '3,100 to 3,299', items: [
      { a: 'Willie Mays', rk: '12', hint: '3,293', alias: ['say hey kid'] },
      { a: 'Eddie Murray', rk: '13', hint: '3,255' },
      { a: 'Cal Ripken Jr.', rk: '15', hint: '3,184', alias: ['cal ripken', 'iron man'] },
      { a: 'Miguel Cabrera', rk: '16', hint: '3,174', alias: ['miggy'] },
      { a: 'Adrián Beltré', rk: '17', hint: '3,166', alias: ['adrian beltre'] },
      { a: 'George Brett', rk: '18', hint: '3,154' },
      { a: 'Robin Yount', rk: '20', hint: '3,142' },
      { a: 'Tony Gwynn', rk: '21', hint: '3,141' },
      { a: 'Alex Rodriguez', rk: '22', hint: '3,115', alias: ['a-rod', 'arod'] },
      { a: 'Dave Winfield', rk: '23', hint: '3,110' }
    ]},
    { name: '3,000 to 3,099', items: [
      { a: 'Ichiro Suzuki', rk: '24', hint: '3,089', alias: ['ichiro'] },
      { a: 'Craig Biggio', rk: '25', hint: '3,060' },
      { a: 'Rickey Henderson', rk: '26', hint: '3,055' },
      { a: 'Rod Carew', rk: '27', hint: '3,053' },
      { a: 'Lou Brock', rk: '28', hint: '3,023' },
      { a: 'Rafael Palmeiro', rk: '29', hint: '3,020' },
      { a: 'Wade Boggs', rk: '31', hint: '3,010' },
      { a: 'Al Kaline', rk: '32', hint: '3,007' },
      { a: 'Roberto Clemente', rk: '33', hint: '3,000' }
    ]}
  ]
},

{
  slug: 'pixar-movies',
  created: '2026-11-21T16:36:20-06:00',
  title: 'Every Pixar Movie',
  sub: 'All 31, in order',
  blurb: 'Every Pixar feature film, from Toy Story to Toy Story 5. The year it came out is your clue.',
  category: 'Movies',
  tags: ['Disney', 'Kids'],
  icon: '🧸',
  match: 'full',
  mode: 'chill',
  time: 420,
  cols: 'two',
  groups: [
    { name: '1995 to 2010', items: [
      { a: 'Toy Story', hint: '1995' },
      { a: 'A Bug\'s Life', hint: '1998', alias: ['bugs life', 'a bugs life'] },
      { a: 'Toy Story 2', hint: '1999', alias: ['toy story two'] },
      { a: 'Monsters, Inc.', hint: '2001', alias: ['monsters inc', 'monsters incorporated'] },
      { a: 'Finding Nemo', hint: '2003', alias: ['nemo'] },
      { a: 'The Incredibles', hint: '2004' },
      { a: 'Cars', hint: '2006' },
      { a: 'Ratatouille', hint: '2007', alias: ['ratatoui', 'ratatooie'] },
      { a: 'WALL-E', hint: '2008', alias: ['walle', 'wall e'] },
      { a: 'Up', hint: '2009' },
      { a: 'Toy Story 3', hint: '2010', alias: ['toy story three'] }
    ]},
    { name: '2011 to 2026', items: [
      { a: 'Cars 2', hint: '2011', alias: ['cars two'] },
      { a: 'Brave', hint: '2012' },
      { a: 'Monsters University', hint: '2013', alias: ['monsters u'] },
      { a: 'Inside Out', hint: '2015' },
      { a: 'The Good Dinosaur', hint: '2015' },
      { a: 'Finding Dory', hint: '2016', alias: ['dory'] },
      { a: 'Cars 3', hint: '2017', alias: ['cars three'] },
      { a: 'Coco', hint: '2017' },
      { a: 'Incredibles 2', hint: '2018', alias: ['incredibles two', 'the incredibles 2'] },
      { a: 'Toy Story 4', hint: '2019', alias: ['toy story four'] },
      { a: 'Onward', hint: '2020' },
      { a: 'Soul', hint: '2020' },
      { a: 'Luca', hint: '2021' },
      { a: 'Turning Red', hint: '2022' },
      { a: 'Lightyear', hint: '2022', alias: ['light year', 'buzz lightyear'] },
      { a: 'Elemental', hint: '2023' },
      { a: 'Inside Out 2', hint: '2024', alias: ['inside out two'] },
      { a: 'Elio', hint: '2025' },
      { a: 'Hoppers', hint: '2026' },
      { a: 'Toy Story 5', hint: '2026', alias: ['toy story five'] }
    ]}
  ]
},
{
  // Walt Disney Animation Studios features people have heard of (Steven: skip the obscure ones). Omitted on purpose: Saludos Amigos-era package films, Oliver & Company, Black Cauldron, Atlantis, Treasure Planet, Brother Bear, Home on the Range, Chicken Little, Meet the Robinsons, Bolt, Raya, Strange World, Wish.
  slug: 'disney-animated-movies',
  created: '2026-11-28T15:51:45-06:00',
  title: 'Disney Animated Movies',
  sub: '41 classics you\'ve heard of',
  blurb: 'The best-known Walt Disney Animation Studios films, from Snow White to Zootopia 2. Pixar\'s are their own quiz. The year is your clue.',
  category: 'Movies',
  tags: ['Disney', 'Kids'],
  icon: '🏰',
  match: 'full',
  nope: {
    toystory: 'That\'s Pixar! This quiz is Walt Disney Animation only.',
    findingnemo: 'That\'s Pixar! This quiz is Walt Disney Animation only.',
    cars: 'That\'s Pixar! This quiz is Walt Disney Animation only.',
    up: 'That\'s Pixar! This quiz is Walt Disney Animation only.',
    theincredibles: 'That\'s Pixar! This quiz is Walt Disney Animation only.',
    incredibles: 'That\'s Pixar! This quiz is Walt Disney Animation only.',
    insideout: 'That\'s Pixar! This quiz is Walt Disney Animation only.',
    coco: 'That\'s Pixar! This quiz is Walt Disney Animation only.',
    monstersinc: 'That\'s Pixar! This quiz is Walt Disney Animation only.',
    ratatouille: 'That\'s Pixar! This quiz is Walt Disney Animation only.',
    walle: 'That\'s Pixar! This quiz is Walt Disney Animation only.',
    brave: 'That\'s Pixar! This quiz is Walt Disney Animation only.',
    shrek: 'That\'s DreamWorks.',
    anastasia: 'That\'s 20th Century Fox (Don Bluth), not Disney.',
    thelandbeforetime: 'That\'s Universal (Don Bluth).',
    landbeforetime: 'That\'s Universal (Don Bluth).',
    marypoppins: 'Mostly live action, so not on this list.',
    enchanted: 'Mostly live action, so not on this list.',
    bolt: 'A real Disney movie, but not one of the 41 on this list.',
    chickenlittle: 'A real Disney movie, but not one of the 41 on this list.',
    atlantis: 'A real Disney movie, but not one of the 41 on this list.',
    treasureplanet: 'A real Disney movie, but not one of the 41 on this list.',
    brotherbear: 'A real Disney movie, but not one of the 41 on this list.',
    wish: 'A real Disney movie, but not one of the 41 on this list.',
    raya: 'A real Disney movie, but not one of the 41 on this list.',
    rayaandthelastdragon: 'A real Disney movie, but not one of the 41 on this list.',
    meettherobinsons: 'A real Disney movie, but not one of the 41 on this list.',
    oliverandcompany: 'A real Disney movie, but not one of the 41 on this list.',
    thegreatmousedetective: 'A real Disney movie, but not one of the 41 on this list.',
    sleepingbeauty2: 'No sequel here.',
    frozen3: 'Not out yet!'
  },
  mode: 'timed',
  time: 480,
  cols: 'two',
  groups: [
    { name: 'The classics', note: '1937–1981', items: [
      { a: 'Snow White and the Seven Dwarfs', hint: '1937', alias: ['snow white', 'snow white and the 7 dwarfs'] },
      { a: 'Pinocchio', hint: '1940', alias: ['pinnochio', 'pinochio'] },
      { a: 'Fantasia', hint: '1940' },
      { a: 'Dumbo', hint: '1941' },
      { a: 'Bambi', hint: '1942' },
      { a: 'Cinderella', hint: '1950' },
      { a: 'Alice in Wonderland', hint: '1951', alias: ['alice'] },
      { a: 'Peter Pan', hint: '1953' },
      { a: 'Lady and the Tramp', hint: '1955', alias: ['lady & the tramp'] },
      { a: 'Sleeping Beauty', hint: '1959' },
      { a: '101 Dalmatians', hint: '1961', alias: ['one hundred and one dalmatians', '101 dalmations', 'one hundred one dalmatians', 'dalmatians', 'dalmations'] },
      { a: 'The Sword in the Stone', hint: '1963', alias: ['sword in the stone'] },
      { a: 'The Jungle Book', hint: '1967', alias: ['jungle book'] },
      { a: 'The Aristocats', hint: '1970', alias: ['aristocats'] },
      { a: 'Robin Hood', hint: '1973' },
      { a: 'The Many Adventures of Winnie the Pooh', hint: '1977', alias: ['winnie the pooh', 'winnie-the-pooh', 'many adventures of winnie the pooh', 'pooh'] },
      { a: 'The Rescuers', hint: '1977', alias: ['rescuers'] },
      { a: 'The Fox and the Hound', hint: '1981', alias: ['fox and the hound'] }
    ]},
    { name: 'The Renaissance', note: '1989–1999', items: [
      { a: 'The Little Mermaid', hint: '1989', alias: ['little mermaid'] },
      { a: 'Beauty and the Beast', hint: '1991', alias: ['beauty & the beast'] },
      { a: 'Aladdin', hint: '1992', alias: ['alladin', 'aladin'] },
      { a: 'The Lion King', hint: '1994', alias: ['lion king'] },
      { a: 'Pocahontas', hint: '1995' },
      { a: 'The Hunchback of Notre Dame', hint: '1996', alias: ['hunchback of notre dame', 'hunchback'] },
      { a: 'Hercules', hint: '1997' },
      { a: 'Mulan', hint: '1998' },
      { a: 'Tarzan', hint: '1999' }
    ]},
    { name: '2000 to now', items: [
      { a: 'The Emperor\'s New Groove', hint: '2000', alias: ['emperors new groove'] },
      { a: 'Lilo & Stitch', hint: '2002', alias: ['lilo and stitch'] },
      { a: 'The Princess and the Frog', hint: '2009', alias: ['princess and the frog'] },
      { a: 'Tangled', hint: '2010' },
      { a: 'Wreck-It Ralph', hint: '2012' },
      { a: 'Frozen', hint: '2013' },
      { a: 'Big Hero 6', hint: '2014', alias: ['big hero six'] },
      { a: 'Zootopia', hint: '2016' },
      { a: 'Moana', hint: '2016' },
      { a: 'Ralph Breaks the Internet', hint: '2018', alias: ['wreck it ralph 2', 'wreck-it ralph 2'] },
      { a: 'Frozen II', hint: '2019', alias: ['frozen 2', 'frozen two'] },
      { a: 'Encanto', hint: '2021' },
      { a: 'Moana 2', hint: '2024', alias: ['moana ii', 'moana two'] },
      { a: 'Zootopia 2', hint: '2025', alias: ['zootopia ii', 'zootopia two'] }
    ]}
  ]
},

{
  slug: 'the-office-cast',
  created: '2026-11-21T16:36:20-06:00',
  title: 'The Office Main Cast',
  sub: 'Every regular at Dunder Mifflin Scranton',
  blurb: 'All 25 regular characters from The Office. First names count here, since that\'s how everyone knows them. Their job is your clue.',
  category: 'TV',
  tags: ['Sitcoms'],
  icon: '📄',
  mode: 'timed',
  time: 300,
  cols: 'two',
  groups: [
    { name: 'Dunder Mifflin originals', items: [
      { a: 'Michael Scott', hint: 'Regional manager', alias: ['michael', 'worlds best boss'] },
      { a: 'Dwight Schrute', hint: 'Assistant (to the) regional manager', alias: ['dwight'] },
      { a: 'Jim Halpert', hint: 'Salesman and prankster', alias: ['jim', 'big tuna'] },
      { a: 'Pam Beesly', hint: 'Receptionist turned artist', alias: ['pam', 'pam halpert', 'pam beesley'] },
      { a: 'Ryan Howard', hint: 'The temp', alias: ['ryan'] },
      { a: 'Stanley Hudson', hint: 'Salesman, loves crosswords and pretzel day', alias: ['stanley'] },
      { a: 'Kevin Malone', hint: 'Accountant, famous chili', alias: ['kevin'] },
      { a: 'Angela Martin', hint: 'Head of accounting, loves her cats', alias: ['angela'] },
      { a: 'Oscar Martinez', hint: 'Accountant, the smart one', alias: ['oscar'] },
      { a: 'Phyllis Vance', hint: 'Saleswoman, married to the refrigeration guy', alias: ['phyllis', 'phyllis lapin'] },
      { a: 'Meredith Palmer', hint: 'Supplier relations', alias: ['meredith'] },
      { a: 'Creed Bratton', hint: 'Quality assurance', alias: ['creed'] },
      { a: 'Kelly Kapoor', hint: 'Customer service, loves gossip', alias: ['kelly'] },
      { a: 'Toby Flenderson', hint: 'Human resources', alias: ['toby'] },
      { a: 'Darryl Philbin', hint: 'Warehouse foreman', alias: ['darryl', 'daryl'] },
      { a: 'Roy Anderson', hint: 'Warehouse, Pam\'s ex-fiancé', alias: ['roy'] },
      { a: 'Jan Levinson', hint: 'Corporate VP, Michael\'s ex', alias: ['jan', 'jan levinson gould'] }
    ]},
    { name: 'Later arrivals', items: [
      { a: 'Andy Bernard', hint: 'Cornell grad, a cappella superfan', alias: ['andy', 'nard dog', 'the nard dog'] },
      { a: 'Erin Hannon', hint: 'Receptionist after Pam', alias: ['erin'] },
      { a: 'Holly Flax', hint: 'HR, the love of Michael\'s life', alias: ['holly'] },
      { a: 'Gabe Lewis', hint: 'Sabre corporate liaison', alias: ['gabe'] },
      { a: 'Robert California', hint: 'Sabre\'s eccentric CEO', alias: ['robert', 'lizard king', 'the lizard king'] },
      { a: 'Nellie Bertram', hint: 'From Sabre\'s British side', alias: ['nellie'] },
      { a: 'Clark Green', hint: '"New Dwight"', alias: ['clark'] },
      { a: 'Pete Miller', hint: '"New Jim", a season 9 hire', alias: ['pete', 'plop'] }
    ]}
  ]
},

{
  slug: 'pokemon-starters',
  created: '2026-11-21T16:36:20-06:00',
  title: 'Pokémon Starters',
  sub: 'Every first partner, region by region',
  blurb: 'Every starter Pokémon from every main game, plus the three just revealed for Pokémon Winds and Waves (2027). The type is your clue.',
  category: 'Games',
  tags: ['Pokémon', 'Kids'],
  match: 'full',
  nope: { pikachu: 'Pikachu is the starter in Yellow, but not a Grass, Fire or Water one!', eevee: 'Eevee is a partner in Let\'s Go Eevee, not a regular starter.', charizard: 'That\'s the evolved form. Name the first stage!', venusaur: 'That\'s the evolved form. Name the first stage!', blastoise: 'That\'s the evolved form. Name the first stage!', ivysaur: 'That\'s an evolution. Name the first stage!', wartortle: 'That\'s an evolution. Name the first stage!', charmeleon: 'That\'s an evolution. Name the first stage!' },
  mode: 'chill',
  time: 300,
  cols: 'multi',
  groups: [
    { name: 'Kanto', note: 'Gen 1', items: [
      { a: 'Bulbasaur', hint: 'Grass', alias: ['bulbasoar', 'bulbasor'] },
      { a: 'Charmander', hint: 'Fire', alias: ['charmandar', 'charmeleon'] },
      { a: 'Squirtle', hint: 'Water', alias: ['squirtel'] }
    ]},
    { name: 'Johto', note: 'Gen 2', items: [
      { a: 'Chikorita', hint: 'Grass' },
      { a: 'Cyndaquil', hint: 'Fire', alias: ['cindaquil', 'cyndaquill'] },
      { a: 'Totodile', hint: 'Water' }
    ]},
    { name: 'Hoenn', note: 'Gen 3', items: [
      { a: 'Treecko', hint: 'Grass' },
      { a: 'Torchic', hint: 'Fire' },
      { a: 'Mudkip', hint: 'Water' }
    ]},
    { name: 'Sinnoh', note: 'Gen 4', items: [
      { a: 'Turtwig', hint: 'Grass' },
      { a: 'Chimchar', hint: 'Fire' },
      { a: 'Piplup', hint: 'Water' }
    ]},
    { name: 'Unova', note: 'Gen 5', items: [
      { a: 'Snivy', hint: 'Grass' },
      { a: 'Tepig', hint: 'Fire' },
      { a: 'Oshawott', hint: 'Water', alias: ['oshawot'] }
    ]},
    { name: 'Kalos', note: 'Gen 6', items: [
      { a: 'Chespin', hint: 'Grass' },
      { a: 'Fennekin', hint: 'Fire' },
      { a: 'Froakie', hint: 'Water' }
    ]},
    { name: 'Alola', note: 'Gen 7', items: [
      { a: 'Rowlet', hint: 'Grass' },
      { a: 'Litten', hint: 'Fire' },
      { a: 'Popplio', hint: 'Water' }
    ]},
    { name: 'Galar', note: 'Gen 8', items: [
      { a: 'Grookey', hint: 'Grass' },
      { a: 'Scorbunny', hint: 'Fire' },
      { a: 'Sobble', hint: 'Water' }
    ]},
    { name: 'Paldea', note: 'Gen 9', items: [
      { a: 'Sprigatito', hint: 'Grass', alias: ['sprigatitto'] },
      { a: 'Fuecoco', hint: 'Fire', alias: ['fuecocco'] },
      { a: 'Quaxly', hint: 'Water' }
    ]},
    { name: 'Winds and Waves', note: 'Bonus: coming 2027', items: [
      { a: 'Browt', hint: 'Grass' },
      { a: 'Pombon', hint: 'Fire' },
      { a: 'Gecqua', hint: 'Water' }
    ]}
  ]
},

{
  slug: 'south-america-countries',
  created: '2026-11-21T16:36:20-06:00',
  title: 'Countries of South America',
  sub: 'Name all 12',
  blurb: 'Every independent country in South America, A to Z. No clues.',
  category: 'Geography',
  tags: ['World'],
  match: 'full',
  nope: { frenchguiana: 'Close! It\'s part of France, not its own country.', guiana: 'Close! French Guiana is part of France.', falklandislands: 'A British territory, not a country.', falklands: 'A British territory, not a country.', panama: 'Central America!', mexico: 'North America!', costarica: 'Central America!', cuba: 'The Caribbean!', trinidadandtobago: 'Caribbean islands, not South America.', trinidad: 'Caribbean islands, not South America.' },
  mode: 'timed',
  time: 120,
  cols: 'single',
  groups: [
    { name: 'A to Z', note: '12 countries', items: [
      { a: 'Argentina', rk: '1' },
      { a: 'Bolivia', rk: '2' },
      { a: 'Brazil', rk: '3', alias: ['brasil'] },
      { a: 'Chile', rk: '4' },
      { a: 'Colombia', rk: '5', alias: ['columbia'] },
      { a: 'Ecuador', rk: '6' },
      { a: 'Guyana', rk: '7' },
      { a: 'Paraguay', rk: '8' },
      { a: 'Peru', rk: '9' },
      { a: 'Suriname', rk: '10', alias: ['surinam'] },
      { a: 'Uruguay', rk: '11' },
      { a: 'Venezuela', rk: '12', alias: ['venezuala'] }
    ]}
  ]
},
{
  // The 23 independent countries of North America, Central America and the Caribbean (UN members). Territories get a note instead.
  slug: 'north-america-caribbean-countries',
  created: '2026-11-28T15:51:45-06:00',
  title: 'Countries of North America',
  sub: 'Name all 23, Caribbean included',
  blurb: 'Every independent country in North America, including Central America and the Caribbean. Grouped by region, no other clues. Territories like Puerto Rico and Greenland don\'t count.',
  category: 'Geography',
  tags: ['World'],
  match: 'full',
  nope: {
    puertorico: 'A U.S. territory, not a country.',
    greenland: 'Part of the Kingdom of Denmark, not its own country.',
    bermuda: 'A British territory, not a country.',
    caymanislands: 'A British territory, not a country.',
    cayman: 'A British territory, not a country.',
    turksandcaicos: 'A British territory, not a country.',
    britishvirginislands: 'A British territory, not a country.',
    virginislands: 'A territory (U.S. or British), not a country.',
    usvirginislands: 'A U.S. territory, not a country.',
    aruba: 'Part of the Kingdom of the Netherlands.',
    curacao: 'Part of the Kingdom of the Netherlands.',
    bonaire: 'Part of the Netherlands.',
    sintmaarten: 'Part of the Kingdom of the Netherlands.',
    stmartin: 'Part French, part Dutch. Not its own country.',
    saintmartin: 'Part French, part Dutch. Not its own country.',
    guadeloupe: 'Part of France.',
    martinique: 'Part of France.',
    anguilla: 'A British territory, not a country.',
    montserrat: 'A British territory, not a country.',
    guam: 'A U.S. territory, in the Pacific.',
    hawaii: 'A U.S. state!',
    alaska: 'A U.S. state!',
    guyana: 'That\'s South America.',
    suriname: 'That\'s South America.',
    frenchguiana: 'Part of France, in South America.',
    venezuela: 'That\'s South America.',
    colombia: 'That\'s South America.',
    columbia: 'That\'s South America.',
    brazil: 'That\'s South America.',
    ecuador: 'That\'s South America.',
    peru: 'That\'s South America.',
    saint: 'Three countries start with Saint. Keep going.',
    st: 'Three countries start with Saint. Keep going.'
  },
  mode: 'timed',
  time: 300,
  cols: 'multi',
  groups: [
    { name: 'North America', note: '3', items: [
      { a: 'Canada' },
      { a: 'United States', alias: ['usa', 'u.s.a.', 'america', 'united states of america', 'the united states', 'the usa'] },
      { a: 'Mexico' }
    ]},
    { name: 'Central America', note: '7', items: [
      { a: 'Belize' },
      { a: 'Costa Rica' },
      { a: 'El Salvador', alias: ['salvador'] },
      { a: 'Guatemala' },
      { a: 'Honduras' },
      { a: 'Nicaragua' },
      { a: 'Panama' }
    ]},
    { name: 'The Caribbean', note: '13', items: [
      { a: 'Antigua and Barbuda', alias: ['antigua', 'barbuda', 'antigua & barbuda'] },
      { a: 'Bahamas', alias: ['the bahamas'] },
      { a: 'Barbados' },
      { a: 'Cuba' },
      { a: 'Dominica' },
      { a: 'Dominican Republic', alias: ['the dominican republic', 'dr'] },
      { a: 'Grenada' },
      { a: 'Haiti' },
      { a: 'Jamaica' },
      { a: 'Saint Kitts and Nevis', alias: ['st kitts and nevis', 'st. kitts and nevis', 'saint kitts', 'st kitts', 'st. kitts', 'nevis', 'saint kitts & nevis', 'st kitts & nevis', 'saint christopher and nevis'] },
      { a: 'Saint Lucia', alias: ['st lucia', 'st. lucia'] },
      { a: 'Saint Vincent and the Grenadines', alias: ['st vincent and the grenadines', 'st. vincent and the grenadines', 'saint vincent', 'st vincent', 'st. vincent', 'the grenadines', 'grenadines', 'saint vincent & the grenadines', 'st vincent & the grenadines'] },
      { a: 'Trinidad and Tobago', alias: ['trinidad', 'tobago', 'trinidad & tobago'] }
    ]}
  ]
},

{
  slug: 'africa-countries',
  created: '2026-11-25T18:40:00-06:00',
  title: 'Countries of Africa',
  sub: 'Name all 54',
  blurb: 'Every UN member state in Africa, A to Z. Disputed territories such as Western Sahara and Somaliland are not on the board.',
  category: 'Geography',
  tags: ['World'],
  match: 'full',
  nope: {
    westernsahara: 'Western Sahara is disputed and not a UN member state.',
    somaliland: 'Somaliland is not internationally recognized as an independent country.',
    canaryislands: 'The Canary Islands are part of Spain.',
    canaries: 'The Canary Islands are part of Spain.',
    reunion: 'Reunion is an overseas region of France.',
    madeira: 'Madeira is part of Portugal.',
    mayotte: 'Mayotte is an overseas department of France.',
    sainthelena: 'Saint Helena is a British territory.',
    turkey: 'Turkey is mostly in Asia, not Africa.',
    turkiye: 'Turkey is mostly in Asia, not Africa.',
    israel: 'Israel is in Asia.',
    palestine: 'Palestine is not counted here (UN status differs from full UN members in Africa).',
    yemen: 'Yemen is in Asia.',
    spain: 'Spain is in Europe.',
    portugal: 'Portugal is in Europe.'
  },
  mode: 'timed',
  time: 600,
  cols: 'two',
  groups: [
    { name: 'A to Z', note: '54 countries', items: [
      { a: 'Algeria', rk: '1' },
      { a: 'Angola', rk: '2' },
      { a: 'Benin', rk: '3' },
      { a: 'Botswana', rk: '4' },
      { a: 'Burkina Faso', rk: '5', alias: ['burkina'] },
      { a: 'Burundi', rk: '6' },
      { a: 'Cabo Verde', rk: '7', alias: ['cape verde', 'capeverde'] },
      { a: 'Cameroon', rk: '8' },
      { a: 'Central African Republic', rk: '9', alias: ['car', 'central african rep', 'central african'] },
      { a: 'Chad', rk: '10' },
      { a: 'Comoros', rk: '11', alias: ['comoro islands'] },
      { a: 'Côte d\'Ivoire', rk: '12', alias: ['cote divoire', 'cote d ivoire', 'cote d\'ivoire', 'ivory coast', 'the ivory coast'] },
      { a: 'Democratic Republic of the Congo', rk: '13', alias: ['drc', 'dr congo', 'democratic republic of congo', 'congo kinshasa', 'congo-kinshasa', 'congo democratic republic', 'zaire'] },
      { a: 'Djibouti', rk: '14' },
      { a: 'Egypt', rk: '15' },
      { a: 'Equatorial Guinea', rk: '16', alias: ['equatoguinea'] },
      { a: 'Eritrea', rk: '17' },
      { a: 'Eswatini', rk: '18', alias: ['swaziland'] },
      { a: 'Ethiopia', rk: '19' },
      { a: 'Gabon', rk: '20' },
      { a: 'Gambia', rk: '21', alias: ['the gambia'] },
      { a: 'Ghana', rk: '22' },
      { a: 'Guinea', rk: '23' },
      { a: 'Guinea-Bissau', rk: '24', alias: ['guinea bissau', 'guineabissau'] },
      { a: 'Kenya', rk: '25' },
      { a: 'Lesotho', rk: '26' },
      { a: 'Liberia', rk: '27' },
      { a: 'Libya', rk: '28' },
      { a: 'Madagascar', rk: '29' },
      { a: 'Malawi', rk: '30' },
      { a: 'Mali', rk: '31' },
      { a: 'Mauritania', rk: '32' },
      { a: 'Mauritius', rk: '33' },
      { a: 'Morocco', rk: '34' },
      { a: 'Mozambique', rk: '35' },
      { a: 'Namibia', rk: '36' },
      { a: 'Niger', rk: '37' },
      { a: 'Nigeria', rk: '38' },
      { a: 'Republic of the Congo', rk: '39', alias: ['congo brazzaville', 'congo-brazzaville', 'republic of congo', 'congo republic'] },
      { a: 'Rwanda', rk: '40' },
      { a: 'São Tomé and Principe', rk: '41', alias: ['sao tome and principe', 'sao tome', 'são tomé and príncipe', 'sao tome & principe'] },
      { a: 'Senegal', rk: '42' },
      { a: 'Seychelles', rk: '43' },
      { a: 'Sierra Leone', rk: '44', alias: ['sierraleone'] },
      { a: 'Somalia', rk: '45' },
      { a: 'South Africa', rk: '46', alias: ['rsa'] },
      { a: 'South Sudan', rk: '47', alias: ['southsudan', 's sudan'] },
      { a: 'Sudan', rk: '48' },
      { a: 'Tanzania', rk: '49', alias: ['united republic of tanzania'] },
      { a: 'Togo', rk: '50' },
      { a: 'Tunisia', rk: '51' },
      { a: 'Uganda', rk: '52' },
      { a: 'Zambia', rk: '53' },
      { a: 'Zimbabwe', rk: '54', alias: ['rhodesia'] }
    ]}
  ]
},

{
  slug: 'world-population-top25',
  created: '2026-11-25T18:40:00-06:00',
  title: 'Most Populous Countries',
  sub: 'Top 25 in the world',
  // UN DESA World Population Prospects 2024 Revision, medium variant, estimated population on 1 July 2025.
  blurb: 'The 25 most populous sovereign countries on Earth, ranked by the UN World Population Prospects (2024 revision), mid-2025 estimates. Rank and population appear when you find each one.',
  category: 'Geography',
  tags: ['World'],
  match: 'full',
  mode: 'timed',
  time: 360,
  cols: 'two',
  groups: [
    { name: 'Top 25', items: [
      { a: 'India', rk: '1', hint: '~1.46B', alias: ['republic of india', 'bharat'] },
      { a: 'China', rk: '2', hint: '~1.42B', alias: ['peoples republic of china', 'prc'] },
      { a: 'United States', rk: '3', hint: '~347M', alias: ['usa', 'us', 'united states of america', 'america', 'u s a', 'u.s.a.'] },
      { a: 'Indonesia', rk: '4', hint: '~286M', alias: ['republic of indonesia'] },
      { a: 'Pakistan', rk: '5', hint: '~255M', alias: ['islamic republic of pakistan'] },
      { a: 'Nigeria', rk: '6', hint: '~238M', alias: ['federal republic of nigeria'] },
      { a: 'Brazil', rk: '7', hint: '~213M', alias: ['brasil', 'federative republic of brazil'] },
      { a: 'Bangladesh', rk: '8', hint: '~176M', alias: ["people's republic of bangladesh"] },
      { a: 'Russia', rk: '9', hint: '~144M', alias: ['russian federation', 'russian'] },
      { a: 'Ethiopia', rk: '10', hint: '~135M', alias: ['federal democratic republic of ethiopia'] },
      { a: 'Mexico', rk: '11', hint: '~132M', alias: ['united mexican states', 'mexico'] },
      { a: 'Japan', rk: '12', hint: '~123M' },
      { a: 'Egypt', rk: '13', hint: '~118M', alias: ['arab republic of egypt'] },
      { a: 'Philippines', rk: '14', hint: '~117M', alias: ['republic of the philippines'] },
      { a: 'Democratic Republic of the Congo', rk: '15', hint: '~113M', alias: ['congo', 'the congo', 'drc', 'dr congo', 'congo kinshasa', 'congo-kinshasa', 'democratic republic of congo'] },
      { a: 'Vietnam', rk: '16', hint: '~102M', alias: ['viet nam', 'socialist republic of vietnam'] },
      { a: 'Iran', rk: '17', hint: '~92M', alias: ['islamic republic of iran', 'persia'] },
      { a: 'Turkey', rk: '18', hint: '~88M', alias: ['turkiye', 'türkiye', 'republic of turkey'] },
      { a: 'Germany', rk: '19', hint: '~84M', alias: ['federal republic of germany', 'deutschland'] },
      { a: 'Thailand', rk: '20', hint: '~72M', alias: ['kingdom of thailand', 'siam'] },
      { a: 'Tanzania', rk: '21', hint: '~71M', alias: ['united republic of tanzania'] },
      { a: 'United Kingdom', rk: '22', hint: '~70M', alias: ['uk', 'u k', 'great britain', 'britain', 'england', 'united kingdom of great britain and northern ireland'] },
      { a: 'France', rk: '23', hint: '~67M', alias: ['french republic'] },
      { a: 'South Africa', rk: '24', hint: '~65M', alias: ['rsa', 'republic of south africa'] },
      { a: 'Italy', rk: '25', hint: '~59M', alias: ['italian republic'] }
    ]}
  ]
},

{
  slug: 'marvel-main-characters',
  created: '2026-11-25T18:40:00-06:00',
  title: 'Marvel Main Characters',
  sub: '28 icons, heroes and villains',
  blurb: 'The most iconic Marvel heroes and villains from comics and film. Hero names and secret identities both count; real names appear when you find each one.',
  category: 'Games',
  tags: ['Comics'],
  match: 'full',
  hideSub: true,
  mode: 'timed',
  time: 420,
  cols: 'two',
  groups: [
    { name: 'Heroes', note: 'Avengers & X-Men', items: [
      { a: 'Spider-Man', sub: 'Peter Parker', alias: ['spiderman', 'spider man', 'the spider-man', 'peter parker', 'parker'] },
      { a: 'Iron Man', sub: 'Tony Stark', alias: ['ironman', 'iron man', 'tony stark', 'stark'] },
      { a: 'Captain America', sub: 'Steve Rogers', alias: ['capt america', 'cap', 'steve rogers', 'rogers'] },
      { a: 'Thor', sub: 'Thor Odinson', alias: ['thor odinson', 'god of thunder'] },
      { a: 'Hulk', sub: 'Bruce Banner', alias: ['the hulk', 'bruce banner', 'banner', 'professor hulk'] },
      { a: 'Black Widow', sub: 'Natasha Romanoff', alias: ['blackwidow', 'natasha romanoff', 'natalia romanova', 'romanoff'] },
      { a: 'Hawkeye', sub: 'Clint Barton', alias: ['clint barton', 'barton'] },
      { a: 'Black Panther', sub: 'T\'Challa', alias: ['blackpanther', 'tchalla', 't challa'] },
      { a: 'Doctor Strange', sub: 'Stephen Strange', alias: ['dr strange', 'dr. strange', 'stephen strange', 'sorcerer supreme'] },
      { a: 'Wolverine', sub: 'Logan / James Howlett', alias: ['logan', 'james howlett', 'howlett'] },
      { a: 'Captain Marvel', sub: 'Carol Danvers', alias: ['carol danvers', 'ms marvel', 'captain marvel carol'] },
      { a: 'Scarlet Witch', sub: 'Wanda Maximoff', alias: ['wanda maximoff', 'wanda', 'maximoff'] },
      { a: 'Vision', alias: ['the vision', 'jarvis'] },
      { a: 'Ant-Man', sub: 'Scott Lang', alias: ['antman', 'ant man', 'scott lang', 'lang', 'hank pym'] },
      { a: 'Daredevil', sub: 'Matt Murdock', alias: ['matt murdock', 'murdock', 'man without fear'] },
      { a: 'Professor X', sub: 'Charles Xavier', alias: ['professor x', 'charles xavier', 'xavier', 'prof x'] },
      { a: 'Storm', sub: 'Ororo Munroe', alias: ['ororo munroe', 'munroe'] },
      { a: 'Cyclops', sub: 'Scott Summers', alias: ['scott summers', 'summers'] },
      { a: 'Star-Lord', sub: 'Peter Quill', alias: ['star lord', 'starlord', 'peter quill', 'quill'] },
      { a: 'Groot', alias: ['i am groot', 'baby groot'] },
      { a: 'Rocket Raccoon', alias: ['rocket', 'rocket racoon'] }
    ]},
    { name: 'Villains', items: [
      { a: 'Thanos', alias: ['the mad titan', 'mad titan'] },
      { a: 'Loki', sub: 'Loki Laufeyson', alias: ['loki laufeyson', 'god of mischief'] },
      { a: 'Magneto', sub: 'Erik Lehnsherr', alias: ['erik lehnsherr', 'erik lensherr', 'max eisenhardt'] },
      { a: 'Deadpool', sub: 'Wade Wilson', alias: ['wade wilson', 'merc with a mouth'] },
      { a: 'Green Goblin', sub: 'Norman Osborn', alias: ['green goblin', 'norman osborn', 'osborn', 'goblin'] },
      { a: 'Venom', sub: 'Eddie Brock', alias: ['eddie brock', 'brock', 'symbiote'] },
      { a: 'Doctor Doom', sub: 'Victor von Doom', alias: ['dr doom', 'dr. doom', 'victor von doom', 'von doom', 'doom'] },
      { a: 'Mystique', sub: 'Raven Darkhölme', alias: ['raven darkholme', 'raven darkhölme'] }
    ]}
  ]
},

{
  slug: 'dc-main-characters',
  created: '2026-11-25T18:40:00-06:00',
  title: 'DC Main Characters',
  sub: '28 icons, heroes and villains',
  blurb: 'The most iconic DC heroes and villains from comics and film. Hero names and secret identities both count; real names appear when you find each one.',
  category: 'Games',
  tags: ['Comics'],
  match: 'full',
  hideSub: true,
  mode: 'timed',
  time: 420,
  cols: 'two',
  groups: [
    { name: 'Heroes', note: 'Justice League', items: [
      { a: 'Superman', sub: 'Clark Kent', alias: ['clark kent', 'kent', 'kal-el', 'kal el', 'man of steel'] },
      { a: 'Batman', sub: 'Bruce Wayne', alias: ['bruce wayne', 'wayne', 'the dark knight', 'dark knight', 'caped crusader'] },
      { a: 'Wonder Woman', sub: 'Diana Prince', alias: ['wonderwoman', 'wonder woman', 'diana prince', 'prince', 'diana of themyscira'] },
      { a: 'The Flash', sub: 'Barry Allen', alias: ['flash', 'barry allen', 'allen', 'wally west', 'jay garrick'] },
      { a: 'Aquaman', sub: 'Arthur Curry', alias: ['arthur curry', 'curry', 'orin'] },
      { a: 'Green Lantern', sub: 'Hal Jordan', alias: ['green lantern', 'greenlantern', 'hal jordan', 'jordan', 'john stewart', 'kyle rayner', 'guy gardner'] },
      { a: 'Cyborg', sub: 'Victor Stone', alias: ['victor stone', 'stone'] },
      { a: 'Green Arrow', sub: 'Oliver Queen', alias: ['greenarrow', 'green arrow', 'oliver queen', 'queen'] },
      { a: 'Shazam', sub: 'Billy Batson', alias: ['billy batson', 'batson', 'captain marvel shazam'] },
      { a: 'Nightwing', sub: 'Dick Grayson', alias: ['dick grayson', 'grayson', 'robin nightwing'] },
      { a: 'Martian Manhunter', sub: 'J\'onn J\'onzz', alias: ['jon jonzz', 'jonn jonnz', 'john jones', 'martian manhunter'] },
      { a: 'Supergirl', sub: 'Kara Zor-El', alias: ['kara zor-el', 'kara zorel', 'kara danvers'] },
      { a: 'Batgirl', sub: 'Barbara Gordon', alias: ['barbara gordon', 'gordon', 'oracle'] },
      { a: 'Robin', sub: 'Dick Grayson', alias: ['dick grayson', 'grayson', 'damian wayne', 'tim drake', 'jason todd'] }
    ]},
    { name: 'Villains', items: [
      { a: 'Joker', alias: ['the joker', 'clown prince of crime'] },
      { a: 'Lex Luthor', alias: ['luthor', 'alexander luthor'] },
      { a: 'Harley Quinn', sub: 'Harleen Quinzel', alias: ['harley quinn', 'harleen quinzel', 'harley'] },
      { a: 'Catwoman', sub: 'Selina Kyle', alias: ['cat woman', 'selina kyle', 'kyle'] },
      { a: 'Poison Ivy', sub: 'Pamela Isley', alias: ['poison ivy', 'pamela isley', 'ivy'] },
      { a: 'Riddler', sub: 'Edward Nygma', alias: ['the riddler', 'edward nygma', 'nygma', 'edward nigma'] },
      { a: 'Two-Face', sub: 'Harvey Dent', alias: ['two face', 'twoface', 'harvey dent', 'dent'] },
      { a: 'Darkseid', alias: ['dark side', 'uxas'] },
      { a: 'Doomsday', alias: ['the ultimate'] },
      { a: 'Brainiac', alias: ['the collector of worlds'] },
      { a: 'Penguin', sub: 'Oswald Cobblepot', alias: ['the penguin', 'oswald cobblepot', 'cobblepot'] },
      { a: 'Bane', alias: ['the man who broke the bat'] },
      { a: 'Ra\'s al Ghul', alias: ['ras al ghul', 'ras al ghoul', 'demons head', 'head of the demon'] },
      { a: 'General Zod', sub: 'Dru-Zod', alias: ['zod', 'dru-zod', 'dru zod'] }
    ]}
  ]
},
{
  // Iconic Star Wars characters across the films and the big Disney+ shows. Vader and Anakin are one row.
  slug: 'star-wars-characters',
  created: '2026-11-28T15:51:45-06:00',
  title: 'Star Wars Characters',
  sub: '33 icons from a galaxy far, far away',
  blurb: 'The most iconic Star Wars characters, from the original trilogy to The Mandalorian. Darth Vader and Anakin count as one. First names and nicknames work.',
  category: 'Movies',
  tags: ['Star Wars'],
  icon: '⭐',
  match: 'full',
  nope: {
    skywalker: 'Which Skywalker? Use a first name.',
    solo: 'Which Solo? Han, or Ben?',
    fett: 'Which Fett? Boba or Jango?',
    darth: 'Which Darth? Keep going.',
    stormtrooper: 'Name a character, not a whole army.',
    ewok: 'Name one!',
    ewoks: 'Name one!',
    wicket: 'Cute, but not on this list.',
    jyn: 'Not on this list.',
    jynerso: 'Not on this list.',
    porg: 'Not on this list.',
    porgs: 'Not on this list.',
    k2so: 'Not on this list.',
    r2: 'Keep going: R2-D2.'
  },
  mode: 'timed',
  time: 420,
  cols: 'two',
  groups: [
    { name: 'The original trilogy', items: [
      { a: 'Luke Skywalker', alias: ['luke'] },
      { a: 'Princess Leia', alias: ['leia', 'leia organa', 'general leia', 'leia skywalker', 'princess leia organa', 'lea'] },
      { a: 'Han Solo', alias: ['han'] },
      { a: 'Chewbacca', alias: ['chewie', 'chewbaca', 'chewbacca the wookiee'] },
      { a: 'Obi-Wan Kenobi', alias: ['obi wan', 'obiwan', 'obi-wan', 'kenobi', 'ben kenobi', 'old ben'] },
      { a: 'Yoda', alias: ['master yoda'] },
      { a: 'Darth Vader', alias: ['vader', 'anakin', 'anakin skywalker', 'lord vader'] },
      { a: 'R2-D2', alias: ['artoo', 'artoo-detoo'] },
      { a: 'C-3PO', alias: ['threepio', 'see-threepio', '3po'] },
      { a: 'Emperor Palpatine', alias: ['palpatine', 'the emperor', 'emperor', 'darth sidious', 'sidious', 'sheev palpatine', 'senator palpatine', 'chancellor palpatine'] },
      { a: 'Lando Calrissian', alias: ['lando'] },
      { a: 'Boba Fett', alias: ['boba'] },
      { a: 'Jabba the Hutt', alias: ['jabba', 'jabba the hut'] },
      { a: 'Grand Moff Tarkin', alias: ['tarkin', 'moff tarkin', 'governor tarkin'] },
      { a: 'Admiral Ackbar', alias: ['ackbar', 'akbar', 'admiral akbar'] }
    ]},
    { name: 'The prequels', items: [
      { a: 'Padmé Amidala', alias: ['padme', 'amidala', 'queen amidala', 'padme naberrie'] },
      { a: 'Qui-Gon Jinn', alias: ['qui gon', 'quigon', 'qui-gon', 'qui gon jin'] },
      { a: 'Mace Windu', alias: ['mace', 'windu'] },
      { a: 'Darth Maul', alias: ['maul'] },
      { a: 'Count Dooku', alias: ['dooku', 'darth tyranus', 'tyranus'] },
      { a: 'General Grievous', alias: ['grievous', 'greivous', 'general greivous'] },
      { a: 'Jango Fett', alias: ['jango'] },
      { a: 'Jar Jar Binks', alias: ['jar jar', 'jarjar', 'jar-jar'] }
    ]},
    { name: 'Sequels and series', items: [
      { a: 'Rey', alias: ['rey skywalker', 'rey palpatine', 'ray'] },
      { a: 'Finn', alias: ['fn-2187', 'fn2187'] },
      { a: 'Poe Dameron', alias: ['poe', 'dameron'] },
      { a: 'Kylo Ren', alias: ['kylo', 'ben solo'] },
      { a: 'BB-8' },
      { a: 'Supreme Leader Snoke', alias: ['snoke'] },
      { a: 'The Mandalorian', alias: ['mandalorian', 'mando', 'din djarin', 'djarin'] },
      { a: 'Grogu', alias: ['baby yoda', 'the child'] },
      { a: 'Ahsoka Tano', alias: ['ahsoka', 'asoka', 'ashoka', 'tano', 'snips'] },
      { a: 'Cassian Andor', alias: ['cassian', 'andor'] }
    ]}
  ]
},

{
  slug: 'famous-slogans',
  created: '2026-11-21T16:36:20-06:00',
  title: 'Name the Company by Its Slogan',
  sub: '48 slogans you\'ve heard a thousand times',
  blurb: 'Famous ad slogans, past and present. The slogan is your clue; name the company or brand behind it.',
  category: 'Business',
  tags: ['Companies'],
  icon: '📣',
  match: 'full',
  mode: 'timed',
  time: 480,
  cols: 'single',
  groups: [
    { name: 'Food and drink', items: [
      { a: 'McDonald\'s', hint: 'I\'m Lovin\' It', alias: ['mcdonalds', 'mickey ds'] },
      { a: 'Burger King', hint: 'Have It Your Way', alias: ['bk'] },
      { a: 'Subway', hint: 'Eat Fresh' },
      { a: 'KFC', hint: 'Finger Lickin\' Good', alias: ['kentucky fried chicken'] },
      { a: 'Taco Bell', hint: 'Think Outside the Bun' },
      { a: 'Wendy\'s', hint: 'Where\'s the Beef?', alias: ['wendys'] },
      { a: 'Chick-fil-A', hint: 'Eat Mor Chikin', alias: ['chickfila', 'chick fil a'] },
      { a: 'Little Caesars', hint: 'Pizza! Pizza!', alias: ['little caesar', 'little caesars pizza'] },
      { a: 'Papa John\'s', hint: 'Better Ingredients. Better Pizza.', alias: ['papa johns'] },
      { a: 'M&M\'s', hint: 'Melts in your mouth, not in your hands', alias: ['mms', 'm and ms', 'm ms', 'm&m'] },
      { a: 'Skittles', hint: 'Taste the Rainbow' },
      { a: 'Kit Kat', hint: 'Gimme a Break', alias: ['kitkat'] },
      { a: 'Lay\'s', hint: 'Betcha Can\'t Eat Just One', alias: ['lays'] },
      { a: 'Frosted Flakes', hint: 'They\'re Gr-r-reat!', alias: ['tony the tiger'] },
      { a: 'Rice Krispies', hint: 'Snap! Crackle! Pop!', alias: ['rice crispies'] },
      { a: 'Wheaties', hint: 'Breakfast of Champions' },
      { a: 'Maxwell House', hint: 'Good to the Last Drop' },
      { a: 'Folgers', hint: 'The Best Part of Wakin\' Up' },
      { a: 'Coca-Cola', hint: 'The Pause That Refreshes', alias: ['coke', 'coca cola'] },
      { a: 'Red Bull', hint: '___ Gives You Wings', alias: ['redbull'] },
      { a: 'Sprite', hint: 'Obey Your Thirst' },
      { a: 'Budweiser', hint: 'The King of Beers', alias: ['bud'] },
      { a: 'Morton Salt', hint: 'When It Rains It Pours', alias: ['morton'] }
    ]},
    { name: 'Money and insurance', items: [
      { a: 'State Farm', hint: 'Like a good neighbor, ___ is there' },
      { a: 'Allstate', hint: 'You\'re in Good Hands' },
      { a: 'GEICO', hint: '15 minutes could save you 15% or more on car insurance' },
      { a: 'Capital One', hint: 'What\'s in Your Wallet?' },
      { a: 'Mastercard', hint: 'There are some things money can\'t buy. For everything else...', alias: ['master card'] },
      { a: 'Visa', hint: 'It\'s Everywhere You Want to Be' },
      { a: 'American Express', hint: 'Don\'t Leave Home Without It', alias: ['amex'] }
    ]},
    { name: 'Shopping, tech and cars', items: [
      { a: 'Nike', hint: 'Just Do It' },
      { a: 'Adidas', hint: 'Impossible Is Nothing' },
      { a: 'Apple', hint: 'Think Different' },
      { a: 'Verizon', hint: 'Can You Hear Me Now?', alias: ['verizon wireless'] },
      { a: 'Target', hint: 'Expect More. Pay Less.' },
      { a: 'Walmart', hint: 'Save Money. Live Better.', alias: ['wal-mart', 'wal mart'] },
      { a: 'The Home Depot', hint: 'More Saving. More Doing.', alias: ['home depot'] },
      { a: 'BMW', hint: 'The Ultimate Driving Machine' },
      { a: 'Chevrolet', hint: 'Like a Rock', alias: ['chevy'] },
      { a: 'Avis', hint: 'We Try Harder', alias: ['avis car rental'] },
      { a: 'United Airlines', hint: 'Fly the Friendly Skies', alias: ['united'] }
    ]},
    { name: 'Everything else', items: [
      { a: 'L\'Oréal', hint: 'Because You\'re Worth It', alias: ['loreal', 'l oreal'] },
      { a: 'Gillette', hint: 'The Best a Man Can Get' },
      { a: 'Bounty', hint: 'The Quicker Picker-Upper' },
      { a: 'Energizer', hint: 'It keeps going and going and going', alias: ['energizer bunny'] },
      { a: 'De Beers', hint: 'A Diamond Is Forever', alias: ['debeers'] },
      { a: 'Disneyland', hint: 'The Happiest Place on Earth', alias: ['disney', 'disney world'] },
      { a: 'Hallmark', hint: 'When You Care Enough to Send the Very Best' }
    ]}
  ]
},

{
  // Week 14 lines: BetMGM column of VegasInsider's Week 14 odds matrix
  // (vegasinsider.com/nfl/nfl-week-14-odds-2026/, updated Dec 8, 2026), read
  // Dec 8. BetMGM's own blog had no per-game spread pages for this week; its
  // Steelers-Jaguars (PIT +6.5) and expert-picks (KC -2.5) pages agree.
  slug: 'line-game',               // permanent: the weekly link never changes
  created: '2026-11-17T13:18:48-06:00',
  featured: true,                  // weekly and time-sensitive: shown in the hub's "This week" section
  scoreKey: 'line-game-2026-w14',  // per-week best scores
  type: 'lines',
  title: 'NFL Line Game: Week 14',
  sub: 'Lock in each spread as you go',
  blurb: 'For each of the 15 Week 14 games: pick the favorite, type the points, then Lock in. It grades that game right away. Within one point of the real Vegas line counts. BetMGM lines as of Dec 8.',
  category: 'Sports',
  tags: ['NFL', 'Football', 'Betting', 'This Season'],
  mode: 'chill',
  time: 300,
  modes: ['chill', 'timed'],
  cols: 'single',
  groups: [
    { name: 'Thursday', note: 'Dec 10', items: [
      { a: 'Vikings @ Patriots', away: 'Vikings', home: 'Patriots', aw: 'MIN', hm: 'NE', line: 5 }
    ]},
    { name: 'Sunday', note: 'Dec 13', items: [
      { a: 'Falcons @ Browns', away: 'Falcons', home: 'Browns', aw: 'ATL', hm: 'CLE', line: -4.5 },
      { a: 'Titans @ Lions', away: 'Titans', home: 'Lions', aw: 'TEN', hm: 'DET', line: -9 },
      { a: 'Bears @ Dolphins', away: 'Bears', home: 'Dolphins', aw: 'CHI', hm: 'MIA', line: 17 },
      { a: 'Broncos @ Jets', away: 'Broncos', home: 'Jets', aw: 'DEN', hm: 'NYJ', line: 3 },
      { a: 'Colts @ Eagles', away: 'Colts', home: 'Eagles', aw: 'IND', hm: 'PHI', line: -3 },
      { a: 'Texans @ Commanders', away: 'Texans', home: 'Commanders', aw: 'HOU', hm: 'WAS', line: 2.5 },
      { a: 'Chiefs @ Bengals', away: 'Chiefs', home: 'Bengals', aw: 'KC', hm: 'CIN', line: 2.5 },
      { a: 'Saints @ Panthers', away: 'Saints', home: 'Panthers', aw: 'NO', hm: 'CAR', line: -5.5 },
      { a: 'Buccaneers @ Ravens', away: 'Buccaneers', home: 'Ravens', aw: 'TB', hm: 'BAL', line: -2.5 },
      { a: 'Chargers @ Raiders', away: 'Chargers', home: 'Raiders', aw: 'LAC', hm: 'LV', line: -3.5 },
      { a: 'Giants @ Seahawks', away: 'Giants', home: 'Seahawks', aw: 'NYG', hm: 'SEA', line: -6.5 },
      { a: 'Rams @ 49ers', away: 'Rams', home: '49ers', aw: 'LAR', hm: 'SF', line: -6.5 },
      { a: 'Bills @ Packers', away: 'Bills', home: 'Packers', aw: 'BUF', hm: 'GB', line: 2.5 }
    ]},
    { name: 'Monday', note: 'Dec 14', items: [
      { a: 'Steelers @ Jaguars', away: 'Steelers', home: 'Jaguars', aw: 'PIT', hm: 'JAX', line: -6.5 }
    ]}
  ]
},


{
  // 2017 World Series 25-man roster. Names and groupings from the official
  // MLB.com roster announcement (Oct 23, 2017); same 25 names on Wikipedia's
  // 2017 Houston Astros season postseason table and Baseball-Reference's
  // 2017 World Series page. Wikipedia lists Beltrán as DH and González as an
  // outfielder; this quiz follows the club's own groups (Beltrán in the
  // outfield, González in the infield). Jersey numbers from that Wikipedia
  // World Series table, checked against Baseball Almanac's 2017 uniform list.
  // Jake Marisnick (thumb) and Tony Sipp were on the club but not this roster;
  // Tyler White was on the ALDS roster only.
  slug: '2017-astros-ws-roster',
  created: '2026-11-23T17:56:20-06:00',
  title: '2017 Astros World Series Roster',
  sub: 'The 25-man roster that beat the Dodgers',
  blurb: 'Every player on Houston\'s active roster for the 2017 World Series, the first title in franchise history. George Springer was named MVP. Jersey numbers are your clue.',
  category: 'Sports',
  tags: ['MLB', 'Baseball', 'Throwback', 'Champions'],
  mode: 'timed',
  time: 360,
  cols: 'multi',
  nope: {
    jakemarisnick: 'Marisnick was on the club, but a thumb injury kept him off the World Series roster.',
    marisnick: 'Marisnick was on the club, but a thumb injury kept him off the World Series roster.',
    tonysipp: 'Sipp pitched for Houston in 2017, but he was not on the World Series roster.',
    sipp: 'Sipp pitched for Houston in 2017, but he was not on the World Series roster.',
    tylerwhite: 'White was on the ALDS roster, but not the World Series one.',
    ajhinch: 'That\'s the manager. Name a player.',
    hinch: 'That\'s the manager. Name a player.'
  },
  groups: [
    { name: 'Pitchers', note: '12', items: [
      { a: 'Chris Devenski', hint: '#47', alias: ['devo'] },
      { a: 'Ken Giles', hint: '#53' },
      { a: 'Luke Gregerson', hint: '#44' },
      { a: 'Will Harris', hint: '#36' },
      { a: 'Dallas Keuchel', hint: '#60' },
      { a: 'Francisco Liriano', hint: '#46' },
      { a: 'Lance McCullers Jr.', hint: '#43', alias: ['lance mccullers', 'mccullers'] },
      { a: 'Collin McHugh', hint: '#31', alias: ['colin mchugh'] },
      { a: 'Charlie Morton', hint: '#50' },
      { a: 'Joe Musgrove', hint: '#59' },
      { a: 'Brad Peacock', hint: '#41' },
      { a: 'Justin Verlander', hint: '#35', alias: ['jv'] }
    ]},
    { name: 'Catchers', note: '3', items: [
      { a: 'Juan Centeno', hint: '#30' },
      { a: 'Evan Gattis', hint: '#11', alias: ['el oso blanco', 'oso blanco', 'el oso'] },
      { a: 'Brian McCann', hint: '#16' }
    ]},
    { name: 'Infielders', note: '5', items: [
      { a: 'Jose Altuve', hint: '#27', alias: ['touve'] },
      { a: 'Alex Bregman', hint: '#2' },
      { a: 'Carlos Correa', hint: '#1' },
      { a: 'Marwin González', hint: '#9', alias: ['marwin gonzalez'] },
      { a: 'Yuli Gurriel', hint: '#10', alias: ['gourriel', 'yulieski', 'yulieski gurriel', 'yuli gourriel', 'yulieski gourriel'] }
    ]},
    { name: 'Outfielders', note: '5', items: [
      { a: 'Carlos Beltrán', hint: '#15', alias: ['carlos beltran'] },
      { a: 'Derek Fisher', hint: '#21' },
      { a: 'Cameron Maybin', hint: '#3' },
      { a: 'Josh Reddick', hint: '#22' },
      { a: 'George Springer', hint: '#4' }
    ]}
  ]
},


{
  // For Jamesyn (10). 8 planets in order from the Sun (NASA science.nasa.gov/solar-system/planets)
  // plus 12 well-known moons (NASA Moons: Facts and Space Place "How Many Moons"). Charon is
  // included only with Pluto clearly labeled as a dwarf planet. Pluto itself is not an answer;
  // it gets a friendly nope, as do the other official dwarf planets.
  slug: 'planets-and-moons',
  created: '2026-11-23T18:06:54-06:00',
  title: 'Planets and Moons',
  sub: 'The 8 planets and 12 famous moons',
  blurb: 'Name the 8 planets, from closest to the Sun to farthest, and 12 famous moons. Each moon\'s clue is the world it orbits.',
  category: 'Science',
  tags: ['Kids', 'Space'],
  icon: '🪐',
  mode: 'chill',
  time: 600,
  cols: 'two',
  nope: {
    pluto: 'Pluto is a dwarf planet now. Can you name the 8 planets?',
    ceres: 'Ceres is a dwarf planet. This quiz is the 8 planets and some famous moons.',
    haumea: 'Haumea is a dwarf planet. This quiz is the 8 planets and some famous moons.',
    makemake: 'Makemake is a dwarf planet. This quiz is the 8 planets and some famous moons.',
    eris: 'Eris is a dwarf planet. This quiz is the 8 planets and some famous moons.',
    sun: 'The Sun is a star, not a planet!',
    thesun: 'The Sun is a star, not a planet!'
  },
  groups: [
    { name: 'Planets', note: '8', items: [
      { a: 'Mercury', rk: '1', hint: '1st from the Sun', alias: ['mercery', 'murcury', 'mercurry'] },
      { a: 'Venus', rk: '2', hint: '2nd from the Sun', alias: ['venis'] },
      { a: 'Earth', rk: '3', hint: '3rd from the Sun', alias: ['the earth', 'terra'] },
      { a: 'Mars', rk: '4', hint: '4th from the Sun' },
      { a: 'Jupiter', rk: '5', hint: '5th from the Sun', alias: ['jupitor', 'jupter', 'jupitter'] },
      { a: 'Saturn', rk: '6', hint: '6th from the Sun', alias: ['satturn', 'satern', 'saturns'] },
      { a: 'Uranus', rk: '7', hint: '7th from the Sun', alias: ['uranas'] },
      { a: 'Neptune', rk: '8', hint: '8th from the Sun', alias: ['neptun', 'neptuene', 'neptoon'] }
    ]},
    { name: 'Famous Moons', note: '12', items: [
      { a: 'The Moon', hint: 'Earth', alias: ['moon', 'the moon', 'luna'] },
      { a: 'Phobos', hint: 'Mars', alias: ['phobus', 'fobos'] },
      { a: 'Deimos', hint: 'Mars', alias: ['diemos', 'deimus'] },
      { a: 'Io', hint: 'Jupiter', alias: ['eye oh'] },
      { a: 'Europa', hint: 'Jupiter' },
      { a: 'Ganymede', hint: 'Jupiter', alias: ['ganymed', 'ganymid'] },
      { a: 'Callisto', hint: 'Jupiter', alias: ['calisto', 'kalisto'] },
      { a: 'Titan', hint: 'Saturn' },
      { a: 'Enceladus', hint: 'Saturn', alias: ['enceladous', 'enseladus'] },
      { a: 'Miranda', hint: 'Uranus' },
      { a: 'Triton', hint: 'Neptune' },
      { a: 'Charon', hint: 'Pluto (a dwarf planet)', alias: ['sharon'] }
    ]}
  ]
},

{
  // For Jamesyn (10). 7 continents by land area (CIA World Factbook landmass rankings)
  // and 5 oceans by surface area (NOAA). Australia accepts Oceania; the Southern Ocean
  // accepts Antarctic / Antarctic Ocean. match: 'full' so "America" does not fill both
  // Americas and bare "Ocean" does not fill all five oceans; aliases allow "Pacific"
  // or "Pacific Ocean".
  slug: 'continents-and-oceans',
  created: '2026-11-23T18:06:54-06:00',
  title: 'Continents and Oceans',
  sub: 'All 7 continents and all 5 oceans',
  blurb: 'Name all 7 continents and all 5 oceans. The clue is how they rank by size, from largest to smallest.',
  category: 'Geography',
  tags: ['World', 'Kids'],
  mode: 'chill',
  time: 480,
  cols: 'two',
  match: 'full',
  nope: {
    greenland: 'Greenland is a very big island, but it is not a continent.',
    zealandia: 'Some scientists talk about Zealandia, but this quiz uses the 7 continents most people learn in school.',
    centralamerica: 'Central America is part of North America.',
    mediterranean: 'That\'s a sea, not an ocean!',
    mediterraneansea: 'That\'s a sea, not an ocean!',
    caribbean: 'That\'s a sea, not an ocean!',
    caribbeansea: 'That\'s a sea, not an ocean!',
    caspian: 'That\'s a sea, not an ocean!',
    caspiansea: 'That\'s a sea, not an ocean!'
  },
  groups: [
    { name: 'Continents', note: '7', items: [
      { a: 'Asia', rk: '1', hint: 'Largest continent' },
      { a: 'Africa', rk: '2', hint: '2nd largest', alias: ['afrika'] },
      { a: 'North America', rk: '3', hint: '3rd largest' },
      { a: 'South America', rk: '4', hint: '4th largest' },
      { a: 'Antarctica', rk: '5', hint: '5th largest', alias: ['antartica', 'antartika'] },
      { a: 'Europe', rk: '6', hint: '6th largest' },
      { a: 'Australia', rk: '7', hint: 'Smallest continent', alias: ['oceania', 'austrailia', 'australia'] }
    ]},
    { name: 'Oceans', note: '5', items: [
      { a: 'Pacific Ocean', rk: '1', hint: 'Largest ocean', alias: ['pacific', 'the pacific', 'the pacific ocean'] },
      { a: 'Atlantic Ocean', rk: '2', hint: '2nd largest', alias: ['atlantic', 'the atlantic', 'the atlantic ocean'] },
      { a: 'Indian Ocean', rk: '3', hint: '3rd largest', alias: ['indian', 'the indian', 'the indian ocean'] },
      { a: 'Southern Ocean', rk: '4', hint: '4th largest', alias: ['southern', 'the southern', 'the southern ocean', 'antarctic', 'antarctic ocean', 'the antarctic', 'the antarctic ocean'] },
      { a: 'Arctic Ocean', rk: '5', hint: 'Smallest ocean', alias: ['arctic', 'the arctic', 'the arctic ocean'] }
    ]}
  ]
},

{
  // All 32 NFL teams by division, 2026 season alignment. Nickname or (unshared) city alone counts.
  slug: 'nfl-teams',
  created: '2026-11-26T00:05:33-06:00',
  title: 'NFL Teams',
  sub: 'Name all 32',
  blurb: 'Every NFL team, grouped by division (2026 season). The team name or its city counts, unless two teams share the city.',
  category: 'Sports',
  tags: ['NFL', 'Football'],
  match: 'full',
  nope: {
    redskins: 'They\'re the Washington Commanders now.',
    footballteam: 'They\'re the Washington Commanders now.',
    newyork: 'Two teams play there. Which one?',
    losangeles: 'Two teams play there. Which one?',
    la: 'Two teams play there. Which one?',
    oilers: 'The Oilers became the Tennessee Titans.'
  },
  mode: 'timed',
  time: 360,
  cols: 'four',
  groups: [
    { name: 'AFC East', items: [
      { a: 'Buffalo Bills', alias: ['bills', 'buffalo'] },
      { a: 'Miami Dolphins', alias: ['dolphins', 'miami'] },
      { a: 'New England Patriots', alias: ['patriots', 'new england', 'pats'] },
      { a: 'New York Jets', alias: ['jets', 'ny jets'] }
    ]},
    { name: 'AFC North', items: [
      { a: 'Baltimore Ravens', alias: ['ravens', 'baltimore'] },
      { a: 'Cincinnati Bengals', alias: ['bengals', 'cincinnati', 'cincy'] },
      { a: 'Cleveland Browns', alias: ['browns', 'cleveland'] },
      { a: 'Pittsburgh Steelers', alias: ['steelers', 'pittsburgh'] }
    ]},
    { name: 'AFC South', items: [
      { a: 'Houston Texans', alias: ['texans', 'houston'] },
      { a: 'Indianapolis Colts', alias: ['colts', 'indianapolis', 'indy'] },
      { a: 'Jacksonville Jaguars', alias: ['jaguars', 'jacksonville', 'jags'] },
      { a: 'Tennessee Titans', alias: ['titans', 'tennessee'] }
    ]},
    { name: 'AFC West', items: [
      { a: 'Denver Broncos', alias: ['broncos', 'denver'] },
      { a: 'Kansas City Chiefs', alias: ['chiefs', 'kansas city', 'kc', 'kc chiefs'] },
      { a: 'Las Vegas Raiders', alias: ['raiders', 'las vegas', 'vegas', 'oakland raiders', 'oakland'] },
      { a: 'Los Angeles Chargers', alias: ['chargers', 'la chargers', 'san diego chargers', 'bolts'] }
    ]},
    { name: 'NFC East', items: [
      { a: 'Dallas Cowboys', alias: ['cowboys', 'dallas'] },
      { a: 'New York Giants', alias: ['giants', 'ny giants', 'big blue'] },
      { a: 'Philadelphia Eagles', alias: ['eagles', 'philadelphia', 'philly'] },
      { a: 'Washington Commanders', alias: ['commanders', 'washington'] }
    ]},
    { name: 'NFC North', items: [
      { a: 'Chicago Bears', alias: ['bears', 'chicago'] },
      { a: 'Detroit Lions', alias: ['lions', 'detroit'] },
      { a: 'Green Bay Packers', alias: ['packers', 'green bay', 'pack'] },
      { a: 'Minnesota Vikings', alias: ['vikings', 'minnesota'] }
    ]},
    { name: 'NFC South', items: [
      { a: 'Atlanta Falcons', alias: ['falcons', 'atlanta'] },
      { a: 'Carolina Panthers', alias: ['panthers', 'carolina'] },
      { a: 'New Orleans Saints', alias: ['saints', 'new orleans'] },
      { a: 'Tampa Bay Buccaneers', alias: ['buccaneers', 'tampa bay', 'tampa', 'bucs', 'buccs', 'tampa bay bucs'] }
    ]},
    { name: 'NFC West', items: [
      { a: 'Arizona Cardinals', alias: ['cardinals', 'arizona'] },
      { a: 'Los Angeles Rams', alias: ['rams', 'la rams', 'st louis rams'] },
      { a: 'San Francisco 49ers', alias: ['49ers', 'san francisco', 'niners', 'forty niners', 'fortyniners', 'sf', 'sf 49ers', 'san francisco forty niners'] },
      { a: 'Seattle Seahawks', alias: ['seahawks', 'seattle', 'hawks'] }
    ]}
  ]
},

{
  // All 30 NBA teams by division, 2026-27 season.
  slug: 'nba-teams',
  created: '2026-11-26T00:05:33-06:00',
  title: 'NBA Teams',
  sub: 'Name all 30',
  blurb: 'Every NBA team, grouped by division (2026–27 season). The team name or its city counts, unless two teams share the city.',
  category: 'Sports',
  tags: ['NBA', 'Basketball'],
  match: 'full',
  nope: {
    supersonics: 'The Sonics left Seattle and became the Oklahoma City Thunder.',
    sonics: 'The Sonics left Seattle and became the Oklahoma City Thunder.',
    bobcats: 'The Bobcats are the Charlotte Hornets now.',
    newjerseynets: 'The Nets moved to Brooklyn.',
    losangeles: 'Two teams play there. Which one?',
    la: 'Two teams play there. Which one?'
  },
  mode: 'timed',
  time: 360,
  cols: 'two',
  groups: [
    { name: 'Atlantic', items: [
      { a: 'Boston Celtics', alias: ['celtics', 'boston'] },
      { a: 'Brooklyn Nets', alias: ['nets', 'brooklyn'] },
      { a: 'New York Knicks', alias: ['knicks', 'new york', 'ny knicks', 'knickerbockers', 'ny'] },
      { a: 'Philadelphia 76ers', alias: ['76ers', 'philadelphia', 'sixers', 'seventy sixers', 'philly', 'philadelphia sixers'] },
      { a: 'Toronto Raptors', alias: ['raptors', 'toronto'] }
    ]},
    { name: 'Central', items: [
      { a: 'Chicago Bulls', alias: ['bulls', 'chicago'] },
      { a: 'Cleveland Cavaliers', alias: ['cavaliers', 'cleveland', 'cavs'] },
      { a: 'Detroit Pistons', alias: ['pistons', 'detroit'] },
      { a: 'Indiana Pacers', alias: ['pacers', 'indiana', 'indy'] },
      { a: 'Milwaukee Bucks', alias: ['bucks', 'milwaukee'] }
    ]},
    { name: 'Southeast', items: [
      { a: 'Atlanta Hawks', alias: ['hawks', 'atlanta'] },
      { a: 'Charlotte Hornets', alias: ['hornets', 'charlotte'] },
      { a: 'Miami Heat', alias: ['heat', 'miami'] },
      { a: 'Orlando Magic', alias: ['magic', 'orlando'] },
      { a: 'Washington Wizards', alias: ['wizards', 'washington', 'dc', 'wiz'] }
    ]},
    { name: 'Northwest', items: [
      { a: 'Denver Nuggets', alias: ['nuggets', 'denver'] },
      { a: 'Minnesota Timberwolves', alias: ['timberwolves', 'minnesota', 'wolves', 'twolves', 't-wolves'] },
      { a: 'Oklahoma City Thunder', alias: ['thunder', 'oklahoma city', 'okc'] },
      { a: 'Portland Trail Blazers', alias: ['trail blazers', 'portland', 'blazers', 'trailblazers', 'portland trailblazers'] },
      { a: 'Utah Jazz', alias: ['jazz', 'utah'] }
    ]},
    { name: 'Pacific', items: [
      { a: 'Golden State Warriors', alias: ['warriors', 'golden state', 'dubs', 'gsw'] },
      { a: 'Los Angeles Clippers', alias: ['clippers', 'la clippers'] },
      { a: 'Los Angeles Lakers', alias: ['lakers', 'la lakers'] },
      { a: 'Phoenix Suns', alias: ['suns', 'phoenix'] },
      { a: 'Sacramento Kings', alias: ['kings', 'sacramento'] }
    ]},
    { name: 'Southwest', items: [
      { a: 'Dallas Mavericks', alias: ['mavericks', 'dallas', 'mavs'] },
      { a: 'Houston Rockets', alias: ['rockets', 'houston'] },
      { a: 'Memphis Grizzlies', alias: ['grizzlies', 'memphis', 'grizz'] },
      { a: 'New Orleans Pelicans', alias: ['pelicans', 'new orleans', 'pels', 'nola'] },
      { a: 'San Antonio Spurs', alias: ['spurs', 'san antonio'] }
    ]}
  ]
},

{
  // All 30 MLB teams by division, 2026 season. The Athletics have no city in their name (Sacramento 2025-27, Las Vegas planned).
  slug: 'mlb-teams',
  created: '2026-11-26T00:05:33-06:00',
  title: 'MLB Teams',
  sub: 'Name all 30',
  blurb: 'Every Major League Baseball team, grouped by division (2026 season). The team name or its city counts, unless two teams share the city.',
  category: 'Sports',
  tags: ['MLB', 'Baseball'],
  match: 'full',
  nope: {
    indians: 'They\'re the Cleveland Guardians now.',
    expos: 'The Expos moved and became the Washington Nationals.',
    devilrays: 'They dropped the "Devil" and are the Tampa Bay Rays now.',
    sox: 'Two teams are the Sox. Which one?',
    newyork: 'Two teams play there. Which one?',
    chicago: 'Two teams play there. Which one?',
    losangeles: 'Two teams play there. Which one?'
  },
  mode: 'timed',
  time: 360,
  cols: 'two',
  groups: [
    { name: 'AL East', items: [
      { a: 'Baltimore Orioles', alias: ['orioles', 'baltimore', 'os', 'o\'s'] },
      { a: 'Boston Red Sox', alias: ['red sox', 'boston', 'redsox', 'bosox'] },
      { a: 'New York Yankees', alias: ['yankees', 'yanks', 'ny yankees', 'bronx bombers'] },
      { a: 'Tampa Bay Rays', alias: ['rays', 'tampa bay', 'tampa', 'tampa bay devil rays'] },
      { a: 'Toronto Blue Jays', alias: ['blue jays', 'toronto', 'jays', 'bluejays'] }
    ]},
    { name: 'AL Central', items: [
      { a: 'Chicago White Sox', alias: ['white sox', 'whitesox', 'chisox'] },
      { a: 'Cleveland Guardians', alias: ['guardians', 'cleveland'] },
      { a: 'Detroit Tigers', alias: ['tigers', 'detroit'] },
      { a: 'Kansas City Royals', alias: ['royals', 'kansas city', 'kc', 'kc royals'] },
      { a: 'Minnesota Twins', alias: ['twins', 'minnesota'] }
    ]},
    { name: 'AL West', items: [
      { a: 'Athletics', alias: ['a\'s', 'as', 'oakland athletics', 'oakland a\'s', 'oakland as', 'oakland', 'sacramento athletics', 'sacramento', 'las vegas athletics', 'the a\'s'] },
      { a: 'Houston Astros', alias: ['astros', 'houston'] },
      { a: 'Los Angeles Angels', alias: ['angels', 'halos', 'anaheim angels', 'anaheim', 'la angels', 'los angeles angels of anaheim'] },
      { a: 'Seattle Mariners', alias: ['mariners', 'seattle'] },
      { a: 'Texas Rangers', alias: ['rangers', 'texas'] }
    ]},
    { name: 'NL East', items: [
      { a: 'Atlanta Braves', alias: ['braves', 'atlanta'] },
      { a: 'Miami Marlins', alias: ['marlins', 'miami'] },
      { a: 'New York Mets', alias: ['mets', 'ny mets', 'amazins'] },
      { a: 'Philadelphia Phillies', alias: ['phillies', 'philadelphia', 'phils', 'philly', 'fightin phils'] },
      { a: 'Washington Nationals', alias: ['nationals', 'washington', 'nats', 'dc'] }
    ]},
    { name: 'NL Central', items: [
      { a: 'Chicago Cubs', alias: ['cubs', 'cubbies'] },
      { a: 'Cincinnati Reds', alias: ['reds', 'cincinnati'] },
      { a: 'Milwaukee Brewers', alias: ['brewers', 'milwaukee', 'brew crew'] },
      { a: 'Pittsburgh Pirates', alias: ['pirates', 'pittsburgh', 'bucs'] },
      { a: 'St. Louis Cardinals', alias: ['cardinals', 'st. louis', 'saint louis cardinals', 'st louis cardinals', 'cards', 'stl', 'st louis', 'saint louis', 'redbirds'] }
    ]},
    { name: 'NL West', items: [
      { a: 'Arizona Diamondbacks', alias: ['diamondbacks', 'arizona', 'dbacks', 'd-backs', 'd backs', 'snakes'] },
      { a: 'Colorado Rockies', alias: ['rockies', 'colorado'] },
      { a: 'Los Angeles Dodgers', alias: ['dodgers', 'la dodgers'] },
      { a: 'San Diego Padres', alias: ['padres', 'san diego', 'friars'] },
      { a: 'San Francisco Giants', alias: ['giants', 'san francisco', 'sf giants', 'sf'] }
    ]}
  ]
},

{
  // All 32 NHL teams by division, 2026-27 season. Utah Hockey Club became the Utah Mammoth in 2025.
  slug: 'nhl-teams',
  created: '2026-11-26T00:05:33-06:00',
  title: 'NHL Teams',
  sub: 'Name all 32',
  blurb: 'Every NHL team, grouped by division (2026–27 season). The team name or its city counts, unless two teams share the city.',
  category: 'Sports',
  tags: ['NHL', 'Hockey'],
  match: 'full',
  nope: {
    coyotes: 'The Coyotes left Arizona. That franchise is now the Utah Mammoth.',
    arizonacoyotes: 'The Coyotes left Arizona. That franchise is now the Utah Mammoth.',
    nordiques: 'The Nordiques became the Colorado Avalanche.',
    whalers: 'The Whalers became the Carolina Hurricanes.',
    thrashers: 'The Thrashers became the Winnipeg Jets.',
    newyork: 'Two teams play there. Which one?'
  },
  mode: 'timed',
  time: 360,
  cols: 'two',
  groups: [
    { name: 'Atlantic', items: [
      { a: 'Boston Bruins', alias: ['bruins', 'boston', 'bs', 'b\'s'] },
      { a: 'Buffalo Sabres', alias: ['sabres', 'buffalo'] },
      { a: 'Detroit Red Wings', alias: ['red wings', 'detroit', 'wings', 'redwings'] },
      { a: 'Florida Panthers', alias: ['panthers', 'florida'] },
      { a: 'Montreal Canadiens', alias: ['canadiens', 'montreal', 'habs', 'montreal canadians', 'canadians', 'montréal canadiens'] },
      { a: 'Ottawa Senators', alias: ['senators', 'ottawa', 'sens'] },
      { a: 'Tampa Bay Lightning', alias: ['lightning', 'tampa bay', 'bolts', 'tampa'] },
      { a: 'Toronto Maple Leafs', alias: ['maple leafs', 'toronto', 'leafs', 'mapleleafs'] }
    ]},
    { name: 'Metropolitan', items: [
      { a: 'Carolina Hurricanes', alias: ['hurricanes', 'carolina', 'canes'] },
      { a: 'Columbus Blue Jackets', alias: ['blue jackets', 'columbus', 'jackets', 'cbj', 'bluejackets'] },
      { a: 'New Jersey Devils', alias: ['devils', 'new jersey'] },
      { a: 'New York Islanders', alias: ['islanders', 'isles', 'ny islanders'] },
      { a: 'New York Rangers', alias: ['rangers', 'ny rangers', 'blueshirts'] },
      { a: 'Philadelphia Flyers', alias: ['flyers', 'philadelphia', 'philly'] },
      { a: 'Pittsburgh Penguins', alias: ['penguins', 'pittsburgh', 'pens'] },
      { a: 'Washington Capitals', alias: ['capitals', 'washington', 'caps', 'dc'] }
    ]},
    { name: 'Central', items: [
      { a: 'Chicago Blackhawks', alias: ['blackhawks', 'chicago', 'hawks', 'black hawks'] },
      { a: 'Colorado Avalanche', alias: ['avalanche', 'colorado', 'avs'] },
      { a: 'Dallas Stars', alias: ['stars', 'dallas'] },
      { a: 'Minnesota Wild', alias: ['wild', 'minnesota'] },
      { a: 'Nashville Predators', alias: ['predators', 'nashville', 'preds'] },
      { a: 'St. Louis Blues', alias: ['blues', 'st. louis', 'saint louis blues', 'st louis blues', 'stl'] },
      { a: 'Utah Mammoth', alias: ['mammoth', 'utah', 'utah hockey club', 'utah hc'] },
      { a: 'Winnipeg Jets', alias: ['jets', 'winnipeg'] }
    ]},
    { name: 'Pacific', items: [
      { a: 'Anaheim Ducks', alias: ['ducks', 'anaheim'] },
      { a: 'Calgary Flames', alias: ['flames', 'calgary'] },
      { a: 'Edmonton Oilers', alias: ['oilers', 'edmonton'] },
      { a: 'Los Angeles Kings', alias: ['kings', 'los angeles', 'la kings'] },
      { a: 'San Jose Sharks', alias: ['sharks', 'san jose'] },
      { a: 'Seattle Kraken', alias: ['kraken', 'seattle'] },
      { a: 'Vancouver Canucks', alias: ['canucks', 'vancouver'] },
      { a: 'Vegas Golden Knights', alias: ['golden knights', 'vegas', 'las vegas golden knights', 'las vegas', 'knights', 'vgk'] }
    ]}
  ]
},

{
  // Wikipedia "List of best-selling video games in the United States by year" (read 2026-11-26).
  // 1998 on is Circana (formerly NPD) annual US unit/dollar charts; 1980-1997 are manufacturer and press figures cited there.
  // Skipped: 1984, 1985 (no data on the list) and 1989 ("Unknown"). Space Invaders led 1980-81 and Donkey Kong Country 1994-95, one row each.
  // Steven: too hard to get every subtitle. A series name fills the whole series: "call of duty" fills every CoD, "mario" every Mario, "donkey kong" both DKs. Subtitles still fill just their own row.
  slug: 'best-selling-video-game-by-year',
  created: '2026-11-26T00:05:33-06:00',
  title: 'No. 1 Video Game Every Year',
  sub: 'America\'s best-seller, 1980–2025',
  blurb: 'The best-selling video game in the U.S. each year from 1980 to 2025 (Circana/NPD charts from 1998). The year and publisher are your clues. A few early years with no reliable figures are left out.',
  category: 'Games',
  tags: ['Video Games', 'All-Time'],
  icon: '🕹️',
  match: 'full',
  nope: {
    fortnite: 'Fortnite is free to play, so it doesn\'t show up on sales charts.',
    minecraft: 'Huge seller over time, but never the No. 1 game of a single year here.',
    wiisports: 'Wii Sports came bundled with the console, so it doesn\'t count on the sales charts.',
    tetris: 'Not a No. 1 for a year on this list.'
  },
  mode: 'timed',
  time: 540,
  cols: 'two',
  groups: [
    { name: '1980–1997', note: 'Before Circana', items: [
      { a: 'Space Invaders', rk: '1980', hint: 'Atari · #1 in 1980 and 1981' },
      { a: 'Pac-Man', rk: '1982', hint: 'Atari', alias: ['pacman', 'pac man'] },
      { a: 'Ms. Pac-Man', rk: '1983', hint: 'Atari', alias: ['ms pacman', 'ms pac man', 'miss pac man', 'miss pacman', 'mrs pac man', 'mrs pacman', 'pac man', 'pacman'] },
      { a: 'Super Mario Bros.', rk: '1986', hint: 'Nintendo · NES', alias: ['super mario brothers', 'super mario bros', 'mario', 'super mario'] },
      { a: 'The Legend of Zelda', rk: '1987', hint: 'Nintendo · NES', alias: ['zelda', 'legend of zelda'] },
      { a: 'Super Mario Bros. / Duck Hunt', rk: '1988', hint: 'Nintendo · NES', alias: ['duck hunt', 'super mario bros duck hunt', 'mario duck hunt', 'super mario brothers duck hunt', 'mario', 'super mario', 'super mario bros', 'super mario brothers'] },
      { a: 'Super Mario Bros. 3', rk: '1990', hint: 'Nintendo · NES', alias: ['super mario brothers 3', 'mario 3', 'smb3', 'super mario 3', 'mario', 'super mario', 'super mario bros', 'super mario brothers'] },
      { a: 'Sonic the Hedgehog', rk: '1991', hint: 'Sega · Genesis', alias: ['sonic', 'sonic the hedgehog'] },
      { a: 'Sonic the Hedgehog 2', rk: '1992', hint: 'Sega · Genesis', alias: ['sonic 2', 'sonic', 'sonic the hedgehog'] },
      { a: 'Mortal Kombat', rk: '1993', hint: 'Acclaim', alias: ['mortal combat'] },
      { a: 'Donkey Kong Country', rk: '1994', hint: 'Nintendo · #1 in 1994 and 1995', alias: ['dkc', 'donkey kong', 'dk'] },
      { a: 'Super Mario 64', rk: '1996', hint: 'Nintendo · N64', alias: ['mario 64', 'sm64', 'mario', 'super mario'] },
      { a: 'Mario Kart 64', rk: '1997', hint: 'Nintendo · N64', alias: ['mk64', 'mario'] }
    ]},
    { name: '1998–2025', note: 'Circana / NPD', items: [
      { a: 'The Legend of Zelda: Ocarina of Time', rk: '1998', hint: 'Nintendo', alias: ['ocarina of time', 'zelda ocarina of time', 'ocarina', 'zelda', 'legend of zelda'] },
      { a: 'Donkey Kong 64', rk: '1999', hint: 'Nintendo', alias: ['dk64', 'dk 64', 'donkey kong', 'dk'] },
      { a: 'Pokémon Gold and Silver', rk: '2000', hint: 'Nintendo', alias: ['pokemon gold', 'pokemon silver', 'pokemon gold silver', 'pokemon gold and silver', 'pokemon gold/silver', 'gold and silver', 'pokemon'] },
      { a: 'Madden NFL 2002', rk: '2001', hint: 'Electronic Arts', alias: ['madden 2002', 'madden 02', 'madden nfl 02', 'madden', 'madden nfl'] },
      { a: 'Grand Theft Auto: Vice City', rk: '2002', hint: 'Rockstar Games', alias: ['gta vice city', 'vice city', 'gta vc', 'grand theft auto', 'gta'] },
      { a: 'Madden NFL 2004', rk: '2003', hint: 'Electronic Arts', alias: ['madden 2004', 'madden 04', 'madden nfl 04', 'madden', 'madden nfl'] },
      { a: 'Grand Theft Auto: San Andreas', rk: '2004', hint: 'Rockstar Games', alias: ['gta san andreas', 'san andreas', 'gta sa', 'grand theft auto', 'gta'] },
      { a: 'Madden NFL 06', rk: '2005', hint: 'Electronic Arts', alias: ['madden 06', 'madden 2006', 'madden nfl 2006', 'madden', 'madden nfl'] },
      { a: 'Madden NFL 07', rk: '2006', hint: 'Electronic Arts', alias: ['madden 07', 'madden 2007', 'madden nfl 2007', 'madden', 'madden nfl'] },
      { a: 'Halo 3', rk: '2007', hint: 'Microsoft', alias: ['halo'] },
      { a: 'Wii Play', rk: '2008', hint: 'Nintendo' },
      { a: 'Call of Duty: Modern Warfare 2', rk: '2009', hint: 'Activision', alias: ['modern warfare 2', 'mw2', 'cod mw2', 'cod modern warfare 2', 'call of duty', 'cod', 'modern warfare', 'call of duty modern warfare'] },
      { a: 'Call of Duty: Black Ops', rk: '2010', hint: 'Activision', alias: ['black ops', 'cod black ops', 'black ops 1', 'bo1', 'call of duty black ops 1', 'call of duty', 'cod', 'call of duty black ops'] },
      { a: 'Call of Duty: Modern Warfare 3', rk: '2011', hint: 'Activision', alias: ['modern warfare 3', 'mw3', 'cod mw3', 'call of duty modern warfare iii', 'call of duty', 'cod', 'modern warfare', 'call of duty modern warfare'] },
      { a: 'Call of Duty: Black Ops II', rk: '2012', hint: 'Activision', alias: ['black ops 2', 'black ops ii', 'bo2', 'call of duty black ops 2', 'cod black ops 2', 'call of duty', 'cod', 'black ops', 'call of duty black ops'] },
      { a: 'Grand Theft Auto V', rk: '2013', hint: 'Rockstar Games', alias: ['gta 5', 'gta v', 'gta5', 'grand theft auto 5', 'gtav', 'grand theft auto', 'gta'] },
      { a: 'Call of Duty: Advanced Warfare', rk: '2014', hint: 'Activision', alias: ['advanced warfare', 'cod advanced warfare', 'cod aw', 'call of duty', 'cod'] },
      { a: 'Call of Duty: Black Ops III', rk: '2015', hint: 'Activision', alias: ['black ops 3', 'black ops iii', 'bo3', 'call of duty black ops 3', 'cod black ops 3', 'call of duty', 'cod', 'black ops', 'call of duty black ops'] },
      { a: 'Call of Duty: Infinite Warfare', rk: '2016', hint: 'Activision', alias: ['infinite warfare', 'cod infinite warfare', 'cod iw', 'call of duty', 'cod'] },
      { a: 'Call of Duty: WWII', rk: '2017', hint: 'Activision', alias: ['ww2', 'wwii', 'call of duty ww2', 'cod ww2', 'cod wwii', 'call of duty world war 2', 'call of duty world war ii', 'call of duty', 'cod'] },
      { a: 'Red Dead Redemption 2', rk: '2018', hint: 'Rockstar Games', alias: ['rdr2', 'red dead 2', 'red dead redemption ii', 'red dead'] },
      { a: 'Call of Duty: Modern Warfare', rk: '2019', hint: 'Activision', alias: ['modern warfare 2019', 'cod modern warfare 2019', 'call of duty modern warfare 2019', 'mw 2019', 'mw2019', 'call of duty', 'cod', 'modern warfare', 'call of duty modern warfare'] },
      { a: 'Call of Duty: Black Ops Cold War', rk: '2020', hint: 'Activision', alias: ['black ops cold war', 'cold war', 'cod cold war', 'call of duty cold war', 'call of duty', 'cod', 'black ops', 'call of duty black ops'] },
      { a: 'Call of Duty: Vanguard', rk: '2021', hint: 'Activision', alias: ['vanguard', 'cod vanguard', 'call of duty', 'cod'] },
      { a: 'Call of Duty: Modern Warfare II', rk: '2022', hint: 'Activision', alias: ['modern warfare ii', 'mwii', 'mw2 2022', 'modern warfare 2 2022', 'call of duty modern warfare 2 2022', 'cod mwii', 'call of duty', 'cod', 'modern warfare', 'call of duty modern warfare'] },
      { a: 'Hogwarts Legacy', rk: '2023', hint: 'Warner Bros. Games' },
      { a: 'Call of Duty: Black Ops 6', rk: '2024', hint: 'Activision', alias: ['black ops 6', 'bo6', 'cod black ops 6', 'call of duty black ops six', 'call of duty', 'cod', 'black ops', 'call of duty black ops'] },
      { a: 'Battlefield 6', rk: '2025', hint: 'Electronic Arts', alias: ['bf6', 'battlefield six', 'battlefield'] }
    ]}
  ]
},

{
  // The six friends plus characters who came back across several episodes. First names count (match full + aliases, so "Geller" does not fill the whole family).
  slug: 'friends-cast',
  created: '2026-11-26T00:05:33-06:00',
  title: 'Friends Characters',
  sub: 'The six, plus the regulars',
  blurb: 'The six friends and the people who kept coming back to Central Perk: family, exes, neighbors and coworkers. First names count. Who they are is your clue.',
  category: 'TV',
  tags: ['Sitcoms'],
  icon: '☕',
  match: 'full',
  mode: 'timed',
  time: 540,
  cols: 'two',
  groups: [
    { name: 'The six', note: '6', items: [
      { a: 'Rachel Green', hint: 'Waitress turned fashion exec', alias: ['rachel', 'rach'] },
      { a: 'Monica Geller', hint: 'Chef, the neat freak', alias: ['monica', 'mon', 'monica bing', 'monica geller bing'] },
      { a: 'Phoebe Buffay', hint: 'Masseuse, sings "Smelly Cat"', alias: ['phoebe', 'pheebs', 'phoebe buffay hannigan', 'regina phalange'] },
      { a: 'Joey Tribbiani', hint: 'Actor, plays Dr. Drake Ramoray', alias: ['joey', 'tribbiani', 'tribiani', 'joey tribiani'] },
      { a: 'Chandler Bing', hint: 'Statistical analysis and data reconfiguration', alias: ['chandler', 'bing'] },
      { a: 'Ross Geller', hint: 'Paleontologist, "We were on a break!"', alias: ['ross'] }
    ]},
    { name: 'Family', items: [
      { a: 'Jack Geller', hint: 'Ross and Monica\'s dad', alias: ['jack', 'mr geller'] },
      { a: 'Judy Geller', hint: 'Ross and Monica\'s mom', alias: ['judy', 'mrs geller'] },
      { a: 'Ben Geller', hint: 'Ross and Carol\'s son', alias: ['ben'] },
      { a: 'Ursula Buffay', hint: 'Phoebe\'s twin, works at Riff\'s', alias: ['ursula'] },
      { a: 'Frank Buffay Jr.', hint: 'Phoebe\'s half-brother, father of triplets', alias: ['frank jr', 'frank buffay', 'frank'] },
      { a: 'Alice Knight', hint: 'Frank Jr.\'s wife, his former teacher', alias: ['alice'] },
      { a: 'Sandra Green', hint: 'Rachel\'s mom', alias: ['sandra', 'mrs green'] },
      { a: 'Leonard Green', hint: 'Rachel\'s dad, a doctor', alias: ['leonard', 'dr green', 'mr green'] },
      { a: 'Jill Green', hint: 'Rachel\'s spoiled little sister', alias: ['jill'] },
      { a: 'Amy Green', hint: 'Rachel\'s other sister', alias: ['amy'] },
      { a: 'Charles Bing', hint: 'Chandler\'s dad, headlines a Vegas show', alias: ['charles', 'helena handbasket'] },
      { a: 'Nora Tyler Bing', hint: 'Chandler\'s mom, an erotic novelist', alias: ['nora', 'nora bing'] }
    ]},
    { name: 'Partners and exes', items: [
      { a: 'Janice Litman', hint: '"Oh. My. God."', alias: ['janice', 'janice hosenstein', 'janice litman goralnik', 'janice goralnik'] },
      { a: 'Mike Hannigan', hint: 'Pianist, marries Phoebe', alias: ['mike', 'crap bag'] },
      { a: 'Richard Burke', hint: 'Ophthalmologist, dates Monica', alias: ['richard', 'dr burke'] },
      { a: 'Emily Waltham', hint: 'Ross says the wrong name at their wedding', alias: ['emily'] },
      { a: 'Carol Willick', hint: 'Ross\'s first wife', alias: ['carol'] },
      { a: 'Susan Bunch', hint: 'Carol\'s wife', alias: ['susan'] },
      { a: 'Paolo', hint: 'Rachel\'s Italian boyfriend' },
      { a: 'Julie', hint: 'Ross\'s girlfriend from China' },
      { a: 'Kathy', hint: 'Joey\'s girlfriend who dates Chandler', alias: ['cathy'] },
      { a: 'Charlie Wheeler', hint: 'Paleontologist who dates Joey, then Ross', alias: ['charlie'] },
      { a: 'David', hint: 'Phoebe\'s scientist boyfriend, goes to Minsk', alias: ['scientist david'] },
      { a: 'Janine Lacroix', hint: 'Joey\'s dancer roommate', alias: ['janine', 'janine la croix'] },
      { a: 'Tag Jones', hint: 'Rachel\'s young assistant', alias: ['tag'] },
      { a: 'Pete Becker', hint: 'Millionaire who wants to be a fighter', alias: ['pete'] },
      { a: 'Joshua Burgin', hint: 'Rachel\'s Bloomingdale\'s customer crush', alias: ['joshua'] },
      { a: 'Barry Farber', hint: 'Orthodontist Rachel leaves at the altar', alias: ['barry'] },
      { a: 'Mona', hint: 'Ross\'s girlfriend, met at Monica and Chandler\'s wedding' },
      { a: 'Elizabeth Stevens', hint: 'Ross\'s student girlfriend', alias: ['elizabeth'] },
      { a: 'Paul Stevens', hint: 'Elizabeth\'s dad (Bruce Willis)', alias: ['paul', 'mr stevens'] }
    ]},
    { name: 'Around the building', items: [
      { a: 'Gunther', hint: 'Central Perk manager, loves Rachel' },
      { a: 'Mr. Heckles', hint: 'Grumpy downstairs neighbor', alias: ['heckles', 'mr heckles'] },
      { a: 'Mr. Treeger', hint: 'The building super', alias: ['treeger', 'mr treeger'] },
      { a: 'Eddie Menuek', hint: 'Chandler\'s creepy roommate', alias: ['eddie'] },
      { a: 'Ugly Naked Guy', hint: 'Across the street, never shown up close', alias: ['naked guy'] },
      { a: 'Estelle Leonard', hint: 'Joey\'s agent', alias: ['estelle'] },
      { a: 'Marcel', hint: 'Ross\'s monkey', alias: ['marcel the monkey'] }
    ]}
  ]
},

{
  // The four leads plus recurring characters (multiple episodes). match full + aliases: "Costanza" alone is George, not Frank/Estelle.
  slug: 'seinfeld-cast',
  created: '2026-11-26T00:05:33-06:00',
  title: 'Seinfeld Characters',
  sub: 'The four, plus the regulars',
  blurb: 'Jerry, George, Elaine and Kramer, plus the recurring characters around them. Last names and first names both count where they\'re how people know them. Who they are is your clue.',
  category: 'TV',
  tags: ['Sitcoms'],
  icon: '🥨',
  match: 'full',
  nope: {
    bobsacamano: 'Kramer talks about him constantly, but he\'s never on screen.',
    sacamano: 'Kramer talks about him constantly, but he\'s never on screen.',
    lomez: 'Never on screen!',
    vandelay: 'Art Vandelay is made up! George invents him.',
    artvandelay: 'Art Vandelay is made up! George invents him.'
  },
  mode: 'timed',
  time: 420,
  cols: 'two',
  groups: [
    { name: 'The four', note: '4', items: [
      { a: 'Jerry Seinfeld', hint: 'Stand-up comedian', alias: ['jerry', 'seinfeld'] },
      { a: 'George Costanza', hint: 'Jerry\'s best friend, works for the Yankees', alias: ['george', 'costanza', 'koko', 'gammy', 'biff', 'castanza', 'costanzo', 'constanza'] },
      { a: 'Elaine Benes', hint: 'Jerry\'s ex, works for Peterman', alias: ['elaine', 'benes', 'elaine bennis', 'elaine benis', 'elaine bennes'] },
      { a: 'Cosmo Kramer', hint: 'Jerry\'s neighbor across the hall', alias: ['kramer', 'cosmo', 'k-man', 'kramerica'] }
    ]},
    { name: 'Family', items: [
      { a: 'Frank Costanza', hint: 'Serenity now! Invented Festivus', alias: ['frank', 'frank castanza', 'frank constanza'] },
      { a: 'Estelle Costanza', hint: 'George\'s mother', alias: ['estelle', 'estell', 'estel'] },
      { a: 'Morty Seinfeld', hint: 'Jerry\'s dad, invented the beltless trench coat', alias: ['morty'] },
      { a: 'Helen Seinfeld', hint: 'Jerry\'s mom: "How could anyone not like him?"', alias: ['helen'] },
      { a: 'Uncle Leo', hint: '"Hello!" Jerry\'s mom\'s brother', alias: ['leo', 'unkle leo'] }
    ]},
    { name: 'Work and bosses', items: [
      { a: 'J. Peterman', hint: 'Catalog king, Elaine\'s boss', alias: ['peterman', 'j peterman', 'jacopo peterman', 'john peterman'] },
      { a: 'George Steinbrenner', hint: 'The Yankees owner, seen only from behind', alias: ['steinbrenner', 'mr steinbrenner', 'steinbrener', 'stienbrenner', 'steinbrenor'] },
      { a: 'Mr. Lippman', hint: 'Elaine\'s boss at Pendant Publishing', alias: ['lippman', 'mr lippman', 'lipman', 'mr lipman', 'lippmann', 'lipmann'] },
      { a: 'Mr. Pitt', hint: 'Elaine\'s boss, eats Snickers with a fork', alias: ['pitt', 'justin pitt', 'mr pitt'] },
      { a: 'Mr. Wilhelm', hint: 'George\'s supervisor at the Yankees', alias: ['wilhelm', 'mr wilhelm', 'wilhem', 'wilhelmn', 'willhelm'] },
      { a: 'Mr. Kruger', hint: 'George\'s boss at the industrial smoothing company', alias: ['kruger', 'mr kruger', 'krueger', 'mr krueger', 'kreuger', 'mr kreuger', 'krugar'] },
      { a: 'Russell Dalrymple', hint: 'NBC president, falls for Elaine', alias: ['dalrymple', 'russell', 'dalrimple', 'russel', 'russell dalrimple'] }
    ]},
    { name: 'Around the city', items: [
      { a: 'Newman', hint: 'Jerry\'s nemesis, the mailman', alias: ['newmann', 'neuman'] },
      { a: 'David Puddy', hint: 'Elaine\'s on-and-off boyfriend, face painter', alias: ['puddy', 'puddie', 'david puddie'] },
      { a: 'Susan Ross', hint: 'George\'s fiancée (the envelopes)', alias: ['susan', 'susan biddle ross'] },
      { a: 'Jackie Chiles', hint: 'Lawyer: "outrageous, egregious, preposterous"', alias: ['jackie', 'chiles', 'childs', 'jackie childs'] },
      { a: 'The Soup Nazi', hint: 'The strict chef: "Come back, one year!"', alias: ['soup nazi', 'yev kassem'] },
      { a: 'Kenny Bania', hint: 'Hack comic who loves Jerry', alias: ['bania', 'kenny', 'banya', 'bannia', 'kenny banya'] },
      { a: 'Jack Klompus', hint: 'Morty\'s condo rival in Florida', alias: ['klompus', 'jack', 'klompas', 'klumpus', 'klompis'] },
      { a: 'Babu Bhatt', hint: '"You are a very, very bad man!"', alias: ['babu', 'babu bhat', 'baboo'] },
      { a: 'Tim Whatley', hint: 'Dentist, re-gifter', alias: ['whatley', 'dr whatley', 'whatly', 'watley', 'tim watley', 'tim whatly'] },
      { a: 'Mickey Abbott', hint: 'Kramer\'s friend and fellow stand-in actor', alias: ['mickey', 'micky', 'mickie', 'mikey', 'micky abbott', 'mickey abbot'] },
      { a: 'Sue Ellen Mischke', hint: 'The bra-less oh! Henry heiress', alias: ['sue ellen', 'mischke', 'mishke', 'sue ellen mishke', 'sueellen'] },
      { a: 'Lloyd Braun', hint: 'George\'s childhood rival', alias: ['braun', 'lloyd'] },
      { a: 'Crazy Joe Davola', hint: 'Unstable writer who stalks Jerry', alias: ['joe davola', 'davola', 'crazy joe', 'devola', 'joe devola', 'crazy joe devola'] },
      { a: 'Keith Hernandez', hint: 'Mets star (playing himself), the magic loogie', alias: ['hernandez', 'keith'] }
    ]}
  ]
},

{
  // Source: Wikipedia "Dog with a Blog" cast and characters (main + recurring), plus the
  // pets, toy and grandma the article names. Aired Oct 12, 2012 – Sep 25, 2015, 3 seasons.
  // match full: "James" and "Jennings" are shared by several, so only first names / full names count.
  slug: 'dog-with-a-blog-cast',
  created: '2026-11-28T11:37:53-06:00',
  title: 'Dog with a Blog Characters',
  sub: 'Disney Channel, 2012–2015',
  blurb: 'Stan the blogging dog, the James–Jennings family and the friends around them, across all three seasons. First names count. Who they are is your clue.',
  category: 'TV',
  tags: ['Disney', 'Kids', 'Sitcoms'],
  icon: '🐶',
  match: 'full',
  mode: 'timed',
  time: 240,
  cols: 'two',
  groups: [
    { name: 'The family', note: '6', items: [
      { a: 'Stan', hint: 'The dog who blogs, and talks', alias: ['stan the dog'] },
      { a: 'Avery Jennings', hint: 'Class president, Stan\'s favorite', alias: ['avery'] },
      { a: 'Tyler James', hint: 'Popular big brother, secret math genius', alias: ['tyler'] },
      { a: 'Chloe James', hint: 'The youngest, hides candy everywhere', alias: ['chloe'] },
      { a: 'Bennett James', hint: 'Dad, a child psychologist', alias: ['bennett', 'bennet'] },
      { a: 'Ellen Jennings', hint: 'Avery\'s mom, now married to Bennett', alias: ['ellen'] }
    ]},
    { name: 'Friends and neighbors', items: [
      { a: 'Lindsay', hint: 'Avery\'s best friend, always in a hat', alias: ['lindsey'] },
      { a: 'Nikki Ortiz', hint: 'From El Salvador, Tyler\'s girlfriend', alias: ['nikki', 'nicki', 'ortiz'] },
      { a: 'Karl Fink', hint: 'Avery\'s nosy frenemy', alias: ['karl', 'carl', 'fink', 'carl fink'] },
      { a: 'Max', hint: 'Says she hates everything' },
      { a: 'Wes', hint: 'Avery\'s crush in season 2' },
      { a: 'Mason', hint: 'Chloe\'s boyfriend' },
      { a: 'Heather Collins', hint: 'Snobby next-door neighbor', alias: ['heather'] },
      { a: 'Emily', hint: 'Tyler\'s girlfriend who dumps him over Nikki' },
      { a: 'Grandma James', hint: 'Fainted when she heard Stan talk', alias: ['grandma', 'grandma james'] }
    ]},
    { name: 'Pets and toys', items: [
      { a: 'Princess', hint: 'Heather\'s dog' },
      { a: 'Evita', hint: 'Nikki\'s yappy dog' },
      { a: 'Robert', hint: 'Stan\'s beloved toy monkey' }
    ]}
  ]
},

{
  // The 66 books of the Protestant canon in order, grouped by section. No hints; rows are numbered 1–66.
  // Steven asked for it. Typing "Samuel", "Kings", "Corinthians" (etc.) alone fills both books; John alone is the Gospel.
  slug: 'books-of-the-bible',
  created: '2026-11-28T15:28:58-06:00',
  title: 'Books of the Bible',
  sub: 'Name all 66',
  blurb: 'Every book of the Bible, Genesis to Revelation, grouped by section (the 66-book Protestant canon). For numbered books like 1 and 2 Samuel, the name alone fills both.',
  category: 'Bible',
  tags: ['Bible'],
  icon: '📖',
  match: 'full',
  nope: { tobit: 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.', judith: 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.', maccabees: 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.', '1maccabees': 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.', '2maccabees': 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.', wisdom: 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.', wisdomofsolomon: 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.', sirach: 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.', ecclesiasticus: 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.', baruch: 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.', gospel: 'Name the four Gospels one at a time.', solomon: 'Not quite. Think Song of…' },
  mode: 'timed',
  time: 600,
  cols: 'multi',
  groups: [
    { name: 'Old Testament: Law', note: '5 books', items: [
      { a: 'Genesis', rk: '1' },
      { a: 'Exodus', rk: '2' },
      { a: 'Leviticus', rk: '3' },
      { a: 'Numbers', rk: '4' },
      { a: 'Deuteronomy', rk: '5', alias: ['deutoronomy', 'deuteronomey'] }
    ]},
    { name: 'Old Testament: History', note: '12 books', items: [
      { a: 'Joshua', rk: '6' },
      { a: 'Judges', rk: '7' },
      { a: 'Ruth', rk: '8' },
      { a: '1 Samuel', rk: '9', alias: ['1st samuel', 'first samuel', 'i samuel', 'samuel'] },
      { a: '2 Samuel', rk: '10', alias: ['2nd samuel', 'second samuel', 'ii samuel', 'samuel'] },
      { a: '1 Kings', rk: '11', alias: ['1st kings', 'first kings', 'i kings', 'kings'] },
      { a: '2 Kings', rk: '12', alias: ['2nd kings', 'second kings', 'ii kings', 'kings'] },
      { a: '1 Chronicles', rk: '13', alias: ['1st chronicles', 'first chronicles', 'i chronicles', 'chronicles'] },
      { a: '2 Chronicles', rk: '14', alias: ['2nd chronicles', 'second chronicles', 'ii chronicles', 'chronicles'] },
      { a: 'Ezra', rk: '15' },
      { a: 'Nehemiah', rk: '16' },
      { a: 'Esther', rk: '17' }
    ]},
    { name: 'Old Testament: Poetry & Wisdom', note: '5 books', items: [
      { a: 'Job', rk: '18' },
      { a: 'Psalms', rk: '19', alias: ['psalm', 'psalter'] },
      { a: 'Proverbs', rk: '20' },
      { a: 'Ecclesiastes', rk: '21', alias: ['ecclesiates', 'eclesiastes'] },
      { a: 'Song of Solomon', rk: '22', alias: ['song of songs', 'songs of solomon', 'canticles', 'songs'] }
    ]},
    { name: 'Old Testament: Major Prophets', note: '5 books', items: [
      { a: 'Isaiah', rk: '23' },
      { a: 'Jeremiah', rk: '24' },
      { a: 'Lamentations', rk: '25', alias: ['lamentation'] },
      { a: 'Ezekiel', rk: '26', alias: ['ezekial'] },
      { a: 'Daniel', rk: '27' }
    ]},
    { name: 'Old Testament: Minor Prophets', note: '12 books', items: [
      { a: 'Hosea', rk: '28' },
      { a: 'Joel', rk: '29' },
      { a: 'Amos', rk: '30' },
      { a: 'Obadiah', rk: '31' },
      { a: 'Jonah', rk: '32' },
      { a: 'Micah', rk: '33' },
      { a: 'Nahum', rk: '34', alias: ['nahim'] },
      { a: 'Habakkuk', rk: '35', alias: ['habbakuk', 'habakuk', 'habbakkuk'] },
      { a: 'Zephaniah', rk: '36', alias: ['zepheniah'] },
      { a: 'Haggai', rk: '37' },
      { a: 'Zechariah', rk: '38', alias: ['zachariah', 'zecharia'] },
      { a: 'Malachi', rk: '39' }
    ]},
    { name: 'New Testament: Gospels & Acts', note: '5 books', items: [
      { a: 'Matthew', rk: '40' },
      { a: 'Mark', rk: '41' },
      { a: 'Luke', rk: '42' },
      { a: 'John', rk: '43' },
      { a: 'Acts', rk: '44', alias: ['acts of the apostles'] }
    ]},
    { name: 'New Testament: Paul\'s Letters', note: '13 books', items: [
      { a: 'Romans', rk: '45' },
      { a: '1 Corinthians', rk: '46', alias: ['1st corinthians', 'first corinthians', 'i corinthians', 'corinthians'] },
      { a: '2 Corinthians', rk: '47', alias: ['2nd corinthians', 'second corinthians', 'ii corinthians', 'corinthians'] },
      { a: 'Galatians', rk: '48' },
      { a: 'Ephesians', rk: '49' },
      { a: 'Philippians', rk: '50', alias: ['phillipians', 'philipians', 'phillippians'] },
      { a: 'Colossians', rk: '51', alias: ['collosians', 'colosians'] },
      { a: '1 Thessalonians', rk: '52', alias: ['1st thessalonians', 'first thessalonians', 'i thessalonians', 'thessalonians'] },
      { a: '2 Thessalonians', rk: '53', alias: ['2nd thessalonians', 'second thessalonians', 'ii thessalonians', 'thessalonians'] },
      { a: '1 Timothy', rk: '54', alias: ['1st timothy', 'first timothy', 'i timothy', 'timothy'] },
      { a: '2 Timothy', rk: '55', alias: ['2nd timothy', 'second timothy', 'ii timothy', 'timothy'] },
      { a: 'Titus', rk: '56' },
      { a: 'Philemon', rk: '57' }
    ]},
    { name: 'New Testament: General Letters & Prophecy', note: '9 books', items: [
      { a: 'Hebrews', rk: '58' },
      { a: 'James', rk: '59' },
      { a: '1 Peter', rk: '60', alias: ['1st peter', 'first peter', 'i peter', 'peter'] },
      { a: '2 Peter', rk: '61', alias: ['2nd peter', 'second peter', 'ii peter', 'peter'] },
      { a: '1 John', rk: '62', alias: ['1st john', 'first john', 'i john'] },
      { a: '2 John', rk: '63', alias: ['2nd john', 'second john', 'ii john'] },
      { a: '3 John', rk: '64', alias: ['3rd john', 'third john', 'iii john'] },
      { a: 'Jude', rk: '65' },
      { a: 'Revelation', rk: '66', alias: ['revelations', 'apocalypse', 'revelation of john'] }
    ]}
  ]
},
{
  // The Twelve, per Matthew 10:2–4 (with Mark 3, Luke 6 and Acts 1). Two Jameses and two Simons: the name alone asks which one.
  slug: 'twelve-disciples',
  created: '2026-11-28T15:51:45-06:00',
  title: 'The 12 Disciples',
  sub: 'Name all 12 apostles',
  blurb: 'The twelve apostles Jesus chose, as listed in Matthew 10. Two are named James and two Simon, so say which. Other names they go by (Levi, Nathanael, Jude) count too.',
  category: 'Bible',
  tags: ['Bible'],
  icon: '✝️',
  match: 'full',
  hideSub: true,
  nope: {
    james: 'There are two Jameses. Say which (son of Zebedee, or son of Alphaeus).',
    simon: 'There are two Simons. Say which (Peter, or the Zealot).',
    matthias: 'Close! He replaced Judas in Acts 1, after the Twelve were chosen.',
    paul: 'An apostle, but not one of the Twelve.',
    saul: 'An apostle (Paul), but not one of the Twelve.',
    barnabas: 'An apostle in Acts, but not one of the Twelve.',
    mary: 'A close follower, but not one of the Twelve.',
    marymagdalene: 'A close follower, but not one of the Twelve.',
    mark: 'He wrote a Gospel, but wasn\'t one of the Twelve.',
    luke: 'He wrote a Gospel, but wasn\'t one of the Twelve.',
    lazarus: 'A friend of Jesus, but not one of the Twelve.',
    johnthebaptist: 'Jesus\'s cousin, but not one of the Twelve.'
  },
  mode: 'timed',
  time: 150,
  cols: 'single',
  groups: [
    { name: 'The Twelve', note: 'Matthew 10', items: [
      { a: 'Peter', sub: 'Simon Peter, the fisherman', alias: ['simon peter', 'saint peter', 'st peter', 'cephas', 'simon son of jonah', 'petros'] },
      { a: 'Andrew', sub: 'Peter\'s brother', alias: ['saint andrew', 'st andrew'] },
      { a: 'James, son of Zebedee', sub: 'John\'s brother, "the Greater"', alias: ['james of zebedee', 'james zebedee', 'zebedee', 'james the greater', 'james the great', 'james the elder', 'james brother of john', 'james the brother of john', 'saint james', 'st james'] },
      { a: 'John', sub: 'Son of Zebedee, "the beloved disciple"', alias: ['john son of zebedee', 'john the apostle', 'john the beloved', 'apostle john', 'saint john', 'st john', 'john the evangelist'] },
      { a: 'Philip', sub: 'From Bethsaida', alias: ['phillip', 'saint philip', 'st philip', 'philip the apostle'] },
      { a: 'Bartholomew', sub: 'Also called Nathanael', alias: ['nathanael', 'nathaniel', 'bartholemew', 'bartolomew', 'nathanael bartholomew', 'saint bartholomew'] },
      { a: 'Thomas', sub: '"Doubting Thomas," called Didymus', alias: ['doubting thomas', 'didymus', 'thomas didymus', 'saint thomas', 'st thomas'] },
      { a: 'Matthew', sub: 'The tax collector, also called Levi', alias: ['levi', 'matthew levi', 'levi matthew', 'matthew the tax collector', 'saint matthew', 'st matthew', 'mathew'] },
      { a: 'James, son of Alphaeus', sub: '"James the Less"', alias: ['james of alphaeus', 'james alphaeus', 'alphaeus', 'alpheus', 'james son of alpheus', 'james the less', 'james the lesser', 'james the younger', 'james the minor', 'little james'] },
      { a: 'Thaddaeus', sub: 'Also called Jude, or Judas son of James', alias: ['jude', 'thadeus', 'thaddeus', 'thadaeus', 'jude thaddeus', 'judas thaddeus', 'judas son of james', 'jude son of james', 'judas not iscariot', 'lebbaeus', 'labbaeus', 'saint jude', 'st jude', 'jude the apostle'] },
      { a: 'Simon the Zealot', sub: 'Also called the Canaanite', alias: ['simon zealot', 'zealot', 'simon the zealous', 'simon zelotes', 'zelotes', 'simon the canaanite', 'simon the cananaean', 'simon the cananean', 'canaanite'] },
      { a: 'Judas Iscariot', sub: 'Betrayed Jesus', alias: ['judas', 'iscariot', 'judas the betrayer'] }
    ]}
  ]
},
{
  // Source: Social Security Administration, Popular Baby Names, 2025 (ssa.gov/oact/babynames, top 50 by number of births).
  // Steven: no hints, alphabetical order. Rank and births show once a name is found (hideSub).
  // Exact spellings only (match full): Sophia and Sofia are separate names on the girls' list.
  slug: 'top-baby-boy-names-2025',
  created: '2026-11-28T12:46:12-06:00',
  title: 'Top 25 Boy Names: 2025',
  sub: 'America\'s most popular, per Social Security',
  blurb: 'The 25 most popular names for baby boys born in the U.S. in 2025, from Social Security card applications. Listed alphabetically, no hints. Each name\'s rank shows when you find it.',
  category: 'Culture',
  tags: ['Baby Names'],
  icon: '👶',
  match: 'full',
  hideSub: true,
  mode: 'timed',
  time: 300,
  cols: 'two',
  groups: [
    { name: 'A–Z', items: [
      { a: 'Benjamin', sub: '#11 · 9,762 babies' },
      { a: 'Daniel', sub: '#22 · 8,085 babies' },
      { a: 'Elias', sub: '#13 · 8,837 babies' },
      { a: 'Elijah', sub: '#7 · 11,111 babies' },
      { a: 'Ethan', sub: '#24 · 7,852 babies' },
      { a: 'Ezra', sub: '#20 · 8,126 babies' },
      { a: 'Henry', sub: '#5 · 12,020 babies' },
      { a: 'Hudson', sub: '#17 · 8,583 babies' },
      { a: 'Jack', sub: '#15 · 8,748 babies' },
      { a: 'James', sub: '#6 · 11,945 babies' },
      { a: 'John', sub: '#23 · 8,027 babies' },
      { a: 'Julian', sub: '#25 · 7,603 babies' },
      { a: 'Leo', sub: '#19 · 8,173 babies' }
    ]},
    { name: 'A–Z, continued', items: [
      { a: 'Levi', sub: '#12 · 9,642 babies' },
      { a: 'Liam', sub: '#1 · 20,818 babies' },
      { a: 'Luca', sub: '#14 · 8,759 babies' },
      { a: 'Lucas', sub: '#10 · 10,219 babies' },
      { a: 'Mateo', sub: '#8 · 11,045 babies', alias: ['matteo'] },
      { a: 'Michael', sub: '#21 · 8,094 babies' },
      { a: 'Noah', sub: '#2 · 20,358 babies' },
      { a: 'Oliver', sub: '#3 · 14,939 babies' },
      { a: 'Samuel', sub: '#18 · 8,334 babies' },
      { a: 'Sebastian', sub: '#16 · 8,605 babies', alias: ['sebastien'] },
      { a: 'Theodore', sub: '#4 · 13,355 babies', alias: ['theo'] },
      { a: 'William', sub: '#9 · 10,545 babies' }
    ]}
  ]
},
{
  // Source: Social Security Administration, Popular Baby Names, 2025 (ssa.gov/oact/babynames, top 50 by number of births).
  // Steven: no hints, alphabetical order. Rank and births show once a name is found (hideSub).
  // Exact spellings only (match full): Sophia and Sofia are separate names on the girls' list.
  slug: 'top-baby-girl-names-2025',
  created: '2026-11-28T12:46:12-06:00',
  title: 'Top 25 Girl Names: 2025',
  sub: 'America\'s most popular, per Social Security',
  blurb: 'The 25 most popular names for baby girls born in the U.S. in 2025, from Social Security card applications. Listed alphabetically, no hints. Each name\'s rank shows when you find it.',
  category: 'Culture',
  tags: ['Baby Names'],
  icon: '👶',
  match: 'full',
  hideSub: true,
  mode: 'timed',
  time: 300,
  cols: 'two',
  groups: [
    { name: 'A–Z', items: [
      { a: 'Ailany', sub: '#14 · 7,136 babies', alias: ['ailani'] },
      { a: 'Amelia', sub: '#4 · 12,699 babies' },
      { a: 'Aurora', sub: '#15 · 7,065 babies' },
      { a: 'Ava', sub: '#11 · 7,732 babies' },
      { a: 'Camila', sub: '#19 · 6,591 babies' },
      { a: 'Charlotte', sub: '#2 · 13,400 babies' },
      { a: 'Chloe', sub: '#23 · 6,203 babies' },
      { a: 'Eleanor', sub: '#12 · 7,649 babies' },
      { a: 'Eliana', sub: '#10 · 8,191 babies' },
      { a: 'Elizabeth', sub: '#17 · 6,760 babies' },
      { a: 'Ellie', sub: '#24 · 6,176 babies' },
      { a: 'Emma', sub: '#3 · 12,754 babies' },
      { a: 'Evelyn', sub: '#8 · 9,123 babies' }
    ]},
    { name: 'A–Z, continued', items: [
      { a: 'Harper', sub: '#16 · 6,792 babies' },
      { a: 'Hazel', sub: '#21 · 6,318 babies' },
      { a: 'Isabella', sub: '#7 · 10,666 babies' },
      { a: 'Lily', sub: '#18 · 6,673 babies', alias: ['lilly'] },
      { a: 'Lucy', sub: '#25 · 6,176 babies' },
      { a: 'Mia', sub: '#6 · 11,078 babies' },
      { a: 'Nora', sub: '#20 · 6,380 babies', alias: ['norah'] },
      { a: 'Olivia', sub: '#1 · 13,544 babies' },
      { a: 'Penelope', sub: '#22 · 6,225 babies' },
      { a: 'Sofia', sub: '#9 · 8,252 babies' },
      { a: 'Sophia', sub: '#5 · 12,561 babies' },
      { a: 'Violet', sub: '#13 · 7,546 babies' }
    ]}
  ]
},

{
  // Source: Social Security Administration, Popular Baby Names, 2000 (ssa.gov/oact/babynames, top 30 by number of births).
  // Steven: same format as the 2025 and 1960 lists: no hints, A–Z, rank shows once found. match full, exact spellings.
  slug: 'top-baby-boy-names-2000',
  created: '2026-11-28T15:27:31-06:00',
  title: 'Top 25 Boy Names: 2000',
  sub: 'America\'s most popular, per Social Security',
  blurb: 'The 25 most popular names for baby boys born in the U.S. in 2000, from Social Security records. Listed alphabetically, no hints. Each name\'s rank shows when you find it.',
  category: 'Culture',
  tags: ['Baby Names', 'Throwback'],
  icon: '👶',
  match: 'full',
  nope: { jake: 'Use the full name.', mike: 'Use the full name.', matt: 'Use the full name.', josh: 'Use the full name.', chris: 'Use the full name.', nick: 'Use the full name.', andy: 'Use the full name.', joe: 'Use the full name.', dan: 'Use the full name.', will: 'Use the full name.', zach: 'Use the full name.', zack: 'Use the full name.', alex: 'Use the full name.', jon: 'Use the full name.', tony: 'Use the full name.', jim: 'Use the full name.' },
  hideSub: true,
  mode: 'timed',
  time: 300,
  cols: 'two',
  groups: [
    { name: 'A–Z', items: [
      { a: 'Alexander', sub: '#20 · 17,290 babies' },
      { a: 'Andrew', sub: '#7 · 23,658 babies' },
      { a: 'Anthony', sub: '#17 · 19,656 babies' },
      { a: 'Austin', sub: '#23 · 15,947 babies' },
      { a: 'Brandon', sub: '#12 · 20,337 babies' },
      { a: 'Christian', sub: '#22 · 16,059 babies' },
      { a: 'Christopher', sub: '#5 · 24,936 babies' },
      { a: 'Daniel', sub: '#9 · 22,338 babies' },
      { a: 'David', sub: '#16 · 19,787 babies' },
      { a: 'Dylan', sub: '#24 · 15,405 babies' },
      { a: 'Ethan', sub: '#25 · 15,226 babies' },
      { a: 'Jacob', sub: '#1 · 34,492 babies' },
      { a: 'James', sub: '#18 · 17,991 babies' }
    ]},
    { name: 'A–Z, continued', items: [
      { a: 'John', sub: '#14 · 20,115 babies' },
      { a: 'Jonathan', sub: '#21 · 16,888 babies' },
      { a: 'Joseph', sub: '#8 · 22,844 babies' },
      { a: 'Joshua', sub: '#4 · 27,543 babies' },
      { a: 'Justin', sub: '#19 · 17,784 babies' },
      { a: 'Matthew', sub: '#3 · 28,580 babies' },
      { a: 'Michael', sub: '#2 · 32,045 babies' },
      { a: 'Nicholas', sub: '#6 · 24,653 babies' },
      { a: 'Ryan', sub: '#13 · 20,269 babies' },
      { a: 'Tyler', sub: '#10 · 21,506 babies' },
      { a: 'William', sub: '#11 · 20,669 babies' },
      { a: 'Zachary', sub: '#15 · 19,852 babies' }
    ]}
  ]
},
{
  // Source: Social Security Administration, Popular Baby Names, 2000 (ssa.gov/oact/babynames, top 30 by number of births).
  // Steven: same format as the 2025 and 1960 lists: no hints, A–Z, rank shows once found. match full, exact spellings.
  slug: 'top-baby-girl-names-2000',
  created: '2026-11-28T15:27:31-06:00',
  title: 'Top 25 Girl Names: 2000',
  sub: 'America\'s most popular, per Social Security',
  blurb: 'The 25 most popular names for baby girls born in the U.S. in 2000, from Social Security records. Listed alphabetically, no hints. Each name\'s rank shows when you find it.',
  category: 'Culture',
  tags: ['Baby Names', 'Throwback'],
  icon: '👶',
  match: 'full',
  nope: { sara: 'Close! The top-25 spelling has an h.', hanna: 'Close! This one ends in an h.', sidney: 'Close! This one is spelled with a y.', sam: 'Use the full name.', liz: 'Use the full name.', abby: 'Use the full name.', alex: 'Use the full name.', tori: 'Use the full name.', meg: 'Use the full name.', maddie: 'Use the full name.', madeline: 'Not quite. Think Madison.', allison: 'Not quite.', alissa: 'Close! This one is spelled with a y.' },
  hideSub: true,
  mode: 'timed',
  time: 300,
  cols: 'two',
  groups: [
    { name: 'A–Z', items: [
      { a: 'Abigail', sub: '#14 · 13,094 babies' },
      { a: 'Alexis', sub: '#6 · 17,631 babies' },
      { a: 'Alyssa', sub: '#12 · 13,553 babies' },
      { a: 'Anna', sub: '#22 · 10,613 babies' },
      { a: 'Ashley', sub: '#4 · 18,000 babies' },
      { a: 'Brianna', sub: '#15 · 12,880 babies' },
      { a: 'Destiny', sub: '#24 · 9,850 babies' },
      { a: 'Elizabeth', sub: '#9 · 15,117 babies' },
      { a: 'Emily', sub: '#1 · 25,959 babies' },
      { a: 'Emma', sub: '#17 · 12,560 babies' },
      { a: 'Grace', sub: '#19 · 11,285 babies' },
      { a: 'Hannah', sub: '#2 · 23,087 babies' },
      { a: 'Jessica', sub: '#8 · 15,711 babies' }
    ]},
    { name: 'A–Z, continued', items: [
      { a: 'Kayla', sub: '#13 · 13,313 babies' },
      { a: 'Lauren', sub: '#11 · 14,176 babies' },
      { a: 'Madison', sub: '#3 · 19,968 babies' },
      { a: 'Megan', sub: '#18 · 11,436 babies' },
      { a: 'Morgan', sub: '#25 · 9,502 babies' },
      { a: 'Olivia', sub: '#16 · 12,855 babies' },
      { a: 'Rachel', sub: '#21 · 10,687 babies' },
      { a: 'Samantha', sub: '#7 · 17,265 babies' },
      { a: 'Sarah', sub: '#5 · 17,715 babies' },
      { a: 'Sydney', sub: '#23 · 10,243 babies' },
      { a: 'Taylor', sub: '#10 · 15,080 babies' },
      { a: 'Victoria', sub: '#20 · 10,926 babies' }
    ]}
  ]
},
{
  // Source: Social Security Administration, Popular Baby Names, 1980 (ssa.gov/oact/babynames, top 30 by number of births).
  // Steven: same format as the 2025 and 1960 lists: no hints, A–Z, rank shows once found. match full, exact spellings.
  slug: 'top-baby-boy-names-1980',
  created: '2026-11-28T15:27:31-06:00',
  title: 'Top 25 Boy Names: 1980',
  sub: 'America\'s most popular, per Social Security',
  blurb: 'The 25 most popular names for baby boys born in the U.S. in 1980, from Social Security records. Listed alphabetically, no hints. Each name\'s rank shows when you find it.',
  category: 'Culture',
  tags: ['Baby Names', 'Throwback'],
  icon: '👶',
  match: 'full',
  nope: { mike: 'Use the full name.', chris: 'Use the full name.', matt: 'Use the full name.', josh: 'Use the full name.', joe: 'Use the full name.', dan: 'Use the full name.', danny: 'Use the full name.', bob: 'Use the full name.', rob: 'Use the full name.', will: 'Use the full name.', bill: 'Use the full name.', nick: 'Use the full name.', andy: 'Use the full name.', tim: 'Use the full name.', jon: 'Use the full name.', tony: 'Use the full name.', tom: 'Use the full name.', jim: 'Use the full name.', bryan: 'Close! This one is spelled with an i.' },
  hideSub: true,
  mode: 'timed',
  time: 300,
  cols: 'two',
  groups: [
    { name: 'A–Z', items: [
      { a: 'Adam', sub: '#22 · 18,868 babies' },
      { a: 'Andrew', sub: '#19 · 19,730 babies' },
      { a: 'Anthony', sub: '#24 · 17,604 babies' },
      { a: 'Brian', sub: '#12 · 28,715 babies' },
      { a: 'Christopher', sub: '#2 · 49,079 babies' },
      { a: 'Daniel', sub: '#11 · 29,888 babies' },
      { a: 'David', sub: '#4 · 41,891 babies' },
      { a: 'Eric', sub: '#16 · 22,611 babies' },
      { a: 'James', sub: '#5 · 39,312 babies' },
      { a: 'Jason', sub: '#3 · 48,164 babies' },
      { a: 'Jeremy', sub: '#18 · 19,892 babies' },
      { a: 'John', sub: '#8 · 35,274 babies' },
      { a: 'Jonathan', sub: '#21 · 18,986 babies' }
    ]},
    { name: 'A–Z, continued', items: [
      { a: 'Joseph', sub: '#10 · 30,185 babies' },
      { a: 'Joshua', sub: '#7 · 36,052 babies' },
      { a: 'Justin', sub: '#13 · 26,763 babies' },
      { a: 'Kevin', sub: '#23 · 17,972 babies' },
      { a: 'Matthew', sub: '#6 · 37,834 babies' },
      { a: 'Michael', sub: '#1 · 68,683 babies' },
      { a: 'Nicholas', sub: '#17 · 21,018 babies' },
      { a: 'Robert', sub: '#9 · 34,266 babies' },
      { a: 'Ryan', sub: '#15 · 24,795 babies' },
      { a: 'Thomas', sub: '#25 · 17,564 babies' },
      { a: 'Timothy', sub: '#20 · 19,146 babies' },
      { a: 'William', sub: '#14 · 25,639 babies' }
    ]}
  ]
},
{
  // Source: Social Security Administration, Popular Baby Names, 1980 (ssa.gov/oact/babynames, top 30 by number of births).
  // Steven: same format as the 2025 and 1960 lists: no hints, A–Z, rank shows once found. match full, exact spellings.
  slug: 'top-baby-girl-names-1980',
  created: '2026-11-28T15:27:31-06:00',
  title: 'Top 25 Girl Names: 1980',
  sub: 'America\'s most popular, per Social Security',
  blurb: 'The 25 most popular names for baby girls born in the U.S. in 1980, from Social Security records. Listed alphabetically, no hints. Each name\'s rank shows when you find it.',
  category: 'Culture',
  tags: ['Baby Names', 'Throwback'],
  icon: '👶',
  match: 'full',
  nope: { sara: 'Close! The top-25 spelling has an h.', jenny: 'Use the full name.', jen: 'Use the full name.', mandy: 'Use the full name.', jess: 'Use the full name.', missy: 'Use the full name.', kim: 'Use the full name.', liz: 'Use the full name.', beth: 'Use the full name.', becky: 'Use the full name.', steph: 'Use the full name.', chrissy: 'Use the full name.', kristina: 'Close! This one starts with Ch.', christine: 'Not quite. Think Christina.' },
  hideSub: true,
  mode: 'timed',
  time: 300,
  cols: 'two',
  groups: [
    { name: 'A–Z', items: [
      { a: 'Amanda', sub: '#2 · 35,811 babies' },
      { a: 'Amber', sub: '#22 · 12,553 babies' },
      { a: 'Amy', sub: '#8 · 19,833 babies' },
      { a: 'Angela', sub: '#12 · 17,969 babies' },
      { a: 'Christina', sub: '#15 · 16,141 babies' },
      { a: 'Crystal', sub: '#18 · 14,253 babies' },
      { a: 'Elizabeth', sub: '#9 · 19,529 babies' },
      { a: 'Erin', sub: '#20 · 13,428 babies' },
      { a: 'Heather', sub: '#6 · 19,973 babies' },
      { a: 'Jamie', sub: '#24 · 11,529 babies' },
      { a: 'Jennifer', sub: '#1 · 58,374 babies' },
      { a: 'Jessica', sub: '#3 · 33,924 babies' },
      { a: 'Kelly', sub: '#19 · 13,710 babies' }
    ]},
    { name: 'A–Z, continued', items: [
      { a: 'Kimberly', sub: '#11 · 18,497 babies' },
      { a: 'Laura', sub: '#21 · 12,916 babies' },
      { a: 'Lisa', sub: '#16 · 15,664 babies' },
      { a: 'Mary', sub: '#25 · 11,474 babies' },
      { a: 'Melissa', sub: '#4 · 31,629 babies' },
      { a: 'Michelle', sub: '#10 · 19,119 babies' },
      { a: 'Nicole', sub: '#7 · 19,917 babies' },
      { a: 'Rachel', sub: '#23 · 11,618 babies' },
      { a: 'Rebecca', sub: '#17 · 15,281 babies' },
      { a: 'Sarah', sub: '#5 · 25,757 babies' },
      { a: 'Stephanie', sub: '#13 · 17,841 babies' },
      { a: 'Tiffany', sub: '#14 · 16,228 babies' }
    ]}
  ]
},
{
  // Source: Social Security Administration, Popular Baby Names, 1960 (ssa.gov/oact/babynames, top 50 by number of births).
  // Steven: the 2025 lists plus an old year. Same format: no hints, A–Z, rank shows once found.
  // match full, exact spellings: Debra, Deborah and Debbie are three separate names on the girls' list.
  slug: 'top-baby-boy-names-1960',
  created: '2026-11-28T12:46:12-06:00',
  title: 'Top 25 Boy Names: 1960',
  sub: 'America\'s most popular, per Social Security',
  blurb: 'The 25 most popular names for baby boys born in the U.S. in 1960, from Social Security records. Listed alphabetically, no hints. Each name\'s rank shows when you find it.',
  category: 'Culture',
  tags: ['Baby Names', 'Throwback'],
  icon: '👶',
  match: 'full',
  nope: { stephen: 'Close! This one is spelled with a v.', jeff: 'Use the full name.', greg: 'Use the full name.', tim: 'Use the full name.', mike: 'Use the full name.', tom: 'Use the full name.', bob: 'Use the full name.', jim: 'Use the full name.', steve: 'Use the full name.' },
  hideSub: true,
  mode: 'timed',
  time: 300,
  cols: 'two',
  groups: [
    { name: 'A–Z', items: [
      { a: 'Anthony', sub: '#25 · 19,499 babies' },
      { a: 'Brian', sub: '#20 · 22,000 babies' },
      { a: 'Charles', sub: '#13 · 29,677 babies' },
      { a: 'Daniel', sub: '#17 · 25,945 babies' },
      { a: 'David', sub: '#1 · 85,929 babies' },
      { a: 'Donald', sub: '#19 · 22,744 babies' },
      { a: 'Gary', sub: '#22 · 21,693 babies' },
      { a: 'Gregory', sub: '#24 · 20,304 babies' },
      { a: 'James', sub: '#3 · 76,815 babies' },
      { a: 'Jeffrey', sub: '#14 · 28,841 babies' },
      { a: 'John', sub: '#4 · 76,096 babies' },
      { a: 'Joseph', sub: '#12 · 29,749 babies' },
      { a: 'Kenneth', sub: '#16 · 27,701 babies' }
    ]},
    { name: 'A–Z, continued', items: [
      { a: 'Kevin', sub: '#15 · 28,400 babies' },
      { a: 'Mark', sub: '#6 · 58,727 babies' },
      { a: 'Michael', sub: '#2 · 84,153 babies' },
      { a: 'Paul', sub: '#18 · 25,642 babies' },
      { a: 'Richard', sub: '#8 · 43,553 babies' },
      { a: 'Robert', sub: '#5 · 72,357 babies' },
      { a: 'Ronald', sub: '#21 · 21,714 babies' },
      { a: 'Scott', sub: '#23 · 21,606 babies' },
      { a: 'Steven', sub: '#10 · 33,878 babies' },
      { a: 'Thomas', sub: '#9 · 39,278 babies' },
      { a: 'Timothy', sub: '#11 · 30,498 babies' },
      { a: 'William', sub: '#7 · 49,361 babies' }
    ]}
  ]
},
{
  // Source: Social Security Administration, Popular Baby Names, 1960 (ssa.gov/oact/babynames, top 50 by number of births).
  // Steven: the 2025 lists plus an old year. Same format: no hints, A–Z, rank shows once found.
  // match full, exact spellings: Debra, Deborah and Debbie are three separate names on the girls' list.
  slug: 'top-baby-girl-names-1960',
  created: '2026-11-28T12:46:12-06:00',
  title: 'Top 25 Girl Names: 1960',
  sub: 'America\'s most popular, per Social Security',
  blurb: 'The 25 most popular names for baby girls born in the U.S. in 1960, from Social Security records. Listed alphabetically, no hints. Each name\'s rank shows when you find it.',
  category: 'Culture',
  tags: ['Baby Names', 'Throwback'],
  icon: '👶',
  match: 'full',
  nope: { cathy: 'Close! This one starts with a K.', kathleen: 'Not quite. Think shorter.', sue: 'Use the full name.', pam: 'Use the full name.', liz: 'Use the full name.', patty: 'Not quite. Use the full name.' },
  hideSub: true,
  mode: 'timed',
  time: 300,
  cols: 'two',
  groups: [
    { name: 'A–Z', items: [
      { a: 'Barbara', sub: '#12 · 24,454 babies' },
      { a: 'Brenda', sub: '#13 · 23,963 babies' },
      { a: 'Carol', sub: '#23 · 17,463 babies' },
      { a: 'Cheryl', sub: '#17 · 19,120 babies' },
      { a: 'Cynthia', sub: '#9 · 26,706 babies' },
      { a: 'Debbie', sub: '#24 · 17,067 babies' },
      { a: 'Deborah', sub: '#10 · 25,266 babies' },
      { a: 'Debra', sub: '#8 · 26,732 babies' },
      { a: 'Diane', sub: '#22 · 17,909 babies', alias: ['dianne'] },
      { a: 'Donna', sub: '#5 · 34,138 babies' },
      { a: 'Elizabeth', sub: '#18 · 18,859 babies' },
      { a: 'Karen', sub: '#4 · 36,378 babies' },
      { a: 'Kathy', sub: '#21 · 18,478 babies' }
    ]},
    { name: 'A–Z, continued', items: [
      { a: 'Laura', sub: '#25 · 17,060 babies' },
      { a: 'Linda', sub: '#3 · 37,316 babies' },
      { a: 'Lisa', sub: '#6 · 33,693 babies' },
      { a: 'Lori', sub: '#20 · 18,690 babies', alias: ['lorie'] },
      { a: 'Mary', sub: '#1 · 51,472 babies' },
      { a: 'Nancy', sub: '#15 · 21,891 babies' },
      { a: 'Pamela', sub: '#14 · 22,092 babies' },
      { a: 'Patricia', sub: '#7 · 32,113 babies' },
      { a: 'Sandra', sub: '#11 · 24,572 babies' },
      { a: 'Sharon', sub: '#16 · 20,414 babies' },
      { a: 'Susan', sub: '#2 · 39,208 babies' },
      { a: 'Teresa', sub: '#19 · 18,839 babies' }
    ]}
  ]
},{
  // UN M49 "Europe" region: 43 UN member states plus the Holy See (observer) = 44. Grouped by M49 subregion.
  // Cyprus, Turkey, Georgia, Armenia, Azerbaijan are Western Asia in M49 (they are on the Asia quiz); Kazakhstan is Central Asia; Kosovo is not a UN member.
  slug: 'europe-countries',
  created: '2026-11-26T00:05:33-06:00',
  title: 'Countries of Europe',
  sub: 'Name all 44',
  blurb: 'All 44 countries of Europe as the UN groups them, including Vatican City. Grouped by region, A to Z.',
  category: 'Geography',
  tags: ['World'],
  match: 'full',
  nope: {
    turkey: 'The UN groups Turkey with Western Asia. It\'s on the Asia quiz.',
    turkiye: 'The UN groups Turkey with Western Asia. It\'s on the Asia quiz.',
    cyprus: 'The UN groups Cyprus with Western Asia, even though it\'s in the EU. It\'s on the Asia quiz.',
    georgia: 'The UN groups Georgia with Western Asia. It\'s on the Asia quiz.',
    armenia: 'The UN groups Armenia with Western Asia. It\'s on the Asia quiz.',
    azerbaijan: 'The UN groups Azerbaijan with Western Asia. It\'s on the Asia quiz.',
    kazakhstan: 'The UN groups Kazakhstan with Central Asia. It\'s on the Asia quiz.',
    kosovo: 'Kosovo isn\'t a UN member, so it isn\'t on this board.',
    england: 'Part of the United Kingdom.',
    scotland: 'Part of the United Kingdom.',
    wales: 'Part of the United Kingdom.',
    northernireland: 'Part of the United Kingdom.',
    greatbritain: 'Try the country\'s full name.',
    greenland: 'Part of the Kingdom of Denmark.',
    gibraltar: 'A British territory.',
    faroeislands: 'Part of the Kingdom of Denmark.',
    yugoslavia: 'Broke up in the 1990s.',
    czechoslovakia: 'Split into two countries in 1993.',
    ussr: 'Broke up in 1991.',
    sovietunion: 'Broke up in 1991.'
  },
  mode: 'timed',
  time: 540,
  cols: 'two',
  groups: [
    { name: 'Eastern Europe', note: '10', items: [
      { a: 'Belarus' },
      { a: 'Bulgaria' },
      { a: 'Czechia', alias: ['czech republic'] },
      { a: 'Hungary' },
      { a: 'Moldova' },
      { a: 'Poland' },
      { a: 'Romania', alias: ['rumania'] },
      { a: 'Russia', alias: ['russian federation'] },
      { a: 'Slovakia' },
      { a: 'Ukraine', alias: ['the ukraine'] }
    ]},
    { name: 'Northern Europe', note: '10', items: [
      { a: 'Denmark' },
      { a: 'Estonia' },
      { a: 'Finland' },
      { a: 'Iceland' },
      { a: 'Ireland', alias: ['republic of ireland', 'eire'] },
      { a: 'Latvia' },
      { a: 'Lithuania' },
      { a: 'Norway' },
      { a: 'Sweden' },
      { a: 'United Kingdom', alias: ['uk', 'u k', 'britain', 'great britain'] }
    ]},
    { name: 'Southern Europe', note: '15', items: [
      { a: 'Albania' },
      { a: 'Andorra' },
      { a: 'Bosnia and Herzegovina', alias: ['bosnia', 'bosnia herzegovina', 'bosnia & herzegovina'] },
      { a: 'Croatia' },
      { a: 'Greece' },
      { a: 'Italy' },
      { a: 'Malta' },
      { a: 'Montenegro' },
      { a: 'North Macedonia', alias: ['macedonia'] },
      { a: 'Portugal' },
      { a: 'San Marino' },
      { a: 'Serbia' },
      { a: 'Slovenia' },
      { a: 'Spain' },
      { a: 'Vatican City', alias: ['vatican', 'holy see', 'the vatican', 'vatican city state'] }
    ]},
    { name: 'Western Europe', note: '9', items: [
      { a: 'Austria' },
      { a: 'Belgium' },
      { a: 'France' },
      { a: 'Germany' },
      { a: 'Liechtenstein', alias: ['lichtenstein', 'liechenstein'] },
      { a: 'Luxembourg', alias: ['luxemburg', 'luxembourgh'] },
      { a: 'Monaco' },
      { a: 'Netherlands', alias: ['the netherlands', 'holland'] },
      { a: 'Switzerland' }
    ]}
  ]
},

{
  // UN M49 "Asia" region: 47 UN member states plus the State of Palestine (observer) = 48. Grouped by M49 subregion.
  // Russia is Eastern Europe in M49 (on the Europe quiz). Taiwan, Hong Kong, Macau are not separate UN members/observers.
  slug: 'asia-countries',
  created: '2026-11-26T00:05:33-06:00',
  title: 'Countries of Asia',
  sub: 'Name all 48',
  blurb: 'All 48 countries of Asia as the UN groups them, from Turkey and Cyprus in the west to Japan in the east. Grouped by region, A to Z.',
  category: 'Geography',
  tags: ['World'],
  match: 'full',
  nope: {
    russia: 'The UN groups Russia with Europe. It\'s on the Europe quiz.',
    taiwan: 'Taiwan isn\'t a UN member or observer state, so it isn\'t on this board.',
    hongkong: 'Part of China.',
    macau: 'Part of China.',
    macao: 'Part of China.',
    tibet: 'Part of China.',
    egypt: 'The UN groups Egypt with Africa.',
    burma: 'It\'s called Myanmar now.',
    ceylon: 'It\'s called Sri Lanka now.',
    siam: 'It\'s called Thailand now.',
    persia: 'It\'s called Iran now.',
    kurdistan: 'Not a country.',
    australia: 'That\'s its own continent!'
  },
  mode: 'timed',
  time: 600,
  cols: 'two',
  groups: [
    { name: 'Central Asia', note: '5', items: [
      { a: 'Kazakhstan' },
      { a: 'Kyrgyzstan', alias: ['kyrgyz republic', 'kirgizstan'] },
      { a: 'Tajikistan' },
      { a: 'Turkmenistan' },
      { a: 'Uzbekistan' }
    ]},
    { name: 'East Asia', note: '5', items: [
      { a: 'China', alias: ['peoples republic of china', 'prc'] },
      { a: 'Japan' },
      { a: 'Mongolia' },
      { a: 'North Korea', alias: ['dprk', 'n korea'] },
      { a: 'South Korea', alias: ['korea', 's korea', 'republic of korea'] }
    ]},
    { name: 'Southeast Asia', note: '11', items: [
      { a: 'Brunei' },
      { a: 'Cambodia' },
      { a: 'Indonesia' },
      { a: 'Laos' },
      { a: 'Malaysia' },
      { a: 'Myanmar' },
      { a: 'Philippines', alias: ['phillipines', 'philipines', 'the philippines'] },
      { a: 'Singapore' },
      { a: 'Thailand' },
      { a: 'Timor-Leste', alias: ['east timor', 'timor leste', 'timor'] },
      { a: 'Vietnam', alias: ['viet nam'] }
    ]},
    { name: 'South Asia', note: '9', items: [
      { a: 'Afghanistan' },
      { a: 'Bangladesh' },
      { a: 'Bhutan' },
      { a: 'India' },
      { a: 'Iran' },
      { a: 'Maldives', alias: ['the maldives'] },
      { a: 'Nepal' },
      { a: 'Pakistan' },
      { a: 'Sri Lanka' }
    ]},
    { name: 'Western Asia', note: '18', items: [
      { a: 'Armenia' },
      { a: 'Azerbaijan' },
      { a: 'Bahrain' },
      { a: 'Cyprus' },
      { a: 'Georgia' },
      { a: 'Iraq' },
      { a: 'Israel' },
      { a: 'Jordan' },
      { a: 'Kuwait' },
      { a: 'Lebanon' },
      { a: 'Oman' },
      { a: 'Palestine', alias: ['state of palestine'] },
      { a: 'Qatar' },
      { a: 'Saudi Arabia', alias: ['saudi'] },
      { a: 'Syria' },
      { a: 'Turkey', alias: ['turkiye'] },
      { a: 'United Arab Emirates', alias: ['uae', 'u a e', 'emirates'] },
      { a: 'Yemen' }
    ]}
  ]
},

{
  // US Census Bureau Vintage 2025 city population estimates (July 1, 2025), per Wikipedia "List of United States cities by population" (read 2026-11-26).
  slug: 'largest-us-cities-top10',
  created: '2026-11-26T00:05:33-06:00',
  title: 'Largest U.S. Cities: Top 10',
  sub: 'By population, 2025',
  blurb: 'The 10 biggest U.S. cities by population within city limits, from the Census Bureau\'s July 2025 estimates. Metro areas don\'t count. Population is your clue.',
  category: 'Geography',
  tags: ['US States'],
  icon: '🏙️',
  match: 'full',
  nope: {
    jacksonville: 'Big, but not in the top 10.',
    austin: 'Big, but not in the top 10.',
    sanjose: 'Big, but not in the top 10.',
    charlotte: 'Big, but not in the top 10.',
    columbus: 'Big, but not in the top 10.',
    indianapolis: 'Big, but not in the top 10.',
    sanfrancisco: 'Big, but not in the top 10.',
    seattle: 'Big, but not in the top 10.',
    denver: 'Big, but not in the top 10.',
    nashville: 'Big, but not in the top 10.',
    oklahomacity: 'Big, but not in the top 10.',
    washington: 'Big, but not in the top 10.',
    elpaso: 'Big, but not in the top 10.',
    lasvegas: 'Big, but not in the top 10.',
    boston: 'Big, but not in the top 10.',
    detroit: 'Big, but not in the top 10.',
    louisville: 'Big, but not in the top 10.',
    portland: 'Big, but not in the top 10.',
    memphis: 'Big, but not in the top 10.',
    baltimore: 'Big, but not in the top 10.',
    milwaukee: 'Not in the top 10.',
    albuquerque: 'Not in the top 10.',
    tucson: 'Not in the top 10.',
    miami: 'Miami\'s metro is huge, but the city itself isn\'t in the top 10.',
    atlanta: 'Atlanta\'s metro is huge, but the city itself isn\'t in the top 10.'
  },
  mode: 'timed',
  time: 150,
  cols: 'single',
  groups: [
    { name: 'Top 10', note: 'July 2025 estimates', items: [
      { a: 'New York', rk: '1', hint: '8,584,629', alias: ['new york city', 'nyc', 'ny', 'new york ny'] },
      { a: 'Los Angeles', rk: '2', hint: '3,869,089', alias: ['la', 'l a'] },
      { a: 'Chicago', rk: '3', hint: '2,731,585' },
      { a: 'Houston', rk: '4', hint: '2,397,315' },
      { a: 'Phoenix', rk: '5', hint: '1,665,481' },
      { a: 'Philadelphia', rk: '6', hint: '1,574,281', alias: ['philly'] },
      { a: 'San Antonio', rk: '7', hint: '1,548,422' },
      { a: 'San Diego', rk: '8', hint: '1,406,106' },
      { a: 'Dallas', rk: '9', hint: '1,329,491' },
      { a: 'Fort Worth', rk: '10', hint: '1,028,117', alias: ['ft worth', 'ft. worth'] }
    ]}
  ]
},

{
  // US Census Bureau Vintage 2025 city population estimates (July 1, 2025), per Wikipedia "List of United States cities by population" (read 2026-11-26).
  slug: 'largest-us-cities-top30',
  created: '2026-11-26T00:05:33-06:00',
  title: 'Largest U.S. Cities: Top 30',
  sub: 'By population, 2025',
  blurb: 'The 30 biggest U.S. cities by population within city limits, from the Census Bureau\'s July 2025 estimates. Metro areas don\'t count. Population is your clue.',
  category: 'Geography',
  tags: ['US States'],
  icon: '🏙️',
  match: 'full',
  nope: {
    milwaukee: 'Close! Just outside the top 30.',
    albuquerque: 'Not in the top 30.',
    tucson: 'Not in the top 30.',
    miami: 'Miami\'s metro is huge, but the city itself isn\'t in the top 30.',
    atlanta: 'Atlanta\'s metro is huge, but the city itself isn\'t in the top 30.'
  },
  mode: 'timed',
  time: 420,
  cols: 'two',
  groups: [
    { name: 'Top 30', note: 'July 2025 estimates', items: [
      { a: 'New York', rk: '1', hint: '8,584,629', alias: ['new york city', 'nyc', 'ny', 'new york ny'] },
      { a: 'Los Angeles', rk: '2', hint: '3,869,089', alias: ['la', 'l a'] },
      { a: 'Chicago', rk: '3', hint: '2,731,585' },
      { a: 'Houston', rk: '4', hint: '2,397,315' },
      { a: 'Phoenix', rk: '5', hint: '1,665,481' },
      { a: 'Philadelphia', rk: '6', hint: '1,574,281', alias: ['philly'] },
      { a: 'San Antonio', rk: '7', hint: '1,548,422' },
      { a: 'San Diego', rk: '8', hint: '1,406,106' },
      { a: 'Dallas', rk: '9', hint: '1,329,491' },
      { a: 'Fort Worth', rk: '10', hint: '1,028,117', alias: ['ft worth', 'ft. worth'] },
      { a: 'Jacksonville', rk: '11', hint: '1,017,689' },
      { a: 'Austin', rk: '12', hint: '1,002,632' },
      { a: 'San Jose', rk: '13', hint: '989,814' },
      { a: 'Charlotte', rk: '14', hint: '964,784' },
      { a: 'Columbus', rk: '15', hint: '938,396' },
      { a: 'Indianapolis', rk: '16', hint: '901,116', alias: ['indy'] },
      { a: 'San Francisco', rk: '17', hint: '826,079', alias: ['sf', 'san fran'] },
      { a: 'Seattle', rk: '18', hint: '784,777' },
      { a: 'Denver', rk: '19', hint: '740,613' },
      { a: 'Nashville', rk: '20', hint: '721,074' },
      { a: 'Oklahoma City', rk: '21', hint: '719,849', alias: ['okc'] },
      { a: 'Washington', rk: '22', hint: '693,645', alias: ['washington dc', 'dc', 'd c', 'washington d c'] },
      { a: 'El Paso', rk: '23', hint: '683,012' },
      { a: 'Las Vegas', rk: '24', hint: '679,817', alias: ['vegas'] },
      { a: 'Boston', rk: '25', hint: '672,973' },
      { a: 'Detroit', rk: '26', hint: '649,095' },
      { a: 'Louisville', rk: '27', hint: '641,962' },
      { a: 'Portland', rk: '28', hint: '635,109', alias: ['portland oregon'] },
      { a: 'Memphis', rk: '29', hint: '609,647' },
      { a: 'Baltimore', rk: '30', hint: '569,997' }
    ]}
  ]
},

{
  // Elements 1-20 in atomic-number order (IUPAC). US spellings shown; British spellings accepted.
  slug: 'periodic-table-first-20',
  created: '2026-11-26T00:05:33-06:00',
  title: 'Periodic Table: First 20',
  sub: 'Hydrogen to calcium',
  blurb: 'Name the first 20 elements of the periodic table. The atomic number and chemical symbol are your clues.',
  category: 'Science',
  tags: ['Chemistry'],
  icon: '⚗️',
  match: 'full',
  nope: {
    iron: 'Iron is number 26.',
    copper: 'Copper is number 29.',
    gold: 'Gold is number 79.',
    silver: 'Silver is number 47.',
    zinc: 'Zinc is number 30.',
    titanium: 'Titanium is number 22.',
    scandium: 'So close! Scandium is number 21.',
    lead: 'Lead is number 82.',
    mercury: 'Mercury is number 80.',
    iodine: 'Iodine is number 53.',
    uranium: 'Uranium is number 92.',
    tin: 'Tin is number 50.',
    water: 'Water is a compound, not an element.'
  },
  mode: 'timed',
  time: 240,
  cols: 'two',
  groups: [
    { name: '1–10', items: [
      { a: 'Hydrogen', rk: '1', hint: 'H' },
      { a: 'Helium', rk: '2', hint: 'He' },
      { a: 'Lithium', rk: '3', hint: 'Li' },
      { a: 'Beryllium', rk: '4', hint: 'Be', alias: ['berylium'] },
      { a: 'Boron', rk: '5', hint: 'B' },
      { a: 'Carbon', rk: '6', hint: 'C' },
      { a: 'Nitrogen', rk: '7', hint: 'N' },
      { a: 'Oxygen', rk: '8', hint: 'O' },
      { a: 'Fluorine', rk: '9', hint: 'F', alias: ['flourine', 'fluorene'] },
      { a: 'Neon', rk: '10', hint: 'Ne' }
    ]},
    { name: '11–20', items: [
      { a: 'Sodium', rk: '11', hint: 'Na' },
      { a: 'Magnesium', rk: '12', hint: 'Mg' },
      { a: 'Aluminum', rk: '13', hint: 'Al', alias: ['aluminium'] },
      { a: 'Silicon', rk: '14', hint: 'Si' },
      { a: 'Phosphorus', rk: '15', hint: 'P', alias: ['phosphorous', 'phosphoros'] },
      { a: 'Sulfur', rk: '16', hint: 'S', alias: ['sulphur'] },
      { a: 'Chlorine', rk: '17', hint: 'Cl' },
      { a: 'Argon', rk: '18', hint: 'Ar' },
      { a: 'Potassium', rk: '19', hint: 'K' },
      { a: 'Calcium', rk: '20', hint: 'Ca' }
    ]}
  ]
},

{
  // Zippia, "The 10 Largest Cereal Brands In The United States" (Kristin Kizer, Apr 28 2023, fact-checked May 11 2023),
  // https://www.zippia.com/advice/largest-cereal-brands/ . Ranked by boxes sold, as Zippia lists them; annual sales shown in hints.
  // Zippia's dollar figures match IRI numbers reported around 2018 (e.g. Frosted Flakes $412.6M), so the label stays "as of 2023".
  slug: 'largest-cereal-brands',
  created: '2026-11-26T11:11:24-06:00',
  title: 'America\'s Biggest Cereal Brands',
  sub: 'The top 10, by boxes sold',
  blurb: 'The 10 biggest cereal brands in the U.S. by boxes sold, per Zippia\'s 2023 ranking. The maker and boxes sold per year are your clues.',
  category: 'Food & Drink',
  tags: ['Cereal', 'Companies'],
  icon: '🥣',
  match: 'full',
  nope: {
    reesespuffs: 'Popular, but not in this top 10.', raisinbran: 'Not in this top 10.', ricekrispies: 'Not in this top 10.', capncrunch: 'Not in this top 10.', captaincrunch: 'Not in this top 10.',
    cocoapuffs: 'Not in this top 10.', specialk: 'Not in this top 10.', applejacks: 'Not in this top 10.', cornflakes: 'Not in this top 10.', trix: 'Not in this top 10.', cocoapebbles: 'Close! Fruity Pebbles is the one on the list.'
  },
  mode: 'timed',
  time: 150,
  cols: 'single',
  groups: [
    { name: 'Top 10', note: 'Zippia, 2023', items: [
      { a: 'Cheerios', rk: '1', hint: 'General Mills · 139.1M boxes', alias: ['original cheerios', 'plain cheerios'] },
      { a: 'Frosted Flakes', rk: '2', hint: 'Kellogg\'s · 132.3M boxes', alias: ['frosties', 'sugar frosted flakes'] },
      { a: 'Honey Nut Cheerios', rk: '3', hint: 'General Mills · 129.3M boxes', alias: ['honey nut', 'honeynut cheerios'] },
      { a: 'Honey Bunches of Oats', rk: '4', hint: 'Post · 111.3M boxes', alias: ['honey bunches', 'honey bunch of oats', 'honey bunches oats'] },
      { a: 'Cinnamon Toast Crunch', rk: '5', hint: 'General Mills · 105.2M boxes', alias: ['ctc', 'cinnamon toast'] },
      { a: 'Froot Loops', rk: '6', hint: 'Kellogg\'s · 91.7M boxes', alias: ['fruit loops', 'froot loop', 'fruit loop'] },
      { a: 'Lucky Charms', rk: '7', hint: 'General Mills · 86.4M boxes', alias: ['lucky charm'] },
      { a: 'Frosted Mini-Wheats', rk: '8', hint: 'Kellogg\'s · 71.3M boxes', alias: ['mini wheats', 'frosted mini wheats', 'miniwheats', 'mini-wheats'] },
      { a: 'Life', rk: '9', hint: 'Quaker · 58.1M boxes', alias: ['life cereal', 'cinnamon life'] },
      { a: 'Fruity Pebbles', rk: '10', hint: 'Post · 54.1M boxes', alias: ['pebbles', 'fruity pebble'] }
    ]}
  ]
},
{
  // Classic U.S. candy bars, grouped by who makes them in the U.S. today (Hershey makes Kit Kat and Caramello under license). No reliable bar-by-bar sales ranking exists publicly, so this isn't ranked.
  slug: 'candy-bars',
  created: '2026-11-28T15:51:45-06:00',
  title: 'Classic Candy Bars',
  sub: 'Name 31, grouped by maker',
  blurb: 'The classic candy bars on U.S. shelves, grouped by the company that makes them here today. The maker is your only clue.',
  category: 'Food & Drink',
  tags: ['Candy', 'Companies'],
  icon: '🍫',
  match: 'full',
  nope: {
    mms: 'Delicious, but not a candy bar.',
    mandms: 'Delicious, but not a candy bar.',
    skittles: 'Delicious, but not a candy bar.',
    starburst: 'Delicious, but not a candy bar.',
    rolo: 'Delicious, but not a candy bar.',
    rolos: 'Delicious, but not a candy bar.',
    whoppers: 'Delicious, but not a candy bar.',
    milkduds: 'Delicious, but not a candy bar.',
    twizzlers: 'Delicious, but not a candy bar.',
    hersheyskisses: 'Delicious, but not a candy bar.',
    kisses: 'Delicious, but not a candy bar.',
    peanutmms: 'Delicious, but not a candy bar.',
    yorkpeppermintpattie: 'Delicious, but not a candy bar.',
    york: 'Delicious, but not a candy bar.',
    reesespieces: 'Delicious, but not a candy bar.',
    marsbar: 'Long gone from U.S. shelves (it\'s Snickers Almond now).',
    mars: 'Long gone from U.S. shelves (it\'s Snickers Almond now).',
    snickersalmond: 'Not on this list. Plain Snickers is!',
    dairymilk: 'A British favorite, not on this list.',
    cadburydairymilk: 'A British favorite, not on this list.',
    mrbig: 'A Canadian one! Not on this list.',
    aero: 'Not on this list.',
    lindt: 'Not on this list.',
    ghirardelli: 'Not on this list.',
    nestle: 'Name a bar. (Nestlé sold its U.S. candy to Ferrero.)',
    hershey: 'Name a bar. Hershey\'s plain milk chocolate bar counts: try "Hershey bar."'
  },
  mode: 'timed',
  time: 360,
  cols: 'two',
  groups: [
    { name: 'Hershey', note: '15', items: [
      { a: 'Hershey\'s Milk Chocolate', alias: ['hersheys', 'hershey bar', 'hersheys bar', 'hershey\'s bar', 'hersheys milk chocolate bar', 'hershey\'s milk chocolate bar', 'hershey milk chocolate'] },
      { a: 'Hershey\'s Cookies \'n\' Creme', alias: ['cookies n creme', 'cookies and cream', 'cookies n cream', 'cookies and creme', 'hersheys cookies and cream', 'hersheys cookies n cream'] },
      { a: 'Kit Kat' },
      { a: 'Reese\'s Peanut Butter Cups', alias: ['reeses', 'reese\'s', 'reeses cups', 'reese cups', 'peanut butter cups', 'reeses peanut butter cup', 'pb cups', 'reeses pb cups'] },
      { a: 'Reese\'s Fast Break', alias: ['fast break', 'fastbreak'] },
      { a: 'Reese\'s Take 5', alias: ['take 5', 'take five', 'reeses take five'] },
      { a: 'Almond Joy' },
      { a: 'Mounds' },
      { a: 'PayDay' },
      { a: 'Mr. Goodbar', alias: ['mister goodbar', 'goodbar', 'good bar'] },
      { a: 'Krackel', alias: ['krakel', 'crackel'] },
      { a: 'Whatchamacallit', alias: ['watchamacallit', 'whatchamacalit', 'whatchamacallit bar'] },
      { a: 'Heath', alias: ['heath bar'] },
      { a: 'Zero', alias: ['zero bar'] },
      { a: 'Caramello', alias: ['cadbury caramello', 'caramelo'] }
    ]},
    { name: 'Mars', note: '4', items: [
      { a: 'Snickers' },
      { a: 'Twix' },
      { a: 'Milky Way' },
      { a: '3 Musketeers', alias: ['three musketeers', '3 muskateers', 'three muskateers', 'musketeers'] }
    ]},
    { name: 'Ferrero', note: '7', items: [
      { a: 'Butterfinger' },
      { a: 'Baby Ruth', alias: ['babe ruth'] },
      { a: 'Crunch', alias: ['nestle crunch', 'crunch bar', 'nestlé crunch'] },
      { a: '100 Grand', alias: ['hundred grand', 'one hundred grand', '100 grand bar', '$100,000 bar', '100000 bar'] },
      { a: 'Oh Henry!', alias: ['o henry'] },
      { a: 'Kinder Bueno', alias: ['bueno', 'kinder bueno bar'] },
      { a: 'Chunky', alias: ['chunky bar'] }
    ]},
    { name: 'Everyone else', note: '5', items: [
      { a: 'Toblerone' },
      { a: 'Charleston Chew', alias: ['charleston chews'] },
      { a: 'Clark Bar', alias: ['clark'] },
      { a: 'Abba-Zaba', alias: ['aba zaba'] },
      { a: 'Big Hunk' }
    ]}
  ]
},

{
  slug: 'ballon-dor-winners',
  scoreKey: 'ballon-dor-winners-1990-yearly',
  created: '2026-11-30T16:18:09-06:00',
  title: 'Ballon d\'Or Winners Since 1990',
  sub: 'Every year, 1990 to 2025',
  blurb: 'Every Ballon d\'Or winner since 1990. The year is your clue.',
  category: 'Sports',
  tags: ['Soccer', 'Awards'],
  icon: '⚽',
  match: 'full',
  mode: 'timed',
  time: 300,
  cols: 'two',
  groups: [
    { name: 'Every winner, 1990 to 2025', items: [
      { a: 'Lothar Matthäus', rk: '1990', alias: ['lothar matthaus', 'matthaus', 'matthaeus'] },
      { a: 'Jean-Pierre Papin', rk: '1991', alias: ['papin'] },
      { a: 'Marco van Basten', rk: '1992', alias: ['van basten'] },
      { a: 'Roberto Baggio', rk: '1993', alias: ['baggio'] },
      { a: 'Hristo Stoichkov', rk: '1994', alias: ['stoichkov'] },
      { a: 'George Weah', rk: '1995', alias: ['weah'] },
      { a: 'Matthias Sammer', rk: '1996', alias: ['sammer'] },
      { a: 'Ronaldo', rk: '1997', alias: ['ronaldo nazario', 'r9', 'brazilian ronaldo'] },
      { a: 'Zinedine Zidane', rk: '1998', alias: ['zidane', 'zizou'] },
      { a: 'Rivaldo', rk: '1999' },
      { a: 'Luís Figo', rk: '2000', alias: ['luis figo', 'figo'] },
      { a: 'Michael Owen', rk: '2001', alias: ['owen'] },
      { a: 'Ronaldo', rk: '2002', alias: ['ronaldo nazario', 'r9', 'brazilian ronaldo'] },
      { a: 'Pavel Nedvěd', rk: '2003', alias: ['pavel nedved', 'nedved'] },
      { a: 'Andriy Shevchenko', rk: '2004', alias: ['shevchenko', 'andrei shevchenko'] },
      { a: 'Ronaldinho', rk: '2005' },
      { a: 'Fabio Cannavaro', rk: '2006', alias: ['cannavaro'] },
      { a: 'Kaká', rk: '2007', alias: ['kaka'] },
      { a: 'Cristiano Ronaldo', rk: '2008', alias: ['ronaldo', 'cr7'] },
      { a: 'Lionel Messi', rk: '2009', alias: ['messi', 'leo messi'] },
      { a: 'Lionel Messi', rk: '2010', alias: ['messi', 'leo messi'] },
      { a: 'Lionel Messi', rk: '2011', alias: ['messi', 'leo messi'] },
      { a: 'Lionel Messi', rk: '2012', alias: ['messi', 'leo messi'] },
      { a: 'Cristiano Ronaldo', rk: '2013', alias: ['ronaldo', 'cr7'] },
      { a: 'Cristiano Ronaldo', rk: '2014', alias: ['ronaldo', 'cr7'] },
      { a: 'Lionel Messi', rk: '2015', alias: ['messi', 'leo messi'] },
      { a: 'Cristiano Ronaldo', rk: '2016', alias: ['ronaldo', 'cr7'] },
      { a: 'Cristiano Ronaldo', rk: '2017', alias: ['ronaldo', 'cr7'] },
      { a: 'Luka Modrić', rk: '2018', alias: ['luka modric', 'modric'] },
      { a: 'Lionel Messi', rk: '2019', alias: ['messi', 'leo messi'] },
      { a: 'Lionel Messi', rk: '2021', alias: ['messi', 'leo messi'] },
      { a: 'Karim Benzema', rk: '2022', alias: ['benzema'] },
      { a: 'Lionel Messi', rk: '2023', alias: ['messi', 'leo messi'] },
      { a: 'Rodri', rk: '2024', alias: ['rodrigo hernandez'] },
      { a: 'Ousmane Dembélé', rk: '2025', alias: ['ousmane dembele', 'dembele'] }
    ]}
  ]
},

{
  slug: 'soccer-most-expensive-transfers',
  created: '2026-11-30T16:18:09-06:00',
  title: 'Most Expensive Transfers',
  sub: 'The 20 biggest fees of all time',
  blurb: 'The 20 players behind the biggest transfer fees in men\'s football, in euros, as of September 2026. Fee and year are your clues.',
  category: 'Sports',
  tags: ['Soccer', 'All-Time'],
  icon: '⚽',
  match: 'full',
  mode: 'timed',
  time: 360,
  cols: 'two',
  groups: [
    { name: 'Top 20', items: [
      { a: 'Neymar', rk: '1', hint: '€222M · 2017', alias: ['neymar jr', 'neymar da silva santos junior'] },
      { a: 'Kylian Mbappé', rk: '2', hint: '€180M · 2017', alias: ['kylian mbappe', 'mbappe'] },
      { a: 'Enzo Fernández', rk: '3 & 10', hint: '€146M · 2026 & €121M · 2023', alias: ['enzo fernandez', 'enzo'] },
      { a: 'Alexander Isak', rk: '4', hint: '€145M · 2025', alias: ['isak'] },
      { a: 'Morgan Rogers', rk: '5', hint: '€137M · 2026', alias: ['rogers'] },
      { a: 'Elliot Anderson', rk: '6', hint: '€136M · 2026', alias: ['elliott anderson'] },
      { a: 'João Félix', rk: '7', hint: '€126M · 2019', alias: ['joao felix'] },
      { a: 'Yan Diomande', rk: '8', hint: '€125M · 2026', alias: ['diomande'] },
      { a: 'Bradley Barcola', rk: '8', hint: '€125M · 2026', alias: ['barcola'] },
      { a: 'Antoine Griezmann', rk: '11', hint: '€120M · 2019', alias: ['griezmann'] },
      { a: 'Philippe Coutinho', rk: '12', hint: '€118M · 2018', alias: ['coutinho'] },
      { a: 'Jack Grealish', rk: '13', hint: '€118M · 2021', alias: ['grealish'] },
      { a: 'Florian Wirtz', rk: '14', hint: '€118M · 2025', alias: ['wirtz'] },
      { a: 'Declan Rice', rk: '15', hint: '€117M · 2023', alias: ['rice'] },
      { a: 'Moisés Caicedo', rk: '16', hint: '€116M · 2023', alias: ['moises caicedo', 'caicedo'] },
      { a: 'Romelu Lukaku', rk: '17', hint: '€115M · 2021', alias: ['lukaku'] },
      { a: 'Sandro Tonali', rk: '18', hint: '€108M · 2026', alias: ['tonali'] },
      { a: 'Ousmane Dembélé', rk: '19', hint: '€105M · 2017', alias: ['ousmane dembele', 'dembele'] },
      { a: 'Paul Pogba', rk: '19', hint: '€105M · 2016', alias: ['pogba'] },
      { a: 'Jude Bellingham', rk: '21', hint: '€103M · 2023', alias: ['bellingham'] }
    ]}
  ]
},

{
  slug: 'champions-league-winners',
  created: '2026-11-30T16:18:09-06:00',
  title: 'Champions League Winners',
  sub: 'All 24 clubs to lift the trophy',
  blurb: 'Every club that has won the European Cup or UEFA Champions League, through the 2025-26 season (Wikipedia list of finals). UEFA titles are your clue.',
  category: 'Sports',
  tags: ['Soccer', 'Champions', 'All-Time'],
  icon: '⚽',
  match: 'full',
  mode: 'timed',
  time: 420,
  cols: 'two',
  groups: [
    { name: 'European champions', items: [
      { a: 'Real Madrid', rk: '1', hint: '15 titles', alias: ['real', 'real madrid cf', 'los blancos'] },
      { a: 'AC Milan', rk: '2', hint: '7 titles', alias: ['milan', 'a c milan', 'acmilan'] },
      { a: 'Bayern Munich', rk: '3', hint: '6 titles', alias: ['bayern', 'fc bayern', 'fc bayern munich', 'bayern munchen'] },
      { a: 'Liverpool', rk: '4', hint: '6 titles', alias: ['liverpool fc', 'lfc', 'reds'] },
      { a: 'Barcelona', rk: '5', hint: '5 titles', alias: ['fc barcelona', 'barca', 'barça'] },
      { a: 'Ajax', rk: '6', hint: '4 titles', alias: ['ajax amsterdam', 'afc ajax'] },
      { a: 'Inter Milan', rk: '7', hint: '3 titles', alias: ['inter', 'internazionale', 'inter milano'] },
      { a: 'Manchester United', rk: '8', hint: '3 titles', alias: ['man united', 'man utd', 'manchester utd', 'mufc', 'united'] },
      { a: 'Juventus', rk: '9', hint: '2 titles', alias: ['juve', 'juventus fc'] },
      { a: 'Benfica', rk: '10', hint: '2 titles', alias: ['sl benfica'] },
      { a: 'Chelsea', rk: '11', hint: '2 titles', alias: ['chelsea fc', 'cfc'] },
      { a: 'Paris Saint-Germain', rk: '12', hint: '2 titles', alias: ['psg', 'paris sg', 'paris saint germain'] },
      { a: 'Nottingham Forest', rk: '13', hint: '2 titles', alias: ['forest', 'nottm forest'] },
      { a: 'Porto', rk: '14', hint: '2 titles', alias: ['fc porto', 'futebol clube do porto'] },
      { a: 'Borussia Dortmund', rk: '15', hint: '1 title', alias: ['dortmund', 'bvb', 'borussia dortmund'] },
      { a: 'Celtic', rk: '16', hint: '1 title', alias: ['celtic fc', 'glasgow celtic'] },
      { a: 'Hamburger SV', rk: '17', hint: '1 title', alias: ['hamburg', 'hamburger sv', 'hsv'] },
      { a: 'Steaua București', rk: '18', hint: '1 title', alias: ['steaua bucharest', 'steaua bucuresti', 'fcsb'] },
      { a: 'Marseille', rk: '19', hint: '1 title', alias: ['olympique marseille', 'om'] },
      { a: 'Manchester City', rk: '20', hint: '1 title', alias: ['man city', 'mcfc', 'city'] },
      { a: 'Feyenoord', rk: '21', hint: '1 title', alias: ['feyenoord rotterdam'] },
      { a: 'Aston Villa', rk: '22', hint: '1 title', alias: ['villa', 'avfc'] },
      { a: 'PSV Eindhoven', rk: '23', hint: '1 title', alias: ['psv', 'psv eindhoven'] },
      { a: 'Red Star Belgrade', rk: '24', hint: '1 title', alias: ['red star', 'crvena zvezda', 'red star belgrade'] }
    ]}
  ]
},

{
  slug: 'world-cup-winners',
  created: '2026-11-30T16:45:35-06:00',
  title: 'World Cup Winners',
  sub: 'Every country to win it, and every country to lose a final',
  blurb: 'Every country that has won the men\'s FIFA World Cup, through Spain\'s 2026 win, plus the countries that reached a final but never won one. The years are your clue.',
  category: 'Sports',
  tags: ['Soccer', 'Champions', 'All-Time'],
  icon: '🏆',
  mode: 'timed',
  time: 180,
  cols: 'two',
  nope: {
    portugal: 'Never made a final.',
    mexico: 'Never made a final.',
    usa: 'Never made a final. Third place in 1930, though.',
    unitedstates: 'Never made a final. Third place in 1930, though.',
    belgium: 'Never made a final.',
    czechrepublic: 'Close, but it had a different name back then.',
    czechia: 'Close, but it had a different name back then.',
    russia: 'Never made a final.',
    sovietunion: 'Never made a final.'
  },
  groups: [
    { name: 'Champions', items: [
      { a: 'Brazil', rk: '5 titles', hint: '1958, 1962, 1970, 1994, 2002' },
      { a: 'Germany', rk: '4 titles', hint: '1954, 1974, 1990, 2014', alias: ['west germany'] },
      { a: 'Italy', rk: '4 titles', hint: '1934, 1938, 1982, 2006' },
      { a: 'Argentina', rk: '3 titles', hint: '1978, 1986, 2022' },
      { a: 'France', rk: '2 titles', hint: '1998, 2018' },
      { a: 'Uruguay', rk: '2 titles', hint: '1930, 1950' },
      { a: 'Spain', rk: '2 titles', hint: '2010, 2026' },
      { a: 'England', rk: '1 title', hint: '1966' }
    ]},
    { name: 'Lost a final, never won', items: [
      { a: 'Netherlands', rk: '3 finals', hint: 'Lost 1974, 1978, 2010', alias: ['holland'] },
      { a: 'Hungary', rk: '2 finals', hint: 'Lost 1938, 1954' },
      { a: 'Czechoslovakia', rk: '2 finals', hint: 'Lost 1934, 1962' },
      { a: 'Sweden', rk: '1 final', hint: 'Lost 1958' },
      { a: 'Croatia', rk: '1 final', hint: 'Lost 2018' }
    ]}
  ]
},

{
  slug: 'ea-fc-27-top-ratings',
  created: '2026-11-30T16:18:09-06:00',
  title: 'EA FC 27 Top Ratings',
  sub: 'The top 25 men at launch',
  blurb: 'The 25 highest-rated men in EA Sports FC 27 at launch (September 2026), per EA\'s official ratings. Overall rating, position and club are your clues.',
  category: 'Games',
  tags: ['Soccer', 'Video Games'],
  icon: '⚽',
  match: 'full',
  mode: 'timed',
  time: 360,
  cols: 'two',
  groups: [
    { name: 'Top 25', items: [
      { a: 'Kylian Mbappé', rk: '1', hint: '91 · ST · Real Madrid', alias: ['kylian mbappe', 'mbappe'] },
      { a: 'Erling Haaland', rk: '2', hint: '91 · ST · Man City', alias: ['haaland'] },
      { a: 'Lamine Yamal', rk: '3', hint: '90 · RW · Barcelona', alias: ['yamal'] },
      { a: 'Harry Kane', rk: '4', hint: '90 · ST · Bayern', alias: ['kane'] },
      { a: 'Ousmane Dembélé', rk: '5', hint: '90 · ST · PSG', alias: ['ousmane dembele', 'dembele'] },
      { a: 'Rodri', rk: '6', hint: '90 · CDM · Barcelona', alias: ['rodrigo hernandez'] },
      { a: 'Michael Olise', rk: '7', hint: '90 · RM · Bayern', alias: ['olise'] },
      { a: 'Thibaut Courtois', rk: '8', hint: '90 · GK · Real Madrid', alias: ['courtois'] },
      { a: 'Pedri', rk: '9', hint: '90 · CM · Barcelona' },
      { a: 'Vitinha', rk: '10', hint: '90 · CM · PSG' },
      { a: 'Jude Bellingham', rk: '11', hint: '90 · CAM · Real Madrid', alias: ['bellingham'] },
      { a: 'Khvicha Kvaratskhelia', rk: '12', hint: '89 · LW · PSG', alias: ['kvaratskhelia', 'kvara', 'kvaradona'] },
      { a: 'Nuno Mendes', rk: '13', hint: '89 · LB · PSG', alias: ['mendes'] },
      { a: 'Vinícius Júnior', rk: '14', hint: '89 · LW · Real Madrid', alias: ['vinicius junior', 'vinicius jr', 'vini jr', 'vinicius', 'vini'] },
      { a: 'Lionel Messi', rk: '15', hint: '89 · CAM · Inter Miami', alias: ['messi'] },
      { a: 'Bruno Fernandes', rk: '16', hint: '89 · CAM · Man United', alias: ['bruno'] },
      { a: 'Gabriel Magalhães', rk: '17', hint: '89 · CB · Arsenal', alias: ['gabriel', 'gabriel magalhaes'] },
      { a: 'Willian Pacho', rk: '18', hint: '89 · CB · PSG', alias: ['pacho'] },
      { a: 'Gianluigi Donnarumma', rk: '19', hint: '89 · GK · Man City', alias: ['donnarumma'] },
      { a: 'William Saliba', rk: '20', hint: '88 · CB · Arsenal', alias: ['saliba'] },
      { a: 'João Neves', rk: '21', hint: '88 · CM · PSG', alias: ['joao neves'] },
      { a: 'Raphinha', rk: '22', hint: '88 · LW · Barcelona' },
      { a: 'Joshua Kimmich', rk: '23', hint: '88 · CDM · Bayern', alias: ['kimmich'] },
      { a: 'David Raya', rk: '24', hint: '88 · GK · Arsenal', alias: ['raya'] },
      { a: 'Declan Rice', rk: '25', hint: '88 · CDM · Arsenal', alias: ['rice'] }
    ]}
  ]
},

{
  // The 20 Christmas songs most people know: 10 carols and 10 classics.
  // Carol clues are public-domain lines; the rest use the famous recording or a description.
  slug: 'christmas-songs',
  scoreKey: 'christmas-songs-20',
  title: 'Christmas Songs',
  sub: 'The 20 everybody knows',
  blurb: 'Twenty Christmas songs everybody knows, from church carols to radio classics.',
  category: 'Music',
  tags: ['Christmas'],
  icon: '🎶',
  featured: true,
  match: 'full',
  nope: {
    christmas: 'Which one?',
    silverbells: 'Not on this list.',
    feliznavidad: 'Not on this list.',
    lastchristmas: 'Not on this list.',
    littledrummerboy: 'Not on this list.',
    thelittledrummerboy: 'Not on this list.',
    sleighride: 'Not on this list.',
    wewishyouamerrychristmas: 'Not on this list.',
    thetwelvedaysofchristmas: 'Not on this list.',
    twelvedaysofchristmas: 'Not on this list.',
    whatchildisthis: 'Not on this list.',
    godrestyemerrygentlemen: 'Not on this list.'
  },
  mode: 'timed',
  time: 300,
  cols: 'two',
  created: '2026-11-30T17:30:00-06:00',
  groups: [
    { name: 'Carols', items: [
      { a: 'Joy to the World', hint: '"The Lord is come; let earth receive her King"' },
      { a: 'Silent Night', hint: '"All is calm, all is bright"' },
      { a: 'O Holy Night', hint: '"The stars are brightly shining"', alias: ['oh holy night', 'holy night'] },
      { a: 'Hark! The Herald Angels Sing', hint: '"Glory to the newborn King"', alias: ['hark the herald angels sing', 'hark the herald', 'hark'] },
      { a: 'O Come, All Ye Faithful', hint: '"Joyful and triumphant"', alias: ['oh come all ye faithful', 'come all ye faithful', 'adeste fideles'] },
      { a: 'Away in a Manger', hint: '"No crib for a bed"', alias: ['away in the manger'] },
      { a: 'The First Noel', hint: '"Was to certain poor shepherds in fields as they lay"', alias: ['first noel', 'the first nowell', 'first nowell'] },
      { a: 'O Little Town of Bethlehem', hint: '"How still we see thee lie"', alias: ['oh little town of bethlehem', 'little town of bethlehem'] },
      { a: 'Deck the Halls', hint: '"Fa la la la la, la la la la"', alias: ['deck the hall'] },
      { a: 'Jingle Bells', hint: '"Dashing through the snow"' }
    ]},
    { name: 'Classics', items: [
      { a: 'White Christmas', hint: 'Bing Crosby · 1942' },
      { a: 'Santa Claus Is Comin\' to Town', hint: 'Better be good, he\'s making a list', alias: ['santa claus is coming to town', 'santa claus is comin to town'] },
      { a: 'Winter Wonderland', hint: 'Sleigh bells ring and we build a snowman' },
      { a: 'The Christmas Song', hint: 'Nat King Cole · 1946', alias: ['chestnuts', 'chestnuts roasting', 'chestnuts roasting on an open fire'] },
      { a: 'Rudolph the Red-Nosed Reindeer', hint: 'Gene Autry · 1949', alias: ['rudolph', 'rudolph the red nosed reindeer'] },
      { a: 'Frosty the Snowman', hint: 'Gene Autry · 1950', alias: ['frosty'] },
      { a: 'Jingle Bell Rock', hint: 'Bobby Helms · 1957' },
      { a: 'Rockin\' Around the Christmas Tree', hint: 'Brenda Lee · 1958', alias: ['rocking around the christmas tree', 'rockin around', 'rocking around'] },
      { a: 'Let It Snow! Let It Snow! Let It Snow!', hint: 'Dean Martin · 1959', alias: ['let it snow'] },
      { a: 'All I Want for Christmas Is You', hint: 'Mariah Carey · 1994', alias: ['all i want for christmas'] }
    ]}
  ]
},
{
  // Theatrical Christmas movies (no TV specials), release year from Wikipedia. Clues never use a word from the title.
  slug: 'christmas-movies',
  title: 'Christmas Movies',
  sub: 'The ones everybody rewatches',
  blurb: 'Twenty-four Christmas movies, from It\'s a Wonderful Life to Red One. The year and a one-line plot are your clue. Movies only, no TV specials.',
  category: 'Movies',
  tags: ['Christmas'],
  icon: '🎄',
  match: 'full',
  nope: {
    christmas: 'Which one? Lots of these have Christmas in the title.',
    acharliebrownchristmas: 'A classic, but it\'s a TV special. Movies only here.',
    charliebrownchristmas: 'A classic, but it\'s a TV special. Movies only here.',
    rudolphtherednosedreindeer: 'A classic, but it\'s a TV special. Movies only here.',
    holidayinn: 'A classic, but not on this list.',
    badsanta: 'Not on this list.',
    achristmascarol: 'Which one? There\'s a Muppet version on this list.',
    christmascarol: 'Which one? There\'s a Muppet version on this list.'
  },
  mode: 'timed',
  time: 360,
  cols: 'two',
  created: '2026-11-30T17:30:00-06:00',
  groups: [
    { name: 'Before 1990', items: [
      { a: 'It\'s a Wonderful Life', hint: '1946 · George Bailey gets a guardian angel', alias: ['wonderful life'] },
      { a: 'Miracle on 34th Street', hint: '1947 · A department-store Santa goes on trial', alias: ['miracle on 34th', 'miracle on thirty fourth street'] },
      { a: 'White Christmas', hint: '1954 · Bing Crosby and Danny Kaye save a Vermont inn' },
      { a: 'A Christmas Story', hint: '1983 · Ralphie wants a Red Ryder BB gun' },
      { a: 'Gremlins', hint: '1984 · Don\'t feed them after midnight' },
      { a: 'Scrooged', hint: '1988 · Bill Murray as a TV exec visited by three ghosts' },
      { a: 'Die Hard', hint: '1988 · John McClane crashes an office party' },
      { a: 'National Lampoon\'s Christmas Vacation', hint: '1989 · The Griswolds host the whole family', alias: ['christmas vacation', 'national lampoons christmas vacation'] }
    ]},
    { name: '1990s', items: [
      { a: 'Home Alone', hint: '1990 · Kevin vs. the Wet Bandits' },
      { a: 'Home Alone 2: Lost in New York', hint: '1992 · Kevin takes Manhattan', alias: ['home alone 2', 'home alone two', 'lost in new york'] },
      { a: 'The Muppet Christmas Carol', hint: '1992 · Michael Caine, with Kermit as Bob Cratchit', alias: ['muppets christmas carol'] },
      { a: 'The Nightmare Before Christmas', hint: '1993 · Jack Skellington finds Christmas Town', alias: ['nightmare before christmas'] },
      { a: 'The Santa Clause', hint: '1994 · Tim Allen puts on the suit', alias: ['santa clause', 'the santa claus', 'santa claus'] },
      { a: 'Jingle All the Way', hint: '1996 · Arnold hunts for a Turbo-Man doll' }
    ]},
    { name: 'Since 2000', items: [
      { a: 'How the Grinch Stole Christmas', hint: '2000 · Jim Carrey in green fur', alias: ['grinch', 'the grinch'] },
      { a: 'Elf', hint: '2003 · Buddy heads to New York to find his dad' },
      { a: 'Love Actually', hint: '2003 · Eight love stories in London' },
      { a: 'The Polar Express', hint: '2004 · Tom Hanks plays the conductor (and five others)' },
      { a: 'Christmas with the Kranks', hint: '2004 · Tim Allen and Jamie Lee Curtis try to skip the holiday', alias: ['the kranks', 'kranks'] },
      { a: 'The Holiday', hint: '2006 · Cameron Diaz and Kate Winslet swap houses' },
      { a: 'Four Christmases', hint: '2008 · Vince Vaughn and Reese Witherspoon\'s in-law marathon', alias: ['4 christmases'] },
      { a: 'Arthur Christmas', hint: '2011 · Santa\'s younger son saves the night' },
      { a: 'Klaus', hint: '2019 · A lazy postman in a frozen town (animated)' },
      { a: 'Red One', hint: '2024 · The Rock rescues a kidnapped Santa' }
    ]}
  ]
},
{
  // The eight from "A Visit from St. Nicholas" (1823), plus Rudolph (1939). Donner was "Dunder" in 1823 and "Donder" for decades; all count.
  slug: 'santas-reindeer',
  title: 'Santa\'s Reindeer',
  sub: 'All nine',
  blurb: 'The eight reindeer from \'Twas the Night Before Christmas, in the poem\'s order, plus the one with the nose.',
  category: 'Culture',
  tags: ['Christmas', 'Kids'],
  icon: '🦌',
  match: 'full',
  nope: {
    olive: 'Olive, the other reindeer? Nice try.',
    sven: 'That\'s Kristoff\'s reindeer in Frozen.',
    clarice: 'Rudolph\'s girlfriend, not on Santa\'s team.',
    santa: 'He drives. Name the reindeer.'
  },
  mode: 'timed',
  time: 90,
  cols: 'single',
  created: '2026-11-30T17:30:00-06:00',
  groups: [
    { name: 'The original eight', note: '1823 poem', items: [
      { a: 'Dasher' },
      { a: 'Dancer' },
      { a: 'Prancer' },
      { a: 'Vixen' },
      { a: 'Comet' },
      { a: 'Cupid' },
      { a: 'Donner', alias: ['donder', 'dunder', 'doner'] },
      { a: 'Blitzen', alias: ['blixem', 'blitzon', 'blitzan'] }
    ]},
    { name: 'Added in 1939', items: [
      { a: 'Rudolph', hint: 'The red nose', alias: ['rudolf'] }
    ]}
  ]
},
{
  // From Matthew 1–2 and Luke 1–2. People, places and the three gifts. The innkeeper, donkey and drummer boy are not in the text.
  slug: 'the-christmas-story',
  title: 'The Christmas Story',
  sub: 'Who\'s who in the first Christmas',
  blurb: 'Everyone in the Christmas story from Matthew and Luke, plus where it happened and the three gifts. The clue tells you who they are. Watch out: some pageant favorites aren\'t actually in the Bible.',
  category: 'Bible',
  tags: ['Bible', 'Christmas'],
  icon: '⭐',
  match: 'full',
  nope: {
    innkeeper: 'Every pageant has one, but the Bible never mentions an innkeeper.',
    theinnkeeper: 'Every pageant has one, but the Bible never mentions an innkeeper.',
    donkey: 'Every pageant has one, but no donkey is mentioned.',
    drummerboy: 'That\'s from a 1941 song, not the Bible.',
    littledrummerboy: 'That\'s from a 1941 song, not the Bible.',
    santa: 'Wrong Christmas story.',
    santaclaus: 'Wrong Christmas story.',
    gaspar: 'Tradition names them, but the Bible doesn\'t. Try "wise men".',
    caspar: 'Tradition names them, but the Bible doesn\'t. Try "wise men".',
    melchior: 'Tradition names them, but the Bible doesn\'t. Try "wise men".',
    balthasar: 'Tradition names them, but the Bible doesn\'t. Try "wise men".',
    angel: 'Which one? Name the angel, or the whole crowd of them.',
    star: 'It led the way, but name the people who followed it.'
  },
  mode: 'timed',
  time: 300,
  cols: 'two',
  created: '2026-11-30T17:30:00-06:00',
  groups: [
    { name: 'People', items: [
      { a: 'Mary', hint: 'Young woman in Nazareth, engaged to a carpenter', alias: ['virgin mary', 'mother mary'] },
      { a: 'Joseph', hint: 'Descendant of David, told the news in a dream' },
      { a: 'Jesus', hint: 'Born in Bethlehem, laid in a manger', alias: ['baby jesus', 'jesus christ', 'christ', 'emmanuel', 'immanuel'] },
      { a: 'Gabriel', hint: 'The angel who visited Mary', alias: ['angel gabriel', 'the angel gabriel'] },
      { a: 'Zechariah', hint: 'Priest struck silent in the temple', alias: ['zacharias', 'zachariah', 'zacharia', 'zechariah the priest'] },
      { a: 'Elizabeth', hint: 'Mary\'s relative, pregnant in her old age', alias: ['elisabeth'] },
      { a: 'John the Baptist', hint: 'Born six months before Jesus', alias: ['john baptist', 'john'] },
      { a: 'Caesar Augustus', hint: 'Ordered the census', alias: ['augustus', 'caesar', 'augustus caesar'] },
      { a: 'Quirinius', hint: 'Governor of Syria at the time', alias: ['cyrenius', 'quirinus'] },
      { a: 'King Herod', hint: 'Tried to kill the newborn king', alias: ['herod', 'herod the great'] },
      { a: 'The shepherds', hint: 'Watching their flocks by night', alias: ['shepherd', 'shepherds'] },
      { a: 'The heavenly host', hint: '"Glory to God in the highest"', alias: ['heavenly host', 'angels', 'the angels', 'host of angels', 'multitude of angels'] },
      { a: 'The wise men', hint: 'Followed a star from the east', alias: ['wise men', 'wisemen', 'magi', 'the magi', 'three wise men', 'three kings', 'kings', 'we three kings'] },
      { a: 'Simeon', hint: 'Held the baby in the temple, ready to die in peace' },
      { a: 'Anna', hint: 'Elderly prophetess who never left the temple' }
    ]},
    { name: 'Places', items: [
      { a: 'Bethlehem', hint: 'The town of David, where he was born' },
      { a: 'Nazareth', hint: 'Mary and Joseph\'s hometown' },
      { a: 'Jerusalem', hint: 'Where the wise men asked for directions' },
      { a: 'Egypt', hint: 'Where they fled from Herod' }
    ]},
    { name: 'The gifts', items: [
      { a: 'Gold' },
      { a: 'Frankincense', alias: ['frankencense', 'frankinsense', 'incense'] },
      { a: 'Myrrh', alias: ['mir', 'myrr', 'mer', 'murr'] }
    ]}
  ]
},
{
  // Exodus 20:1–17, numbered the way most Protestant churches do. Key words count ("steal", "sabbath", "idols").
  slug: 'ten-commandments',
  title: 'The Ten Commandments',
  sub: 'All ten, in order',
  blurb: 'The Ten Commandments from Exodus 20. You don\'t need the King James wording: the key word is enough ("steal", "sabbath", "idols"). Numbered the way most Protestant churches count them.',
  category: 'Bible',
  tags: ['Bible'],
  icon: '📜',
  match: 'full',
  nope: {
    lovegod: 'That\'s the greatest commandment (Matthew 22), not one of the ten.',
    loveyourneighbor: 'That\'s the second greatest commandment (Matthew 22), not one of the ten.',
    golden: 'The Golden Rule is from Jesus, not the ten.',
    goldenrule: 'The Golden Rule is from Jesus, not the ten.'
  },
  mode: 'timed',
  time: 180,
  cols: 'single',
  created: '2026-11-30T17:30:00-06:00',
  groups: [
    { name: 'Exodus 20', items: [
      { a: 'No other gods', rk: '1', hint: 'Exodus 20:3', alias: ['other gods', 'do not other gods', 'dont other gods', 'you shall not other gods', 'thou shalt not other gods', 'shalt not other gods', 'no other gods', 'other gods before me', 'do not other gods before me', 'dont other gods before me', 'you shall not other gods before me', 'thou shalt not other gods before me', 'shalt not other gods before me', 'no other gods before me', 'have other gods', 'do not have other gods', 'dont have other gods', 'you shall not have other gods', 'thou shalt not have other gods', 'shalt not have other gods', 'no have other gods', 'have any other gods', 'do not have any other gods', 'dont have any other gods', 'you shall not have any other gods', 'thou shalt not have any other gods', 'shalt not have any other gods', 'no have any other gods', 'one god', 'only one god', 'no gods before me', 'worship only god', 'worship god only'] },
      { a: 'No idols', rk: '2', hint: 'Exodus 20:4', alias: ['idols', 'do not idols', 'dont idols', 'you shall not idols', 'thou shalt not idols', 'shalt not idols', 'no idols', 'idol', 'do not idol', 'dont idol', 'you shall not idol', 'thou shalt not idol', 'shalt not idol', 'no idol', 'make idols', 'do not make idols', 'dont make idols', 'you shall not make idols', 'thou shalt not make idols', 'shalt not make idols', 'no make idols', 'worship idols', 'do not worship idols', 'dont worship idols', 'you shall not worship idols', 'thou shalt not worship idols', 'shalt not worship idols', 'no worship idols', 'graven images', 'do not graven images', 'dont graven images', 'you shall not graven images', 'thou shalt not graven images', 'shalt not graven images', 'no graven images', 'graven image', 'do not graven image', 'dont graven image', 'you shall not graven image', 'thou shalt not graven image', 'shalt not graven image', 'no graven image', 'make graven images', 'do not make graven images', 'dont make graven images', 'you shall not make graven images', 'thou shalt not make graven images', 'shalt not make graven images', 'no make graven images', 'carved images', 'do not carved images', 'dont carved images', 'you shall not carved images', 'thou shalt not carved images', 'shalt not carved images', 'no carved images', 'carved image', 'do not carved image', 'dont carved image', 'you shall not carved image', 'thou shalt not carved image', 'shalt not carved image', 'no carved image', 'make an idol', 'do not make an idol', 'dont make an idol', 'you shall not make an idol', 'thou shalt not make an idol', 'shalt not make an idol', 'no make an idol', 'idolatry', 'do not idolatry', 'dont idolatry', 'you shall not idolatry', 'thou shalt not idolatry', 'shalt not idolatry', 'no idolatry', 'make no idols'] },
      { a: 'Don\'t misuse God\'s name', rk: '3', hint: 'Exodus 20:7', alias: ['take the lords name in vain', 'do not take the lords name in vain', 'dont take the lords name in vain', 'you shall not take the lords name in vain', 'thou shalt not take the lords name in vain', 'shalt not take the lords name in vain', 'no take the lords name in vain', 'take gods name in vain', 'do not take gods name in vain', 'dont take gods name in vain', 'you shall not take gods name in vain', 'thou shalt not take gods name in vain', 'shalt not take gods name in vain', 'no take gods name in vain', 'take the name of the lord in vain', 'do not take the name of the lord in vain', 'dont take the name of the lord in vain', 'you shall not take the name of the lord in vain', 'thou shalt not take the name of the lord in vain', 'shalt not take the name of the lord in vain', 'no take the name of the lord in vain', 'misuse gods name', 'do not misuse gods name', 'dont misuse gods name', 'you shall not misuse gods name', 'thou shalt not misuse gods name', 'shalt not misuse gods name', 'no misuse gods name', 'misuse the lords name', 'do not misuse the lords name', 'dont misuse the lords name', 'you shall not misuse the lords name', 'thou shalt not misuse the lords name', 'shalt not misuse the lords name', 'no misuse the lords name', 'use gods name in vain', 'do not use gods name in vain', 'dont use gods name in vain', 'you shall not use gods name in vain', 'thou shalt not use gods name in vain', 'shalt not use gods name in vain', 'no use gods name in vain', 'blaspheme', 'do not blaspheme', 'dont blaspheme', 'you shall not blaspheme', 'thou shalt not blaspheme', 'shalt not blaspheme', 'no blaspheme', 'lords name in vain', 'gods name in vain', 'name in vain', 'in vain', 'vain', 'taking the lords name in vain', 'taking gods name in vain', 'gods name', 'lords name', 'blasphemy'] },
      { a: 'Keep the Sabbath holy', rk: '4', hint: 'Exodus 20:8', alias: ['sabbath', 'the sabbath', 'keep the sabbath', 'remember the sabbath', 'remember the sabbath day', 'remember the sabbath day to keep it holy', 'keep the sabbath day holy', 'sabbath day', 'rest on the sabbath', 'keep sabbath holy', 'honor the sabbath', 'observe the sabbath'] },
      { a: 'Honor your father and mother', rk: '5', hint: 'Exodus 20:12', alias: ['honor your parents', 'honor parents', 'honor thy father and mother', 'honor thy father and thy mother', 'honour your father and mother', 'honour your parents', 'respect your parents', 'obey your parents', 'father and mother', 'parents', 'honor your mother and father', 'honor mom and dad', 'honor'] },
      { a: 'Do not murder', rk: '6', hint: 'Exodus 20:13', alias: ['murder', 'do not murder', 'dont murder', 'you shall not murder', 'thou shalt not murder', 'shalt not murder', 'no murder', 'kill', 'do not kill', 'dont kill', 'you shall not kill', 'thou shalt not kill', 'shalt not kill', 'no kill', 'commit murder', 'do not commit murder', 'dont commit murder', 'you shall not commit murder', 'thou shalt not commit murder', 'shalt not commit murder', 'no commit murder', 'killing', 'murdering'] },
      { a: 'Do not commit adultery', rk: '7', hint: 'Exodus 20:14', alias: ['commit adultery', 'do not commit adultery', 'dont commit adultery', 'you shall not commit adultery', 'thou shalt not commit adultery', 'shalt not commit adultery', 'no commit adultery', 'adultery', 'do not adultery', 'dont adultery', 'you shall not adultery', 'thou shalt not adultery', 'shalt not adultery', 'no adultery', 'cheat on your spouse', 'do not cheat on your spouse', 'dont cheat on your spouse', 'you shall not cheat on your spouse', 'thou shalt not cheat on your spouse', 'shalt not cheat on your spouse', 'no cheat on your spouse', 'adultry'] },
      { a: 'Do not steal', rk: '8', hint: 'Exodus 20:15', alias: ['steal', 'do not steal', 'dont steal', 'you shall not steal', 'thou shalt not steal', 'shalt not steal', 'no steal', 'stealing', 'do not stealing', 'dont stealing', 'you shall not stealing', 'thou shalt not stealing', 'shalt not stealing', 'no stealing', 'theft', 'thief'] },
      { a: 'Do not lie', rk: '9', hint: 'Exodus 20:16', alias: ['lie', 'do not lie', 'dont lie', 'you shall not lie', 'thou shalt not lie', 'shalt not lie', 'no lie', 'lying', 'do not lying', 'dont lying', 'you shall not lying', 'thou shalt not lying', 'shalt not lying', 'no lying', 'bear false witness', 'do not bear false witness', 'dont bear false witness', 'you shall not bear false witness', 'thou shalt not bear false witness', 'shalt not bear false witness', 'no bear false witness', 'give false testimony', 'do not give false testimony', 'dont give false testimony', 'you shall not give false testimony', 'thou shalt not give false testimony', 'shalt not give false testimony', 'no give false testimony', 'bear false witness against your neighbor', 'do not bear false witness against your neighbor', 'dont bear false witness against your neighbor', 'you shall not bear false witness against your neighbor', 'thou shalt not bear false witness against your neighbor', 'shalt not bear false witness against your neighbor', 'no bear false witness against your neighbor', 'give false witness', 'do not give false witness', 'dont give false witness', 'you shall not give false witness', 'thou shalt not give false witness', 'shalt not give false witness', 'no give false witness', 'false witness', 'false testimony', 'bearing false witness', 'lies', 'tell lies', 'dont tell lies'] },
      { a: 'Do not covet', rk: '10', hint: 'Exodus 20:17', alias: ['covet', 'do not covet', 'dont covet', 'you shall not covet', 'thou shalt not covet', 'shalt not covet', 'no covet', 'coveting', 'do not coveting', 'dont coveting', 'you shall not coveting', 'thou shalt not coveting', 'shalt not coveting', 'no coveting', 'covet your neighbors stuff', 'do not covet your neighbors stuff', 'dont covet your neighbors stuff', 'you shall not covet your neighbors stuff', 'thou shalt not covet your neighbors stuff', 'shalt not covet your neighbors stuff', 'no covet your neighbors stuff', 'covet thy neighbors house', 'do not covet thy neighbors house', 'dont covet thy neighbors house', 'you shall not covet thy neighbors house', 'thou shalt not covet thy neighbors house', 'shalt not covet thy neighbors house', 'no covet thy neighbors house', 'covet your neighbors house', 'do not covet your neighbors house', 'dont covet your neighbors house', 'you shall not covet your neighbors house', 'thou shalt not covet your neighbors house', 'shalt not covet your neighbors house', 'no covet your neighbors house', 'covet your neighbors wife', 'do not covet your neighbors wife', 'dont covet your neighbors wife', 'you shall not covet your neighbors wife', 'thou shalt not covet your neighbors wife', 'shalt not covet your neighbors wife', 'no covet your neighbors wife', 'covetousness', 'greed', 'jealousy', 'envy'] }
    ]}
  ]
},
{
  // Exodus 7–12, in order. The usual names plus the older ones (lice for gnats, murrain/pestilence for livestock).
  slug: 'ten-plagues',
  title: 'The 10 Plagues of Egypt',
  sub: 'In the order Moses called them',
  blurb: 'The ten plagues on Egypt in Exodus 7–12. The chapter and verse are your clue. One or two words is enough ("frogs", "firstborn").',
  category: 'Bible',
  tags: ['Bible'],
  icon: '🐸',
  match: 'full',
  nope: {
    snake: 'Aaron\'s staff became a snake, but that wasn\'t a plague.',
    snakes: 'Aaron\'s staff became a snake, but that wasn\'t a plague.',
    serpents: 'Aaron\'s staff became a snake, but that wasn\'t a plague.',
    redsea: 'That came after the plagues.',
    passover: 'Close: Passover is how Israel was spared from one of them. Which one?',
    fire: 'Fire came down with one of them. Which one?'
  },
  mode: 'timed',
  time: 150,
  cols: 'single',
  created: '2026-11-30T17:30:00-06:00',
  groups: [
    { name: 'Exodus 7–12', items: [
      { a: 'Water to blood', rk: '1', hint: 'Exodus 7:14', alias: ['blood', 'water into blood', 'water turned to blood', 'nile to blood', 'river to blood', 'nile turned to blood', 'bloody water', 'bloody nile', 'river of blood'] },
      { a: 'Frogs', rk: '2', hint: 'Exodus 8:1', alias: ['frog', 'toads'] },
      { a: 'Gnats', rk: '3', hint: 'Exodus 8:16', alias: ['gnat', 'lice', 'louse', 'mosquitoes', 'mosquitos', 'fleas', 'gnats or lice'] },
      { a: 'Flies', rk: '4', hint: 'Exodus 8:20', alias: ['fly', 'swarms of flies', 'swarm of flies', 'swarms', 'insects'] },
      { a: 'Death of livestock', rk: '5', hint: 'Exodus 9:1', alias: ['livestock', 'dead livestock', 'livestock died', 'livestock disease', 'diseased livestock', 'cattle', 'dead cattle', 'cattle died', 'death of cattle', 'death of the livestock', 'animals died', 'dead animals', 'death of animals', 'pestilence', 'murrain', 'plague on livestock', 'cows'] },
      { a: 'Boils', rk: '6', hint: 'Exodus 9:8', alias: ['boil', 'sores', 'skin sores', 'festering boils', 'boils and sores'] },
      { a: 'Hail', rk: '7', hint: 'Exodus 9:13', alias: ['hailstorm', 'hail storm', 'hail and fire', 'thunder and hail', 'fiery hail'] },
      { a: 'Locusts', rk: '8', hint: 'Exodus 10:1', alias: ['locust', 'grasshoppers', 'grasshopper'] },
      { a: 'Darkness', rk: '9', hint: 'Exodus 10:21', alias: ['dark', 'three days of darkness', '3 days of darkness'] },
      { a: 'Death of the firstborn', rk: '10', hint: 'Exodus 11–12', alias: ['firstborn', 'first born', 'death of firstborn', 'death of the first born', 'firstborn sons', 'death of the firstborn sons', 'killing of the firstborn', 'firstborns', 'angel of death'] }
    ]}
  ]
},
{
  // Jacob's twelve sons by mother, in birth order (Genesis 29–35). Joseph's two sons Ephraim and Manasseh became tribes in his place (Genesis 48).
  slug: 'twelve-tribes',
  title: 'The 12 Tribes of Israel',
  sub: 'Jacob\'s 12 sons, plus Joseph\'s two',
  blurb: 'The twelve sons of Jacob, grouped by their mothers in birth order, plus Joseph\'s two sons, who each got a tribe of their own. The birth order is your clue.',
  category: 'Bible',
  tags: ['Bible'],
  icon: '⛺',
  match: 'full',
  nope: {
    dinah: 'Jacob\'s daughter. No tribe.',
    jacob: 'He\'s the father. Name the sons.',
    israel: 'That\'s Jacob\'s other name. Name the sons.',
    isaac: 'Jacob\'s father. Name Jacob\'s sons.',
    esau: 'Jacob\'s brother. Name Jacob\'s sons.',
    leah: 'A mother. Name the sons.',
    rachel: 'A mother. Name the sons.',
    moses: 'He came from one of the tribes (Levi). Name the sons.',
    david: 'He came from one of the tribes (Judah). Name the sons.'
  },
  mode: 'timed',
  time: 180,
  cols: 'two',
  created: '2026-11-30T17:30:00-06:00',
  groups: [
    { name: 'Sons of Leah', items: [
      { a: 'Reuben', hint: 'Son #1', alias: ['ruben'] },
      { a: 'Simeon', hint: 'Son #2', alias: ['simeion'] },
      { a: 'Levi', hint: 'Son #3', alias: ['levites'] },
      { a: 'Judah', hint: 'Son #4', alias: ['juda'] },
      { a: 'Issachar', hint: 'Son #9', alias: ['isachar', 'issacar', 'isacar', 'issachaar'] },
      { a: 'Zebulun', hint: 'Son #10', alias: ['zebulon', 'zebulan'] }
    ]},
    { name: 'Sons of Bilhah', note: 'Rachel\'s servant', items: [
      { a: 'Dan', hint: 'Son #5' },
      { a: 'Naphtali', hint: 'Son #6', alias: ['naphthali', 'naftali', 'naphtalie', 'nephtali'] }
    ]},
    { name: 'Sons of Zilpah', note: 'Leah\'s servant', items: [
      { a: 'Gad', hint: 'Son #7' },
      { a: 'Asher', hint: 'Son #8', alias: ['aser'] }
    ]},
    { name: 'Sons of Rachel', items: [
      { a: 'Joseph', hint: 'Son #11' },
      { a: 'Benjamin', hint: 'Son #12' }
    ]},
    { name: 'Joseph\'s sons', note: 'Genesis 48', items: [
      { a: 'Ephraim', hint: 'The younger, blessed first', alias: ['ephriam', 'ephram'] },
      { a: 'Manasseh', hint: 'The older', alias: ['manasses', 'menasseh', 'manasseh', 'manaseh', 'manassah'] }
    ]}
  ]
},
{
  // The 39 Old Testament books, split out of Books of the Bible (same groups and spellings).
  slug: 'old-testament-books',
  title: 'Old Testament Books',
  sub: 'Name all 39',
  blurb: 'Every Old Testament book, Genesis to Malachi, grouped by section. For numbered books like 1 and 2 Samuel, the name alone fills both.',
  category: 'Bible',
  tags: ['Bible'],
  icon: '📖',
  match: 'full',
  nope: {
    tobit: 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.',
    judith: 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.',
    maccabees: 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.',
    '1maccabees': 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.',
    '2maccabees': 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.',
    wisdom: 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.',
    wisdomofsolomon: 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.',
    sirach: 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.',
    ecclesiasticus: 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.',
    baruch: 'That\'s in the Apocrypha. This quiz uses the 66-book Protestant Bible.',
    matthew: 'That\'s a New Testament book.',
    mark: 'That\'s a New Testament book.',
    luke: 'That\'s a New Testament book.',
    john: 'That\'s a New Testament book.',
    acts: 'That\'s a New Testament book.',
    romans: 'That\'s a New Testament book.',
    '1corinthians': 'That\'s a New Testament book.',
    '2corinthians': 'That\'s a New Testament book.',
    galatians: 'That\'s a New Testament book.',
    ephesians: 'That\'s a New Testament book.',
    philippians: 'That\'s a New Testament book.',
    colossians: 'That\'s a New Testament book.',
    '1thessalonians': 'That\'s a New Testament book.',
    '2thessalonians': 'That\'s a New Testament book.',
    '1timothy': 'That\'s a New Testament book.',
    '2timothy': 'That\'s a New Testament book.',
    titus: 'That\'s a New Testament book.',
    philemon: 'That\'s a New Testament book.',
    hebrews: 'That\'s a New Testament book.',
    james: 'That\'s a New Testament book.',
    '1peter': 'That\'s a New Testament book.',
    '2peter': 'That\'s a New Testament book.',
    '1john': 'That\'s a New Testament book.',
    '2john': 'That\'s a New Testament book.',
    '3john': 'That\'s a New Testament book.',
    jude: 'That\'s a New Testament book.',
    revelation: 'That\'s a New Testament book.',
    corinthians: 'That\'s a New Testament book.',
    thessalonians: 'That\'s a New Testament book.',
    timothy: 'That\'s a New Testament book.',
    peter: 'That\'s a New Testament book.',
    solomon: 'Not quite. Think Song of…'
  },
  mode: 'timed',
  time: 420,
  cols: 'multi',
  created: '2026-11-30T17:30:00-06:00',
  groups: [
    { name: 'Law', note: '5 books', items: [
      { a: 'Genesis', rk: '1' },
      { a: 'Exodus', rk: '2' },
      { a: 'Leviticus', rk: '3' },
      { a: 'Numbers', rk: '4' },
      { a: 'Deuteronomy', rk: '5', alias: ['deutoronomy', 'deuteronomey'] }
    ]},
    { name: 'History', note: '12 books', items: [
      { a: 'Joshua', rk: '6' },
      { a: 'Judges', rk: '7' },
      { a: 'Ruth', rk: '8' },
      { a: '1 Samuel', rk: '9', alias: ['1st samuel', 'first samuel', 'i samuel', 'samuel'] },
      { a: '2 Samuel', rk: '10', alias: ['2nd samuel', 'second samuel', 'ii samuel', 'samuel'] },
      { a: '1 Kings', rk: '11', alias: ['1st kings', 'first kings', 'i kings', 'kings'] },
      { a: '2 Kings', rk: '12', alias: ['2nd kings', 'second kings', 'ii kings', 'kings'] },
      { a: '1 Chronicles', rk: '13', alias: ['1st chronicles', 'first chronicles', 'i chronicles', 'chronicles'] },
      { a: '2 Chronicles', rk: '14', alias: ['2nd chronicles', 'second chronicles', 'ii chronicles', 'chronicles'] },
      { a: 'Ezra', rk: '15' },
      { a: 'Nehemiah', rk: '16' },
      { a: 'Esther', rk: '17' }
    ]},
    { name: 'Poetry & Wisdom', note: '5 books', items: [
      { a: 'Job', rk: '18' },
      { a: 'Psalms', rk: '19', alias: ['psalm', 'psalter'] },
      { a: 'Proverbs', rk: '20' },
      { a: 'Ecclesiastes', rk: '21', alias: ['ecclesiates', 'eclesiastes'] },
      { a: 'Song of Solomon', rk: '22', alias: ['song of songs', 'songs of solomon', 'canticles', 'songs'] }
    ]},
    { name: 'Major Prophets', note: '5 books', items: [
      { a: 'Isaiah', rk: '23' },
      { a: 'Jeremiah', rk: '24' },
      { a: 'Lamentations', rk: '25', alias: ['lamentation'] },
      { a: 'Ezekiel', rk: '26', alias: ['ezekial'] },
      { a: 'Daniel', rk: '27' }
    ]},
    { name: 'Minor Prophets', note: '12 books', items: [
      { a: 'Hosea', rk: '28' },
      { a: 'Joel', rk: '29' },
      { a: 'Amos', rk: '30' },
      { a: 'Obadiah', rk: '31' },
      { a: 'Jonah', rk: '32' },
      { a: 'Micah', rk: '33' },
      { a: 'Nahum', rk: '34', alias: ['nahim'] },
      { a: 'Habakkuk', rk: '35', alias: ['habbakuk', 'habakuk', 'habbakkuk'] },
      { a: 'Zephaniah', rk: '36', alias: ['zepheniah'] },
      { a: 'Haggai', rk: '37' },
      { a: 'Zechariah', rk: '38', alias: ['zachariah', 'zecharia'] },
      { a: 'Malachi', rk: '39' }
    ]}
  ]
},
{
  // The 27 New Testament books, split out of Books of the Bible (same groups and spellings).
  slug: 'new-testament-books',
  title: 'New Testament Books',
  sub: 'Name all 27',
  blurb: 'Every New Testament book, Matthew to Revelation, grouped by section. For numbered books like 1 and 2 Peter, the name alone fills both (but the three letters of John need their number).',
  category: 'Bible',
  tags: ['Bible'],
  icon: '✝️',
  match: 'full',
  nope: {
    genesis: 'That\'s an Old Testament book.',
    exodus: 'That\'s an Old Testament book.',
    leviticus: 'That\'s an Old Testament book.',
    numbers: 'That\'s an Old Testament book.',
    deuteronomy: 'That\'s an Old Testament book.',
    joshua: 'That\'s an Old Testament book.',
    judges: 'That\'s an Old Testament book.',
    ruth: 'That\'s an Old Testament book.',
    '1samuel': 'That\'s an Old Testament book.',
    '2samuel': 'That\'s an Old Testament book.',
    '1kings': 'That\'s an Old Testament book.',
    '2kings': 'That\'s an Old Testament book.',
    '1chronicles': 'That\'s an Old Testament book.',
    '2chronicles': 'That\'s an Old Testament book.',
    ezra: 'That\'s an Old Testament book.',
    nehemiah: 'That\'s an Old Testament book.',
    esther: 'That\'s an Old Testament book.',
    job: 'That\'s an Old Testament book.',
    psalms: 'That\'s an Old Testament book.',
    proverbs: 'That\'s an Old Testament book.',
    ecclesiastes: 'That\'s an Old Testament book.',
    songofsolomon: 'That\'s an Old Testament book.',
    isaiah: 'That\'s an Old Testament book.',
    jeremiah: 'That\'s an Old Testament book.',
    lamentations: 'That\'s an Old Testament book.',
    ezekiel: 'That\'s an Old Testament book.',
    daniel: 'That\'s an Old Testament book.',
    hosea: 'That\'s an Old Testament book.',
    joel: 'That\'s an Old Testament book.',
    amos: 'That\'s an Old Testament book.',
    obadiah: 'That\'s an Old Testament book.',
    jonah: 'That\'s an Old Testament book.',
    micah: 'That\'s an Old Testament book.',
    nahum: 'That\'s an Old Testament book.',
    habakkuk: 'That\'s an Old Testament book.',
    zephaniah: 'That\'s an Old Testament book.',
    haggai: 'That\'s an Old Testament book.',
    zechariah: 'That\'s an Old Testament book.',
    malachi: 'That\'s an Old Testament book.',
    samuel: 'That\'s an Old Testament book.',
    kings: 'That\'s an Old Testament book.',
    chronicles: 'That\'s an Old Testament book.',
    gospel: 'Name the four Gospels one at a time.',
    paul: 'He wrote a lot of them. Name the letters.'
  },
  mode: 'timed',
  time: 300,
  cols: 'multi',
  created: '2026-11-30T17:30:00-06:00',
  groups: [
    { name: 'Gospels & Acts', note: '5 books', items: [
      { a: 'Matthew', rk: '1' },
      { a: 'Mark', rk: '2' },
      { a: 'Luke', rk: '3' },
      { a: 'John', rk: '4' },
      { a: 'Acts', rk: '5', alias: ['acts of the apostles'] }
    ]},
    { name: 'Paul\'s Letters', note: '13 books', items: [
      { a: 'Romans', rk: '6' },
      { a: '1 Corinthians', rk: '7', alias: ['1st corinthians', 'first corinthians', 'i corinthians', 'corinthians'] },
      { a: '2 Corinthians', rk: '8', alias: ['2nd corinthians', 'second corinthians', 'ii corinthians', 'corinthians'] },
      { a: 'Galatians', rk: '9' },
      { a: 'Ephesians', rk: '10' },
      { a: 'Philippians', rk: '11', alias: ['phillipians', 'philipians', 'phillippians'] },
      { a: 'Colossians', rk: '12', alias: ['collosians', 'colosians'] },
      { a: '1 Thessalonians', rk: '13', alias: ['1st thessalonians', 'first thessalonians', 'i thessalonians', 'thessalonians'] },
      { a: '2 Thessalonians', rk: '14', alias: ['2nd thessalonians', 'second thessalonians', 'ii thessalonians', 'thessalonians'] },
      { a: '1 Timothy', rk: '15', alias: ['1st timothy', 'first timothy', 'i timothy', 'timothy'] },
      { a: '2 Timothy', rk: '16', alias: ['2nd timothy', 'second timothy', 'ii timothy', 'timothy'] },
      { a: 'Titus', rk: '17' },
      { a: 'Philemon', rk: '18' }
    ]},
    { name: 'General Letters & Prophecy', note: '9 books', items: [
      { a: 'Hebrews', rk: '19' },
      { a: 'James', rk: '20' },
      { a: '1 Peter', rk: '21', alias: ['1st peter', 'first peter', 'i peter', 'peter'] },
      { a: '2 Peter', rk: '22', alias: ['2nd peter', 'second peter', 'ii peter', 'peter'] },
      { a: '1 John', rk: '23', alias: ['1st john', 'first john', 'i john'] },
      { a: '2 John', rk: '24', alias: ['2nd john', 'second john', 'ii john'] },
      { a: '3 John', rk: '25', alias: ['3rd john', 'third john', 'iii john'] },
      { a: 'Jude', rk: '26' },
      { a: 'Revelation', rk: '27', alias: ['revelations', 'apocalypse', 'revelation of john'] }
    ]}
  ]
},
{
  // The bones most people learned once: 24 by their proper names, common names accepted. Meant to be a C+ for the average adult.
  slug: 'bones-of-the-body',
  title: 'Bones of the Body',
  sub: 'The main ones, head to toe',
  blurb: 'Twenty-four bones (or sets of bones) you learned in school, from skull to heel. The clue tells you where it is or what it does. Proper names and everyday names both count: "femur" or "thighbone".',
  category: 'Science',
  tags: ['Anatomy'],
  icon: '🦴',
  match: 'full',
  nope: {
    malleus: 'An ear bone, but not the smallest one.',
    hammer: 'An ear bone, but not the smallest one.',
    incus: 'An ear bone, but not the smallest one.',
    anvil: 'An ear bone, but not the smallest one.',
    hyoid: 'Real, but not on this list.',
    maxilla: 'Real, but not on this list.',
    ilium: 'Part of a bigger answer. Think about the whole thing.',
    ischium: 'Part of a bigger answer. Think about the whole thing.',
    bone: 'Which one?'
  },
  mode: 'timed',
  time: 360,
  cols: 'two',
  created: '2026-11-30T17:30:00-06:00',
  groups: [
    { name: 'Head and torso', items: [
      { a: 'Skull', hint: 'Protects the brain', alias: ['cranium', 'cranial bones'] },
      { a: 'Mandible', hint: 'The only skull bone that moves', alias: ['jaw', 'jawbone', 'jaw bone', 'lower jaw'] },
      { a: 'Clavicle', hint: 'Runs from the shoulder to the breastbone', alias: ['collarbone', 'collar bone', 'clavical'] },
      { a: 'Scapula', hint: 'Flat triangle on your upper back', alias: ['shoulder blade', 'shoulderblade', 'scapulae'] },
      { a: 'Sternum', hint: 'Where your ribs meet in front', alias: ['breastbone', 'breast bone'] },
      { a: 'Ribs', hint: 'Twelve pairs that cage your lungs', alias: ['rib', 'rib cage', 'ribcage'] },
      { a: 'Vertebrae', hint: 'Thirty-three of them stacked down your back', alias: ['vertebra', 'spine', 'backbone', 'back bone', 'spinal column', 'vertebrate', 'vertabrae'] },
      { a: 'Sacrum', hint: 'Triangle at the base of the spine, between the hips' },
      { a: 'Coccyx', hint: 'All that\'s left of a tail', alias: ['tailbone', 'tail bone'] },
      { a: 'Pelvis', hint: 'The basin you sit on', alias: ['hip', 'hips', 'hip bone', 'hipbone', 'hip bones', 'pelvic bone', 'pelvic girdle'] },
      { a: 'Stapes', hint: 'Smallest bone in the body, in your ear', alias: ['stirrup'] }
    ]},
    { name: 'Arms and hands', items: [
      { a: 'Humerus', hint: 'Upper arm; hit the nerve and it\'s the "funny bone"', alias: ['humorus', 'humerous', 'funny bone'] },
      { a: 'Radius', hint: 'Forearm bone on the thumb side' },
      { a: 'Ulna', hint: 'Forearm bone on the pinky side' },
      { a: 'Carpals', hint: 'Eight small bones of the wrist', alias: ['carpal', 'carpel', 'carpels'] },
      { a: 'Metacarpals', hint: 'Five long bones of the palm', alias: ['metacarpal'] },
      { a: 'Phalanges', hint: 'Fingers and toes', alias: ['phalanx', 'phalange', 'phalanges', 'phalenges'] }
    ]},
    { name: 'Legs and feet', items: [
      { a: 'Femur', hint: 'Longest, strongest bone in the body', alias: ['thighbone', 'thigh bone'] },
      { a: 'Patella', hint: 'Floats in front of the knee', alias: ['kneecap', 'knee cap'] },
      { a: 'Tibia', hint: 'The one you bang on the coffee table', alias: ['shinbone', 'shin bone', 'shin'] },
      { a: 'Fibula', hint: 'Thin bone beside it in the lower leg' },
      { a: 'Tarsals', hint: 'Seven bones of the ankle', alias: ['tarsal'] },
      { a: 'Metatarsals', hint: 'Five long bones of the foot', alias: ['metatarsal'] },
      { a: 'Calcaneus', hint: 'The biggest bone in the foot', alias: ['heel', 'heel bone', 'heelbone', 'calcaneous'] }
    ]}
  ]
},
{
  // Main cast from Wikipedia plus the Pawnee regulars everyone remembers. match full; first and last names are aliases, like The Office (that's how people know them).
  slug: 'parks-and-rec-cast',
  title: 'Parks and Rec Characters',
  sub: 'The Parks Department and the rest of Pawnee',
  blurb: 'The twelve regulars of Parks and Recreation, plus eleven Pawnee favorites. First names count, since that\'s how everyone knows them. Their role is your clue.',
  category: 'TV',
  tags: ['Sitcoms'],
  icon: '🌳',
  match: 'full',
  nope: {
    tammy: 'Which Tammy? (One of them is on the board.)',
    mouserat: 'That\'s the band. Who\'s the frontman?',
    dukesilver: 'That\'s an alter ego. Whose?',
    burtmacklin: 'That\'s an alter ego. Whose?',
    johnnykarate: 'That\'s an alter ego. Whose?'
  },
  mode: 'timed',
  time: 300,
  cols: 'two',
  created: '2026-11-30T17:30:00-06:00',
  groups: [
    { name: 'The regulars', items: [
      { a: 'Leslie Knope', hint: 'Deputy parks director with big dreams', alias: ['leslie', 'knope'] },
      { a: 'Ron Swanson', hint: 'Parks director who hates government', alias: ['ron', 'swanson'] },
      { a: 'Tom Haverford', hint: 'Treat yo\' self entrepreneur', alias: ['tom', 'haverford'] },
      { a: 'April Ludgate', hint: 'Deadpan intern turned assistant', alias: ['april', 'ludgate', 'april ludgate dwyer'] },
      { a: 'Andy Dwyer', hint: 'Shoeshine guy and Mouse Rat frontman', alias: ['andy', 'dwyer', 'burt macklin', 'johnny karate'] },
      { a: 'Ann Perkins', hint: 'Nurse and Leslie\'s best friend', alias: ['ann', 'perkins'] },
      { a: 'Ben Wyatt', hint: 'State auditor who loves calzones', alias: ['ben', 'wyatt'] },
      { a: 'Chris Traeger', hint: 'Literally the most positive city manager', alias: ['chris', 'traeger', 'trager'] },
      { a: 'Jerry Gergich', hint: 'The office punching bag', alias: ['jerry', 'gergich', 'garry', 'gary', 'larry', 'terry', 'garry gergich', 'larry gergich', 'terry gergich'] },
      { a: 'Donna Meagle', hint: 'Office manager with a Mercedes', alias: ['donna', 'meagle'] },
      { a: 'Mark Brendanawicz', hint: 'City planner, seasons 1 and 2', alias: ['mark', 'brendanawicz', 'brendanowicz'] },
      { a: 'Craig Middlebrooks', hint: 'Loudly passionate about everything', alias: ['craig', 'middlebrooks'] }
    ]},
    { name: 'Around Pawnee', items: [
      { a: 'Jean-Ralphio Saperstein', hint: 'Tom\'s business partner who sings everything', alias: ['jean ralphio', 'jeanralphio', 'jean-ralphio', 'ralphio', 'saperstein'] },
      { a: 'Mona-Lisa Saperstein', hint: 'His twin sister, the worst', alias: ['mona lisa', 'mona-lisa', 'monalisa'] },
      { a: 'Tammy Two', hint: 'Ron\'s second ex-wife, a librarian', alias: ['tammy 2', 'tammy swanson', 'tammy ii'] },
      { a: 'Li\'l Sebastian', hint: 'Pawnee\'s beloved miniature horse', alias: ['lil sebastian', 'little sebastian', 'sebastian'] },
      { a: 'Perd Hapley', hint: 'TV newsman who states the obvious', alias: ['perd', 'hapley'] },
      { a: 'Joan Callamezzo', hint: 'Host of Pawnee Today', alias: ['joan', 'callamezzo'] },
      { a: 'Jeremy Jamm', hint: 'City councilman and Leslie\'s nemesis', alias: ['jamm', 'councilman jamm'] },
      { a: 'Bobby Newport', hint: 'Candy heir who ran against Leslie', alias: ['bobby', 'newport'] },
      { a: 'Ethel Beavers', hint: 'Elderly court stenographer', alias: ['ethel', 'beavers'] },
      { a: 'Orin', hint: 'April\'s silent, creepy friend' },
      { a: 'Dave Sanderson', hint: 'Cop who dated Leslie in season 2', alias: ['dave', 'sanderson', 'officer dave'] }
    ]}
  ]
},
{
  // Wikipedia "List of best-selling music artists", read 2026-11-30: top 20 in the page's order, claimed sales (first figure shown).
  slug: 'best-selling-artists',
  title: 'Best-Selling Artists Ever',
  sub: 'The top 20 by records sold',
  blurb: 'The 20 best-selling music artists of all time, by claimed sales (Wikipedia\'s list). Sales and home country are your clue. Last names and band names count.',
  category: 'Music',
  tags: ['All-Time'],
  icon: '💿',
  nope: {
    drake: 'Just outside the top 20.',
    coldplay: 'Just outside the top 20.',
    u2: 'Just outside the top 20.',
    garthbrooks: 'Just outside the top 20.',
    garth: 'Just outside the top 20.',
    abba: 'Further down the list.',
    bonjovi: 'Further down the list.',
    justinbieber: 'Further down the list.',
    billyjoel: 'Further down the list.'
  },
  mode: 'timed',
  time: 300,
  cols: 'two',
  created: '2026-11-30T17:30:00-06:00',
  groups: [
    { name: 'All-time top 20', items: [
      { a: 'The Beatles', rk: '1', hint: '600 million · UK' },
      { a: 'Michael Jackson', rk: '2', hint: '500 million · US', alias: ['mj', 'king of pop'] },
      { a: 'Elvis Presley', rk: '3', hint: '500 million · US', alias: ['the king'] },
      { a: 'Madonna', rk: '4', hint: '400 million · US' },
      { a: 'Elton John', rk: '5', hint: '300 million · UK' },
      { a: 'Queen', rk: '6', hint: '300 million · UK' },
      { a: 'Led Zeppelin', rk: '7', hint: '300 million · UK', alias: ['zeppelin'] },
      { a: 'Rihanna', rk: '8', hint: '250 million · Barbados', alias: ['riri'] },
      { a: 'Pink Floyd', rk: '9', hint: '250 million · UK', alias: ['floyd'] },
      { a: 'Cliff Richard', rk: '10', hint: '250 million · UK' },
      { a: 'Eminem', rk: '11', hint: '220 million · US', alias: ['slim shady', 'marshall mathers'] },
      { a: 'Mariah Carey', rk: '12', hint: '220 million · US', alias: ['mariah'] },
      { a: 'Whitney Houston', rk: '13', hint: '220 million · US', alias: ['whitney'] },
      { a: 'Taylor Swift', rk: '14', hint: '200 million · US', alias: ['taylor', 'tswift', 't swift'] },
      { a: 'Beyoncé', rk: '15', hint: '200 million · US', alias: ['beyonce', 'queen bey'] },
      { a: 'Ed Sheeran', rk: '16', hint: '200 million · UK' },
      { a: 'AC/DC', rk: '17', hint: '200 million · Australia', alias: ['ac dc'] },
      { a: 'Eagles', rk: '18', hint: '200 million · US', alias: ['the eagles'] },
      { a: 'Celine Dion', rk: '19', hint: '200 million · Canada', alias: ['céline dion', 'celine'] },
      { a: 'The Rolling Stones', rk: '20', hint: '200 million · UK', alias: ['stones', 'rolling stones'] }
    ]}
  ]
},
{
  // Members: the Fab Four plus the two who left before fame. No. 1s: the 20 Beatles singles that hit No. 1 on the US Billboard Hot 100 (Come Together / Something was one double A-side).
  slug: 'the-beatles',
  title: 'The Beatles',
  sub: 'The band and all 20 US No. 1 hits',
  blurb: 'Name the six Beatles (the Fab Four and the two who left early), then all 20 of their No. 1 hits on the Billboard Hot 100. The year is your clue.',
  category: 'Music',
  tags: ['All-Time'],
  icon: '🎸',
  match: 'full',
  nope: {
    yoko: 'Not a Beatle.',
    yokoono: 'Not a Beatle.',
    brianepstein: 'Their manager, not a Beatle.',
    epstein: 'Their manager, not a Beatle.',
    georgemartin: 'Their producer, not a Beatle.',
    imagine: 'That\'s a John Lennon solo song.',
    twistandshout: 'It peaked at No. 2.',
    yellowsubmarine: 'It peaked at No. 2.',
    herecomesthesun: 'Never released as a single.',
    blackbird: 'Never released as a single.',
    heretherandeverywhere: 'Never released as a single.',
    inmylife: 'Never released as a single.',
    eleanorrigby: 'It peaked at No. 11.',
    revolution: 'It peaked at No. 12.'
  },
  mode: 'timed',
  time: 360,
  cols: 'two',
  created: '2026-11-30T17:30:00-06:00',
  groups: [
    { name: 'The Fab Four', items: [
      { a: 'John Lennon', hint: 'Rhythm guitar', alias: ['john', 'lennon'] },
      { a: 'Paul McCartney', hint: 'Bass', alias: ['paul', 'mccartney', 'macca'] },
      { a: 'George Harrison', hint: 'Lead guitar', alias: ['george', 'harrison'] },
      { a: 'Ringo Starr', hint: 'Drums', alias: ['ringo', 'starr', 'richard starkey'] }
    ]},
    { name: 'Left before the fame', items: [
      { a: 'Stuart Sutcliffe', hint: 'Bass, 1960–61', alias: ['stu', 'stuart', 'sutcliffe', 'stu sutcliffe'] },
      { a: 'Pete Best', hint: 'Drums, 1960–62', alias: ['pete', 'best'] }
    ]},
    { name: 'No. 1 hits', note: 'Billboard Hot 100', items: [
      { a: 'I Want to Hold Your Hand', hint: '1964', alias: ['hold your hand'] },
      { a: 'She Loves You', hint: '1964' },
      { a: 'Can\'t Buy Me Love', hint: '1964' },
      { a: 'Love Me Do', hint: '1964' },
      { a: 'A Hard Day\'s Night', hint: '1964', alias: ['hard days night'] },
      { a: 'I Feel Fine', hint: '1964' },
      { a: 'Eight Days a Week', hint: '1965', alias: ['8 days a week'] },
      { a: 'Ticket to Ride', hint: '1965' },
      { a: 'Help!', hint: '1965' },
      { a: 'Yesterday', hint: '1965' },
      { a: 'We Can Work It Out', hint: '1966' },
      { a: 'Paperback Writer', hint: '1966' },
      { a: 'Penny Lane', hint: '1967' },
      { a: 'All You Need Is Love', hint: '1967' },
      { a: 'Hello, Goodbye', hint: '1967', alias: ['hello goodbye'] },
      { a: 'Hey Jude', hint: '1968' },
      { a: 'Get Back', hint: '1969' },
      { a: 'Come Together / Something', hint: '1969 (one double-sided hit)', alias: ['come together', 'something'] },
      { a: 'Let It Be', hint: '1970' },
      { a: 'The Long and Winding Road', hint: '1970', alias: ['long and winding road'] }
    ]}
  ]
},
{
  // Every Super Bowl halftime headliner since U2 in 2002 (Super Bowl XXXVI) through Bad Bunny at LX (Feb 2026). Shakira and J.Lo co-headlined LIV. 2004 is Janet Jackson; 2022 is Dr. Dre's show.
  slug: 'super-bowl-halftime',
  title: 'Super Bowl Halftime Headliners',
  sub: 'Every headliner since 2002',
  blurb: 'Every Super Bowl halftime headliner from U2 in 2002 to Bad Bunny in 2026. The year and the game are your clue. Guests don\'t count, just the headliners.',
  category: 'Music',
  tags: ['NFL'],
  icon: '🎤',
  nope: {
    michaeljackson: 'Legendary, but that was 1993. This list starts in 2002.',
    nodoubt: 'They played 2003, but Shania Twain is the headliner here.',
    sting: 'He played 2003, but Shania Twain is the headliner here.',
    snoop: 'On stage in 2022, but it was Dr. Dre\'s show.',
    snoopdogg: 'On stage in 2022, but it was Dr. Dre\'s show.',
    eminem: 'On stage in 2022, but it was Dr. Dre\'s show.',
    '50cent': 'On stage in 2022, but it was Dr. Dre\'s show.',
    maryjblige: 'On stage in 2022, but it was Dr. Dre\'s show.',
    nsync: 'That was 2001, before this list starts.',
    britneyspears: 'That was 2001, before this list starts.',
    aerosmith: 'That was 2001, before this list starts.',
    travisscott: 'A guest in 2019, not the headliner.',
    bigboi: 'A guest in 2019, not the headliner.',
    lennykravitz: 'A guest in 2015, not the headliner.',
    missyelliott: 'A guest in 2015, not the headliner.',
    sza: 'A guest in 2025, not the headliner.',
    samuelljackson: 'A guest in 2025, not the headliner.'
  },
  mode: 'timed',
  time: 300,
  cols: 'two',
  created: '2026-11-30T17:30:00-06:00',
  groups: [
    { name: 'Headliners, 2002 to 2026', items: [
      { a: 'U2', rk: '2002', hint: 'Super Bowl XXXVI', alias: ['u 2', 'bono'] },
      { a: 'Shania Twain', rk: '2003', hint: 'Super Bowl XXXVII' },
      { a: 'Janet Jackson', rk: '2004', hint: 'Super Bowl XXXVIII', alias: ['janet'] },
      { a: 'Paul McCartney', rk: '2005', hint: 'Super Bowl XXXIX' },
      { a: 'The Rolling Stones', rk: '2006', hint: 'Super Bowl XL', alias: ['rolling stones', 'stones'] },
      { a: 'Prince', rk: '2007', hint: 'Super Bowl XLI' },
      { a: 'Tom Petty', rk: '2008', hint: 'Super Bowl XLII', alias: ['tom petty and the heartbreakers', 'heartbreakers'] },
      { a: 'Bruce Springsteen', rk: '2009', hint: 'Super Bowl XLIII', alias: ['the boss', 'bruce springsteen and the e street band', 'e street band'] },
      { a: 'The Who', rk: '2010', hint: 'Super Bowl XLIV', alias: ['the who'] },
      { a: 'The Black Eyed Peas', rk: '2011', hint: 'Super Bowl XLV', alias: ['black eyed peas', 'blackeyed peas', 'bep'] },
      { a: 'Madonna', rk: '2012', hint: 'Super Bowl XLVI' },
      { a: 'Beyoncé', rk: '2013', hint: 'Super Bowl XLVII', alias: ['beyonce'] },
      { a: 'Bruno Mars', rk: '2014', hint: 'Super Bowl XLVIII', alias: ['bruno'] },
      { a: 'Katy Perry', rk: '2015', hint: 'Super Bowl XLIX', alias: ['katy', 'katie perry'] },
      { a: 'Coldplay', rk: '2016', hint: 'Super Bowl 50' },
      { a: 'Lady Gaga', rk: '2017', hint: 'Super Bowl LI' },
      { a: 'Justin Timberlake', rk: '2018', hint: 'Super Bowl LII', alias: ['jt'] },
      { a: 'Maroon 5', rk: '2019', hint: 'Super Bowl LIII', alias: ['maroon five', 'adam levine'] },
      { a: 'Shakira', rk: '2020', hint: 'Super Bowl LIV (co-headliner)' },
      { a: 'Jennifer Lopez', rk: '2020', hint: 'Super Bowl LIV (co-headliner)', alias: ['jlo', 'j lo', 'j.lo'] },
      { a: 'The Weeknd', rk: '2021', hint: 'Super Bowl LV', alias: ['weeknd', 'the weekend', 'weekend'] },
      { a: 'Dr. Dre', rk: '2022', hint: 'Super Bowl LVI (with friends)', alias: ['dre', 'dr dre', 'doctor dre'] },
      { a: 'Rihanna', rk: '2023', hint: 'Super Bowl LVII', alias: ['riri'] },
      { a: 'Usher', rk: '2024', hint: 'Super Bowl LVIII' },
      { a: 'Kendrick Lamar', rk: '2025', hint: 'Super Bowl LIX', alias: ['kendrick'] },
      { a: 'Bad Bunny', rk: '2026', hint: 'Super Bowl LX', alias: ['benito'] }
    ]}
  ]
},
{
  // Baseball-Reference HOU career leaders (batting and pitching), site updated 2026-11-29, so through the 2026 season. Colt .45s years included.
  slug: 'astros-career-leaders',
  title: 'Astros All-Time Leaders',
  sub: 'Top 5 in hits, homers, RBI, steals, wins, Ks and saves',
  blurb: 'The Houston Astros franchise leaders (regular season, Colt .45s years included), through the 2026 season. The numbers are your clue. Last names count.',
  category: 'Sports',
  tags: ['MLB', 'Baseball', 'Career Leaders'],
  nope: {
    bregman: 'A big part of the title teams, but not in these top 5s.',
    springer: 'A big part of the title teams, but not in these top 5s.',
    correa: 'A big part of the title teams, but not in these top 5s.',
    verlander: 'A Hall of Famer, but not in these Astros top 5s.',
    tucker: 'Not in these top 5s.',
    clemens: 'Not in these Astros top 5s.',
    pettitte: 'Not in these Astros top 5s.',
    keuchel: 'Not in these top 5s.',
    valdez: 'Not in these top 5s yet.',
    alvarez: 'Not in these top 5s yet.',
    yordan: 'Not in these top 5s yet.'
  },
  mode: 'timed',
  time: 420,
  cols: 'multi',
  created: '2026-11-30T17:30:00-06:00',
  groups: [
    { name: 'Hits', items: [
      { a: 'Craig Biggio', hint: '3,060', alias: ['bidge'] },
      { a: 'José Altuve', hint: '2,519', alias: ['jose altuve', 'tuve', 'gigante'] },
      { a: 'Jeff Bagwell', hint: '2,314', alias: ['bags', 'baggy'] },
      { a: 'José Cruz', hint: '1,937', alias: ['jose cruz', 'cheo', 'jose cruz sr'] },
      { a: 'César Cedeño', hint: '1,659', alias: ['cesar cedeno', 'cedeno'] }
    ]},
    { name: 'Home runs', items: [
      { a: 'Jeff Bagwell', hint: '449', alias: ['bags', 'baggy'] },
      { a: 'Lance Berkman', hint: '326', alias: ['big puma', 'puma', 'fat elvis'] },
      { a: 'Craig Biggio', hint: '291', alias: ['bidge'] },
      { a: 'José Altuve', hint: '271', alias: ['jose altuve', 'tuve', 'gigante'] },
      { a: 'Jimmy Wynn', hint: '223', alias: ['jim wynn', 'toy cannon'] }
    ]},
    { name: 'RBI', items: [
      { a: 'Jeff Bagwell', hint: '1,529', alias: ['bags', 'baggy'] },
      { a: 'Craig Biggio', hint: '1,175', alias: ['bidge'] },
      { a: 'Lance Berkman', hint: '1,090', alias: ['big puma', 'puma', 'fat elvis'] },
      { a: 'José Cruz', hint: '942', alias: ['jose cruz', 'cheo', 'jose cruz sr'] },
      { a: 'José Altuve', hint: '939', alias: ['jose altuve', 'tuve', 'gigante'] }
    ]},
    { name: 'Stolen bases', items: [
      { a: 'César Cedeño', hint: '487', alias: ['cesar cedeno', 'cedeno'] },
      { a: 'Craig Biggio', hint: '414', alias: ['bidge'] },
      { a: 'José Altuve', hint: '330', alias: ['jose altuve', 'tuve', 'gigante'] },
      { a: 'José Cruz', hint: '288', alias: ['jose cruz', 'cheo', 'jose cruz sr'] },
      { a: 'Joe Morgan', hint: '219' }
    ]},
    { name: 'Pitching wins', items: [
      { a: 'Joe Niekro', hint: '144' },
      { a: 'Roy Oswalt', hint: '143' },
      { a: 'Larry Dierker', hint: '137' },
      { a: 'Mike Scott', hint: '110' },
      { a: 'J.R. Richard', hint: '107', alias: ['jr richard', 'j r richard', 'james rodney richard'] }
    ]},
    { name: 'Strikeouts', items: [
      { a: 'Nolan Ryan', hint: '1,866', alias: ['ryan express'] },
      { a: 'Roy Oswalt', hint: '1,593' },
      { a: 'J.R. Richard', hint: '1,493', alias: ['jr richard', 'j r richard', 'james rodney richard'] },
      { a: 'Larry Dierker', hint: '1,487' },
      { a: 'Mike Scott', hint: '1,318' }
    ]},
    { name: 'Saves', items: [
      { a: 'Billy Wagner', hint: '225', alias: ['billy the kid'] },
      { a: 'Dave Smith', hint: '199' },
      { a: 'Brad Lidge', hint: '123', alias: ['lights out'] },
      { a: 'Ryan Pressly', hint: '111' },
      { a: 'Josh Hader', hint: '88' }
    ]}
  ]
},
{
  slug: 'most-worn-jersey-numbers',
  created: '2026-12-05T10:00:00-06:00',
  title: 'Most-Worn Jersey Numbers',
  sub: 'The top 3 numbers at every position',
  blurb: 'The three numbers worn most at each position, NFL and college blended. Each position gets its own box and 2 misses, so guess carefully.',
  // Steven's idea, 2026-12-05: "most numbers worn for each position (average
  // between college and NFL)". ESPN roster APIs pulled 2026-12-05: all 32 NFL
  // teams (2,435 players) and every FBS team (29,284). Each number's share of
  // its position is taken on each side and the two shares are averaged, so
  // college's bigger rosters don't drown out the NFL. Positions: RB includes
  // FB; OL = OT/G/C/OL; DL = DE/DT/DL/NT/EDGE; DB = CB/S/DB (college rosters
  // mostly just say DB). The hint is the blended share. `near` is the 4th
  // number, answered kindly without costing a miss (several 3rd/4th gaps are
  // under 0.1 points). type:'numbers' = per-position boxes, 2 misses each.
  type: 'numbers',
  misses: 2,
  category: 'Sports',
  tags: ['NFL', 'NCAA', 'Football'],
  icon: '👕',
  mode: 'timed',
  time: 300,
  cols: 'two',
  groups: [
    { name: 'Quarterbacks', short: 'QB', note: 'share', near: { '12': '4th' }, items: [
      { a: '10', hint: '9.5%' },
      { a: '16', hint: '9.5%' },
      { a: '15', hint: '8.1%' }
    ]},
    { name: 'Running Backs', short: 'RB', note: 'share', near: { '23': '4th' }, items: [
      { a: '26', hint: '6.6%' },
      { a: '30', hint: '5.3%' },
      { a: '20', hint: '5.2%' }
    ]},
    { name: 'Wide Receivers', short: 'WR', note: 'share', near: { '82': '4th' }, items: [
      { a: '13', hint: '4.5%' },
      { a: '17', hint: '4.3%' },
      { a: '81', hint: '4.3%' }
    ]},
    { name: 'Tight Ends', short: 'TE', note: 'share', near: { '84': '4th' }, items: [
      { a: '87', hint: '9.5%' },
      { a: '85', hint: '8.9%' },
      { a: '88', hint: '8.7%' }
    ]},
    { name: 'Offensive Line', short: 'OL', note: 'share', near: { '76': '4th' }, items: [
      { a: '71', hint: '5.2%' },
      { a: '77', hint: '5.2%' },
      { a: '74', hint: '4.9%' }
    ]},
    { name: 'Defensive Line', short: 'DL', note: 'share', near: { '99': '4th' }, items: [
      { a: '94', hint: '6.5%' },
      { a: '97', hint: '6.3%' },
      { a: '95', hint: '6.1%' }
    ]},
    { name: 'Linebackers', short: 'LB', note: 'share', near: { '53': '4th' }, items: [
      { a: '44', hint: '3.6%' },
      { a: '45', hint: '3.5%' },
      { a: '50', hint: '3.4%' }
    ]},
    { name: 'Defensive Backs', short: 'DB', note: 'share', near: { '22': '4th' }, items: [
      { a: '29', hint: '4.6%' },
      { a: '21', hint: '4.1%' },
      { a: '27', hint: '3.8%' }
    ]},
    { name: 'Kickers', short: 'K', note: 'share', near: { '16': '4th' }, items: [
      { a: '39', hint: '6.4%' },
      { a: '19', hint: '6.2%' },
      { a: '38', hint: '6.0%' }
    ]},
    { name: 'Punters', short: 'P', note: 'share', near: { '39': '4th' }, items: [
      { a: '19', hint: '7.7%' },
      { a: '16', hint: '4.8%' },
      { a: '14', hint: '4.3%' }
    ]}
  ]
},
{
  // Steven's idea: school is the clue, nickname is the answer. Forty big programs, each with a nickname no other school on the board shares (one Tigers, one Bulldogs, one Wildcats).
  slug: 'college-team-names',
  title: 'College Team Names',
  sub: 'Notre Dame? Fighting Irish.',
  blurb: 'Forty big college programs. The school is your clue: name the team. Singular is fine ("Longhorn"), and so are the short names fans use ("Vols", "Noles", "Canes").',
  category: 'Sports',
  tags: ['NCAA', 'Football'],
  icon: '🎓',
  match: 'full',
  nope: {
    bevo: 'That\'s the mascot. What\'s the team called?',
    reveille: 'That\'s the mascot. What\'s the team called?',
    uga: 'That\'s the mascot. What\'s the team called?',
    miketiger: 'That\'s the mascot. What\'s the team called?',
    mikethetiger: 'That\'s the mascot. What\'s the team called?',
    sparty: 'That\'s the mascot. What\'s the team called?',
    brutus: 'That\'s the mascot. What\'s the team called?',
    albert: 'That\'s the mascot. What\'s the team called?',
    bigal: 'That\'s the mascot. What\'s the team called?',
    leprechaun: 'That\'s the mascot. What\'s the team called?',
    smokey: 'That\'s the mascot. What\'s the team called?',
    ralphie: 'That\'s the mascot. What\'s the team called?',
    rolltide: 'That\'s the cheer. What\'s the team called?',
    hookem: 'That\'s the cheer. What\'s the team called?',
    gigem: 'That\'s the cheer. What\'s the team called?',
    woopig: 'That\'s the cheer. What\'s the team called?',
    wareagle: 'That\'s Auburn\'s battle cry, and Auburn isn\'t on this board.',
    cardinals: 'Close, but it\'s singular for this school.'
  },
  mode: 'timed',
  time: 480,
  cols: 'two',
  created: '2026-11-30T17:30:00-06:00',
  groups: [
    { name: 'SEC', items: [
      { a: 'Aggies', hint: 'Texas A&M', alias: ['aggie'] },
      { a: 'Longhorns', hint: 'Texas', alias: ['longhorn', 'horns'] },
      { a: 'Crimson Tide', hint: 'Alabama', alias: ['tide'] },
      { a: 'Tigers', hint: 'LSU', alias: ['tiger'] },
      { a: 'Bulldogs', hint: 'Georgia', alias: ['bulldog', 'dawgs', 'dogs'] },
      { a: 'Gators', hint: 'Florida', alias: ['gator'] },
      { a: 'Volunteers', hint: 'Tennessee', alias: ['volunteer', 'vols', 'vol'] },
      { a: 'Rebels', hint: 'Ole Miss', alias: ['rebel'] },
      { a: 'Razorbacks', hint: 'Arkansas', alias: ['razorback', 'hogs'] },
      { a: 'Sooners', hint: 'Oklahoma', alias: ['sooner'] },
      { a: 'Gamecocks', hint: 'South Carolina', alias: ['gamecock'] },
      { a: 'Commodores', hint: 'Vanderbilt', alias: ['commodore', 'dores'] },
      { a: 'Wildcats', hint: 'Kentucky', alias: ['wildcat', 'cats'] }
    ]},
    { name: 'Big Ten', items: [
      { a: 'Buckeyes', hint: 'Ohio State', alias: ['buckeye', 'bucks'] },
      { a: 'Wolverines', hint: 'Michigan', alias: ['wolverine'] },
      { a: 'Nittany Lions', hint: 'Penn State', alias: ['nittany lion', 'lions'] },
      { a: 'Ducks', hint: 'Oregon', alias: ['duck'] },
      { a: 'Trojans', hint: 'USC', alias: ['trojan'] },
      { a: 'Bruins', hint: 'UCLA', alias: ['bruin'] },
      { a: 'Badgers', hint: 'Wisconsin', alias: ['badger'] },
      { a: 'Hawkeyes', hint: 'Iowa', alias: ['hawkeye'] },
      { a: 'Cornhuskers', hint: 'Nebraska', alias: ['cornhusker', 'huskers', 'husker'] },
      { a: 'Spartans', hint: 'Michigan State', alias: ['spartan'] },
      { a: 'Boilermakers', hint: 'Purdue', alias: ['boilermaker', 'boilers'] },
      { a: 'Hoosiers', hint: 'Indiana', alias: ['hoosier'] }
    ]},
    { name: 'ACC', items: [
      { a: 'Seminoles', hint: 'Florida State', alias: ['seminole', 'noles'] },
      { a: 'Hurricanes', hint: 'Miami', alias: ['hurricane', 'canes'] },
      { a: 'Blue Devils', hint: 'Duke', alias: ['blue devil', 'devils'] },
      { a: 'Tar Heels', hint: 'North Carolina', alias: ['tar heel', 'tarheels', 'tarheel', 'heels'] },
      { a: 'Hokies', hint: 'Virginia Tech', alias: ['hokie'] },
      { a: 'Yellow Jackets', hint: 'Georgia Tech', alias: ['yellow jacket', 'yellowjackets', 'yellowjacket', 'jackets'] },
      { a: 'Orange', hint: 'Syracuse', alias: ['orangemen'] },
      { a: 'Cardinal', hint: 'Stanford', alias: ['the cardinal'] }
    ]},
    { name: 'Big 12', items: [
      { a: 'Bears', hint: 'Baylor', alias: ['bear'] },
      { a: 'Horned Frogs', hint: 'TCU', alias: ['horned frog', 'frogs'] },
      { a: 'Red Raiders', hint: 'Texas Tech', alias: ['red raider', 'raiders'] },
      { a: 'Cougars', hint: 'Houston', alias: ['cougar', 'coogs'] },
      { a: 'Jayhawks', hint: 'Kansas', alias: ['jayhawk'] },
      { a: 'Mountaineers', hint: 'West Virginia', alias: ['mountaineer', 'eers'] }
    ]},
    { name: 'Independent', items: [
      { a: 'Fighting Irish', hint: 'Notre Dame', alias: ['irish'] }
    ]}
  ]
},
];
