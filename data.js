// Categories. Logos load live from the Simple Icons CDN, flags from flagcdn.
// Anything that fails to load is skipped automatically, so lists can be generous.
const L = (name, slug, ...alt) => ({ name, slug, alt });
const F = (name, code, ...alt) => ({ name, code, alt });
const E = (name, emoji, ...alt) => ({ name, emoji, alt });

// Symbol logos only: anything that spells out the brand name was removed after a visual check.
const LOGO_SETS = {
  tech: [
    L("Apple","apple"), L("Google","google"), L("Netflix","netflix"), L("Spotify","spotify"), L("NVIDIA","nvidia"),
    L("GitHub","github"), L("YouTube","youtube"), L("Instagram","instagram"), L("Facebook","facebook"), L("TikTok","tiktok"),
    L("Snapchat","snapchat"), L("WhatsApp","whatsapp"), L("Discord","discord"), L("Reddit","reddit"), L("Pinterest","pinterest"),
    L("Twitch","twitch"), L("Dropbox","dropbox"), L("Android","android"), L("Firefox","firefox","mozilla firefox"),
    L("Chrome","googlechrome","google chrome"), L("Wikipedia","wikipedia"), L("Telegram","telegram"), L("Claude","claude","anthropic"),
    L("X","x","twitter","x twitter"), L("Threads","threads"), L("Messenger","messenger","facebook messenger"), L("Linux","linux","tux"),
    L("Ubuntu","ubuntu"), L("Google Maps","googlemaps","maps"), L("Gmail","gmail","google mail"), L("Google Drive","googledrive","drive"),
    L("Mastodon","mastodon"), L("Signal","signal"), L("WeChat","wechat"), L("Vimeo","vimeo"), L("SoundCloud","soundcloud"),
    L("Shazam","shazam"), L("Waze","waze"), L("Tinder","tinder"), L("Strava","strava"), L("Safari","safari"), L("Opera","opera"),
    L("Brave","brave"), L("Apple Music","applemusic","itunes","music"), L("Huawei","huawei"), L("Xiaomi","xiaomi","mi"),
    L("OnePlus","oneplus","one plus"), L("Airbnb","airbnb"), L("PayPal","paypal"), L("Shopify","shopify")
  ],
  cars: [
    L("Toyota","toyota"), L("Honda","honda"), L("Tesla","tesla"), L("Audi","audi"), L("Volkswagen","volkswagen","vw"),
    L("Porsche","porsche"), L("Ferrari","ferrari"), L("Lamborghini","lamborghini","lambo"), L("Chevrolet","chevrolet","chevy"),
    L("Mazda","mazda"), L("Subaru","subaru"), L("Hyundai","hyundai"), L("Bugatti","bugatti"), L("Maserati","maserati"),
    L("Rolls-Royce","rollsroyce","rolls royce"), L("Bentley","bentley"), L("Renault","renault"), L("Mitsubishi","mitsubishi"),
    L("Citroën","citroen","citroen"), L("SEAT","seat"), L("Škoda","skoda","skoda"), L("Opel","opel","vauxhall"),
    L("Cadillac","cadillac"), L("Infiniti","infiniti"), L("Acura","acura"), L("Suzuki","suzuki"), L("Polestar","polestar")
  ],
  play: [
    L("Roblox","roblox"), L("PlayStation","playstation","ps","sony playstation"), L("Steam","steam","valve"),
    L("Rockstar Games","rockstargames","rockstar","gta"), L("Ubisoft","ubisoft"), L("SEGA","sega"), L("Duolingo","duolingo"),
    L("Crunchyroll","crunchyroll"), L("Paramount+","paramountplus","paramount","paramount plus"), L("Atari","atari"),
    L("Twitch","twitch"), L("Discord","discord"), L("Netflix","netflix"), L("YouTube","youtube"), L("Spotify","spotify"),
    L("Apple Music","applemusic","itunes"), L("Riot Games","riotgames","riot"), L("League of Legends","leagueoflegends","league","lol"),
    L("Fortnite","fortnite","epic games"), L("Counter-Strike","counterstrike","counter strike","cs","csgo","cs2"),
    L("Unreal Engine","unrealengine","unreal"), L("Battle.net","battledotnet","battlenet","blizzard"), L("Dota 2","dota2","dota"),
    L("Audible","audible"), L("Rotten Tomatoes","rottentomatoes"), L("Goodreads","goodreads"), L("Letterboxd","letterboxd")
  ],
  shops: [
    L("McDonald's","mcdonalds","mcdonalds","mickey ds"), L("Starbucks","starbucks"), L("Taco Bell","tacobell"), L("Red Bull","redbull"),
    L("Target","target"), L("Shell","shell"), L("DoorDash","doordash","door dash"), L("Instacart","instacart"),
    L("Deliveroo","deliveroo"), L("Carrefour","carrefour"), L("Mastercard","mastercard","master card"), L("PayPal","paypal"),
    L("Shopify","shopify"), L("Airbnb","airbnb"), L("Bitcoin","bitcoin"), L("Ethereum","ethereum"), L("Peloton","peloton"),
    L("Nike","nike"), L("Adidas","adidas"), L("Puma","puma"), L("Under Armour","underarmour","under armour"),
    L("Reebok","reebok"), L("New Balance","newbalance","new balance"), L("Jordan","jordan","air jordan","jumpman"),
    L("NBA","nba","basketball"), L("MLB","mlb","major league baseball","baseball")
  ],
  // only in the mixed Logos category
  travel: [
    L("Boeing","boeing"), L("United Airlines","unitedairlines","united"), L("American Airlines","americanairlines","american"),
    L("Lufthansa","lufthansa"), L("Emirates","emirates"), L("Qantas","qantas"), L("Ryanair","ryanair"),
    L("Southwest","southwestairlines","southwest airlines"), L("British Airways","britishairways"), L("Yamaha","yamahamotorcorporation","yamaha")
  ]
};

// Photos come from each Wikipedia article's main image (Wikimedia Commons). `src` overrides a poor lead image.
const W = (name, page, alt = [], extra = {}) => ({ name, page, alt, ...extra });
const LANDMARKS = [
  W("Eiffel Tower","Eiffel_Tower",[],{ src: "https://commons.wikimedia.org/wiki/Special:FilePath/Tour_Eiffel_Wikimedia_Commons.jpg?width=960", fy: .45 }),
  W("Taj Mahal","Taj_Mahal"), W("Golden Gate Bridge","Golden_Gate_Bridge",["golden gate"]), W("Pyramids of Giza","Great_Pyramid_of_Giza",["pyramids","great pyramid","pyramid","giza"]),
  W("Machu Picchu","Machu_Picchu"), W("Sydney Opera House","Sydney_Opera_House",["opera house"]), W("Statue of Liberty","Statue_of_Liberty",["lady liberty"]),
  W("Colosseum","Colosseum",["coliseum","colosseo"]), W("Leaning Tower of Pisa","Leaning_Tower_of_Pisa",["tower of pisa","pisa"]), W("Big Ben","Big_Ben"),
  W("Tower Bridge","Tower_Bridge"), W("Christ the Redeemer","Christ_the_Redeemer_(statue)",["cristo redentor"]), W("Great Wall of China","Great_Wall_of_China",["great wall"]),
  W("Mount Rushmore","Mount_Rushmore",["rushmore"]), W("Stonehenge","Stonehenge"), W("Petra","Petra"), W("Burj Khalifa","Burj_Khalifa"),
  W("Sagrada Família","Sagrada_Família",["sagrada familia"]), W("Neuschwanstein Castle","Neuschwanstein_Castle",["neuschwanstein"]), W("Parthenon","Parthenon",["acropolis"]),
  W("Angkor Wat","Angkor_Wat"), W("Easter Island Heads","Moai",["moai","easter island"]), W("Empire State Building","Empire_State_Building",["empire state"]),
  W("Space Needle","Space_Needle"), W("Arc de Triomphe","Arc_de_Triomphe"), W("Brandenburg Gate","Brandenburg_Gate"), W("St. Basil's Cathedral","Saint_Basil's_Cathedral",["saint basils","st basils","saint basils cathedral"]),
  W("Gateway Arch","Gateway_Arch",["st louis arch"]), W("Grand Canyon","Grand_Canyon"), W("Niagara Falls","Niagara_Falls"), W("Mount Fuji","Mount_Fuji",["fuji"]),
  W("Chichén Itzá","Chichen_Itza",["chichen itza"]), W("Louvre Pyramid","Louvre_Pyramid",["louvre"]), W("Buckingham Palace","Buckingham_Palace"),
  W("Matterhorn","Matterhorn"), W("Washington Monument","Washington_Monument"), W("Tokyo Tower","Tokyo_Tower"), W("Golden Temple","Golden_Temple"),
  W("Hagia Sophia","Hagia_Sophia"), W("Mont-Saint-Michel","Mont-Saint-Michel",["mont saint michel"])
];
const ANIMALS = [
  W("Zebra","Zebra"), W("Giraffe","Giraffe"), W("Peacock","Peafowl",["peafowl"]), W("Octopus","Octopus"), W("Chameleon","Chameleon"),
  W("Flamingo","Flamingo"), W("Tiger","Tiger"), W("Leopard","Leopard"), W("Cheetah","Cheetah"), W("Red Panda","Red_panda"),
  W("Toucan","Toco_toucan"), W("Hedgehog","Hedgehog"), W("Porcupine","Porcupine"), W("Jellyfish","Jellyfish"), W("Starfish","Starfish",["sea star"]),
  W("Seahorse","Seahorse",["sea horse"]), W("Sloth","Sloth"), W("Koala","Koala",["koala bear"]), W("Kangaroo","Red_kangaroo"), W("Polar Bear","Polar_bear"),
  W("Elephant","African_elephant"), W("Crocodile","Saltwater_crocodile",["croc","alligator"]), W("Ostrich","Common_ostrich"), W("Parrot","Scarlet_macaw",["macaw"]),
  W("Bee","Western_honey_bee",["honey bee","honeybee"]), W("Ladybug","Coccinellidae",["ladybird"]), W("Butterfly","Monarch_butterfly",["monarch"]),
  W("Tree Frog","Agalychnis_callidryas",["frog","red eyed tree frog"]), W("Penguin","Emperor_penguin"), W("Panda","Giant_panda",["giant panda"]),
  W("Lion","Lion"), W("Camel","Dromedary",["dromedary"]), W("Hippo","Hippopotamus",["hippopotamus"]), W("Snail","Snail"), W("Axolotl","Axolotl"),
  W("Pufferfish","Pufferfish",["puffer fish","blowfish"]), W("Duck","Mandarin_duck",["mandarin duck"]), W("Arctic Fox","Arctic_fox",["fox"]), W("Eagle","Bald_eagle",["bald eagle"])
];

// Who Am I? Five clues each, hardest first.
const P = (name, alt, ...clues) => ({ name, alt, clues });
const PEOPLE = [
  P("Abraham Lincoln",["lincoln","abe lincoln"],"I worked as a rail splitter and a country lawyer.","I lost more elections than I won before my biggest win.","I gave a very short speech at a battlefield in Pennsylvania.","I led my country through its Civil War.","I'm the 16th U.S. president, famous for a tall hat."),
  P("George Washington",["washington"],"I was a land surveyor as a teenager.","My home was called Mount Vernon.","I crossed the icy Delaware River on Christmas night.","I led the Continental Army in the Revolution.","I was the first president of the United States."),
  P("Albert Einstein",["einstein"],"I once worked as a clerk in a Swiss patent office.","I won the Nobel Prize for explaining the photoelectric effect.","I was offered the presidency of Israel and said no.","I came up with the theory of relativity.","My most famous equation is E = mc²."),
  P("Isaac Newton",["newton"],"I was a warden of England's Royal Mint and chased counterfeiters.","I invented a new kind of telescope using mirrors.","I showed that white light is made of a rainbow of colors.","I wrote three famous laws of motion.","A falling apple supposedly gave me the idea of gravity."),
  P("Leonardo da Vinci",["da vinci","leonardo"],"I wrote my notes backwards, in mirror writing.","I sketched flying machines centuries before airplanes.","I was born in a small town in Tuscany in 1452.","I painted The Last Supper.","I painted the Mona Lisa."),
  P("William Shakespeare",["shakespeare"],"I was born in Stratford-upon-Avon.","I invented hundreds of English words, like 'bedroom'.","My plays were performed at the Globe Theatre.","I wrote Macbeth and Hamlet.","I wrote Romeo and Juliet."),
  P("Cleopatra",["cleopatra vii"],"My family came from Greece, but I spoke Egyptian too.","I was the last active ruler of my dynasty.","Julius Caesar and Mark Antony were both close to me.","Legend says I died from the bite of an asp.","I was the last queen of ancient Egypt."),
  P("Napoleon Bonaparte",["napoleon","bonaparte"],"I was born on the island of Corsica.","I wrote a legal code still used in many countries.","I crowned myself emperor.","I was defeated at the Battle of Waterloo.","I was emperor of France, often shown with my hand in my coat."),
  P("Marie Curie",["curie","madame curie"],"I was born in Warsaw and studied in Paris.","I discovered two elements, one named after my homeland.","My notebooks are still too radioactive to handle safely.","I was the first woman to win a Nobel Prize.","I won Nobel Prizes in both physics and chemistry."),
  P("Martin Luther King Jr.",["martin luther king","mlk","dr king","martin luther king jr"],"I was a Baptist minister from Atlanta.","I led a bus boycott in Montgomery, Alabama.","I won the Nobel Peace Prize at age 35.","I led the March on Washington in 1963.","I gave the 'I Have a Dream' speech."),
  P("Christopher Columbus",["columbus"],"I was born in Genoa, Italy.","Spain's king and queen paid for my voyage.","I was trying to reach Asia by sailing west.","My ships were the Niña, the Pinta and the Santa María.","I reached the Americas in 1492."),
  P("Amelia Earhart",["earhart"],"I worked as a nurse's aide in Canada during World War I.","I helped found an organization for women pilots.","I was the first woman to fly solo across the Atlantic.","I tried to fly around the world in 1937.","I disappeared over the Pacific Ocean and was never found."),
  P("Thomas Edison",["edison"],"I sold newspapers on trains as a boy.","I was nicknamed 'The Wizard of Menlo Park'.","I invented the phonograph to record sound.","I held over 1,000 patents.","I'm famous for making a practical light bulb."),
  P("Benjamin Franklin",["ben franklin","franklin"],"I published 'Poor Richard's Almanack'.","I invented bifocal glasses and a famous stove.","I was the first U.S. Postmaster General.","I flew a kite in a thunderstorm to study electricity.","My face is on the $100 bill."),
  P("Wolfgang Amadeus Mozart",["mozart"],"I was born in Salzburg, Austria.","I toured Europe performing as a child prodigy.","I wrote my first symphony at about age eight.","I composed The Magic Flute.","I'm one of the most famous classical composers, Wolfgang Amadeus."),
  P("Ludwig van Beethoven",["beethoven"],"I was born in Bonn and moved to Vienna.","I wrote 'Für Elise'.","I kept composing even after I lost my hearing.","My Ninth Symphony ends with the 'Ode to Joy'.","My Fifth Symphony starts: da-da-da-DUM."),
  P("Galileo Galilei",["galileo"],"I studied how pendulums swing in a cathedral in Pisa.","I discovered the four largest moons of Jupiter.","I was put on trial for saying the Earth moves around the Sun.","I improved the telescope and pointed it at the sky.","I'm the Italian astronomer known by my first name."),
  P("Charles Darwin",["darwin"],"I first studied to be a doctor, then a priest.","I sailed around the world on HMS Beagle.","Finches on the Galápagos Islands helped my thinking.","I wrote 'On the Origin of Species'.","I'm famous for the theory of evolution."),
  P("Julius Caesar",["caesar"],"I was once captured by pirates and later came back for them.","I crossed the Rubicon river with my army.","A month of the year is named after me.","I was stabbed in the Senate on the Ides of March.","I'm the Roman leader who said 'Veni, vidi, vici'."),
  P("Joan of Arc",["jeanne darc","joan"],"I was a peasant girl from a village in eastern France.","I said I heard voices of saints telling me what to do.","I helped end the siege of Orléans.","I was captured and burned at the stake at 19.","I'm the Maid of Orléans, now a saint of France."),
  P("Neil Armstrong",["armstrong"],"I was a test pilot who flew the X-15 rocket plane.","I commanded the Gemini 8 mission.","My spacecraft was named Eagle.","I said 'one small step for man'.","I was the first person to walk on the Moon."),
  P("Harriet Tubman",["tubman"],"I was born into slavery in Maryland.","I worked as a scout and spy for the Union Army.","I was nicknamed 'Moses'.","I made many trips to lead people to freedom.","I was the most famous conductor of the Underground Railroad."),
  P("Rosa Parks",["parks"],"I worked as a seamstress in Montgomery, Alabama.","I was secretary of my local NAACP chapter.","My arrest started a year-long bus boycott.","I'm called 'the mother of the civil rights movement'.","I refused to give up my bus seat in 1955."),
  P("Walt Disney",["disney"],"I drew pictures for a newspaper as a young man.","My first big character was Oswald the Lucky Rabbit.","I made the first full-length cel-animated feature film.","I opened a theme park in California in 1955.","I created Mickey Mouse."),
  P("Mahatma Gandhi",["gandhi","mohandas gandhi"],"I trained as a lawyer in London.","I worked for civil rights in South Africa for over 20 years.","I led a 240-mile march to the sea to make salt.","I believed in nonviolent protest.","I led India's struggle for independence."),
  P("Helen Keller",["keller"],"I was born in Alabama in 1880.","My teacher was Anne Sullivan.","I learned my first word, 'water', at a pump.","I was the first deafblind person to earn a college degree.","I couldn't see or hear but became a famous author and speaker."),
  P("Vincent van Gogh",["van gogh","vincent"],"I worked as an art dealer and a preacher before painting.","I sold very few paintings while I was alive.","I painted many sunflowers.","I cut off part of my own ear.","I painted The Starry Night."),
  P("Florence Nightingale",["nightingale"],"I was named after the Italian city where I was born.","I was a pioneer in using charts and statistics.","I cared for soldiers in the Crimean War.","I was known as 'The Lady with the Lamp'.","I'm the founder of modern nursing."),
  P("Nikola Tesla",["tesla"],"I was born in what is now Croatia.","I worked briefly for Thomas Edison.","I built a giant tower to send power without wires.","I championed alternating current (AC) electricity.","A famous electric car company is named after me."),
  P("Alexander Graham Bell",["graham bell","bell"],"I was born in Edinburgh, Scotland.","I taught deaf students to speak.","I helped found the National Geographic Society.","My first words on my invention were 'Mr. Watson, come here'.","I'm credited with inventing the telephone."),
  P("Tutankhamun",["king tut","tut","tutankhamen"],"I became pharaoh at about nine years old.","I died at about 19.","My tomb was found in the Valley of the Kings in 1922.","My tomb was almost untouched, full of treasure.","I'm the boy pharaoh known as King Tut."),
  P("Pablo Picasso",["picasso"],"I was born in Málaga, Spain.","I went through a 'Blue Period'.","I painted Guernica about a bombed town.","I co-founded the Cubism art style.","My paintings show faces from many angles at once."),
  P("Babe Ruth",["ruth","george herman ruth"],"I grew up in a school for boys in Baltimore.","I started my career as a star pitcher.","I was sold from the Red Sox to the Yankees.","I was nicknamed 'The Sultan of Swat'.","I'm the most famous home-run hitter of the 1920s.")
];

const FLAGS = [
  F("United States","us","usa","america","united states of america"), F("Canada","ca"), F("Mexico","mx"), F("Brazil","br"), F("Argentina","ar"),
  F("United Kingdom","gb","uk","england","great britain","britain"), F("France","fr"), F("Germany","de"), F("Italy","it"), F("Spain","es"),
  F("Portugal","pt"), F("Netherlands","nl","holland"), F("Belgium","be"), F("Switzerland","ch"), F("Sweden","se"), F("Norway","no"),
  F("Denmark","dk"), F("Finland","fi"), F("Ireland","ie"), F("Poland","pl"), F("Greece","gr"), F("Turkey","tr"),
  F("Russia","ru"), F("Ukraine","ua"), F("China","cn"), F("Japan","jp"), F("South Korea","kr","korea"), F("India","in"),
  F("Australia","au"), F("New Zealand","nz"), F("Egypt","eg"), F("South Africa","za"), F("Nigeria","ng"), F("Kenya","ke"),
  F("Morocco","ma"), F("Saudi Arabia","sa"), F("Israel","il"), F("Thailand","th"), F("Vietnam","vn"), F("Philippines","ph"),
  F("Indonesia","id"), F("Chile","cl"), F("Colombia","co"), F("Peru","pe"), F("Cuba","cu"), F("Jamaica","jm"),
  F("Iceland","is"), F("Austria","at"), F("Czechia","cz","czech republic"), F("Hungary","hu"), F("Croatia","hr"), F("Singapore","sg"),
  F("Pakistan","pk"), F("Ghana","gh"), F("Ethiopia","et"), F("Panama","pa"), F("Costa Rica","cr"), F("Nepal","np")
];

const EMOJI = [
  E("Dog","🐶","puppy"), E("Cat","🐱","kitten"), E("Lion","🦁"), E("Elephant","🐘"), E("Giraffe","🦒"), E("Penguin","🐧"),
  E("Octopus","🐙"), E("Turtle","🐢"), E("Butterfly","🦋"), E("Shark","🦈"), E("Whale","🐳"), E("Owl","🦉"),
  E("Fox","🦊"), E("Panda","🐼"), E("Koala","🐨"), E("Monkey","🐵"), E("Frog","🐸"), E("Horse","🐴"),
  E("Pizza","🍕"), E("Hamburger","🍔","burger"), E("Taco","🌮"), E("Donut","🍩","doughnut"), E("Ice Cream","🍦","icecream"),
  E("Banana","🍌"), E("Strawberry","🍓"), E("Watermelon","🍉"), E("Pineapple","🍍"), E("Avocado","🥑"), E("Popcorn","🍿"),
  E("Cookie","🍪"), E("Cupcake","🧁"), E("Rocket","🚀"), E("Bicycle","🚲","bike"), E("Airplane","✈️","plane"),
  E("Lighthouse","🗼","tower"), E("Guitar","🎸"), E("Camera","📷"), E("Umbrella","☂️"), E("Cactus","🌵"), E("Snowman","⛄")
];

const CATS = [
  { id: "logos",  name: "Logos",            blurb: "Every symbol, no names", type: "icon", items: Object.values(LOGO_SETS).flat() },
  { id: "tech",   name: "Tech & Apps",      blurb: "Phones, sites, platforms", type: "icon", items: LOGO_SETS.tech },
  { id: "cars",   name: "Cars",             blurb: "Badges on the driveway", type: "icon", items: LOGO_SETS.cars },
  { id: "play",   name: "Games & Screens",  blurb: "Games, streaming, studios", type: "icon", items: LOGO_SETS.play },
  { id: "shops",  name: "Shops & Brands",   blurb: "Food, sneakers, stores", type: "icon", items: LOGO_SETS.shops },
  { id: "places", name: "Landmarks",        blurb: "Zooms out from a detail", type: "photo", items: LANDMARKS },
  { id: "animals",name: "Animals",          blurb: "Zooms out from a detail", type: "photo", items: ANIMALS },
  { id: "who",    name: "Who Am I?",        blurb: "Famous people, five clues", type: "clues", items: PEOPLE },
  { id: "flags",  name: "Flags",            blurb: "Countries of the world", type: "flag", items: FLAGS },
  { id: "emoji",  name: "Emoji",            blurb: "Animals, food, things", type: "emoji", items: EMOJI },
  { id: "family", name: "Family Photos",    blurb: "Your own pictures", type: "family", items: [] }
];

async function wikiSrc(page) {
  try {
    const j = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(page)).then(r => r.json());
    const t = j.thumbnail && j.thumbnail.source; return t ? [t.replace(/\/(\d+)px-/, "/960px-"), t] : [];
  } catch { return []; }
}
function itemSrc(cat, it) {
  if (cat.type === "flag") return `https://flagcdn.com/w320/${it.code}.png`;
  if (cat.type === "icon") return `https://cdn.simpleicons.org/${it.slug}`;
  return null;
}
