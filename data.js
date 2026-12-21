// Categories. Logos load live from the Simple Icons CDN, flags from flagcdn.
// Anything that fails to load is skipped automatically, so lists can be generous.
const L = (name, slug, ...alt) => ({ name, slug, alt });
const LW = (name, page, ...alt) => ({ name, page, alt }); // logo taken from the Wikipedia article image instead of Simple Icons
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
    L("Cadillac","cadillac"), L("Infiniti","infiniti"), L("Acura","acura"), L("Suzuki","suzuki"), L("Polestar","polestar"),
    L("Vauxhall","vauxhall"), L("Koenigsegg","koenigsegg"), L("Scania","scania"), L("Smart","smart","smart car"), L("Tata","tata","tata motors"), L("Dacia","dacia"),
    LW("Mercedes-Benz","Mercedes-Benz","mercedes","benz","mercedes benz"), LW("Alpine","Alpine_(automobile)","alpine cars")
  ],
  play: [
    L("Roblox","roblox"), L("PlayStation","playstation","ps","sony playstation"), L("Steam","steam","valve"),
    L("Rockstar Games","rockstargames","rockstar","gta"), L("Ubisoft","ubisoft"), L("SEGA","sega"), L("Duolingo","duolingo"),
    L("Crunchyroll","crunchyroll"), L("Paramount+","paramountplus","paramount","paramount plus"), L("Atari","atari"),
    L("Twitch","twitch"), L("Discord","discord"), L("Netflix","netflix"), L("YouTube","youtube"), L("Spotify","spotify"),
    L("Apple Music","applemusic","itunes"), L("Riot Games","riotgames","riot"), L("League of Legends","leagueoflegends","league","lol"),
    L("Fortnite","fortnite","epic games"), L("Counter-Strike","counterstrike","counter strike","cs","csgo","cs2"),
    L("Unreal Engine","unrealengine","unreal"), L("Battle.net","battledotnet","battlenet","blizzard"), L("Dota 2","dota2","dota"),
    L("Audible","audible"), L("Rotten Tomatoes","rottentomatoes"), L("Goodreads","goodreads"), L("Letterboxd","letterboxd"),
    L("itch.io","itchdotio","itch"), L("Godot","godotengine","godot engine"), L("Kick","kick"), L("Deezer","deezer"), L("Tidal","tidal"), L("Pandora","pandora"),
    L("Bandcamp","bandcamp"), L("VLC","vlcmediaplayer","vlc media player","vlc player"), L("OBS","obsstudio","obs studio"), L("Steam Deck","steamdeck"),
    L("Humble Bundle","humblebundle"), L("Dailymotion","dailymotion"), L("Apple Arcade","applearcade"), L("Google Play","googleplay","play store","google play store"),
    L("App Store","appstore","apple app store"), L("Kodi","kodi")
  ],
  shops: [
    L("McDonald's","mcdonalds","mcdonalds","mickey ds"), L("Starbucks","starbucks"), L("Taco Bell","tacobell"), L("Red Bull","redbull"),
    L("Target","target"), L("Shell","shell"), L("DoorDash","doordash","door dash"), L("Instacart","instacart"),
    L("Deliveroo","deliveroo"), L("Carrefour","carrefour"), L("Mastercard","mastercard","master card"), L("PayPal","paypal"),
    L("Shopify","shopify"), L("Airbnb","airbnb"), L("Bitcoin","bitcoin"), L("Ethereum","ethereum"), L("Peloton","peloton"),
    L("Nike","nike"), L("Adidas","adidas"), L("Puma","puma"), L("Under Armour","underarmour","under armour"),
    L("Reebok","reebok"), L("New Balance","newbalance","new balance"), L("Jordan","jordan","air jordan","jumpman"),
    L("NBA","nba","basketball"), L("MLB","mlb","major league baseball","baseball"),
    LW("Olympics","Olympic_symbols","olympic rings","olympic games","olympic","the olympics","rings"), LW("United Nations","United_Nations","un","the un"),
    LW("BP","BP","british petroleum"), L("Kickstarter","kickstarter")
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
  W("Pufferfish","Pufferfish",["puffer fish","blowfish"]), W("Arctic Fox","Arctic_fox"), W("Eagle","Bald_eagle",["bald eagle"]),
  W("Squirrel","Eastern_gray_squirrel",["grey squirrel","gray squirrel"]), W("Deer","White-tailed_deer"), W("Bear","Brown_bear",["brown bear","grizzly"]),
  W("Wolf","Wolf"), W("Raccoon","Raccoon"), W("Fox","Red_fox",["red fox"]), W("Owl","Great_horned_owl"), W("Beaver","Beaver"),
  W("Moose","Moose",["elk"]), W("Skunk","Skunk"), W("Bison","Bison",["buffalo"])
];

const FARM = [
  W("Cow","Cattle",["cattle"]), W("Pig","Pig",["hog","piglet"]), W("Sheep","Sheep",["lamb"]), W("Goat","Goat"), W("Horse","Horse"),
  W("Chicken","Chicken",["hen","rooster"]), W("Donkey","Donkey"), W("Dog","Labrador_Retriever",["labrador","lab","puppy"]),
  W("Dalmatian","Dalmatian_(dog)",["dog"]), W("Cat","Cat",["kitty","kitten"]), W("Rabbit","Domestic_rabbit",["bunny"]),
  W("Guinea Pig","Guinea_pig"), W("Hamster","Golden_hamster"), W("Goldfish","Goldfish",["fish"]), W("Turkey","Wild_turkey"),
  W("Llama","Llama"), W("Alpaca","Alpaca"), W("Goose","Greylag_goose"), W("Budgie","Budgerigar",["parakeet","budgerigar"]),
  W("Pony","Pony"), W("Duck","Mandarin_duck",["mandarin duck"]), W("Mouse","House_mouse"), W("Swan","Swan"),
  // dog breeds
  W("Border Collie","Border_Collie",["collie"]), W("German Shepherd","German_Shepherd",["alsatian"]), W("Golden Retriever","Golden_Retriever",["golden"]),
  W("Pug","Pug"), W("Beagle","Beagle"), W("Husky","Siberian_Husky",["siberian husky"]), W("Poodle","Poodle"), W("Bulldog","Bulldog",["english bulldog"]),
  W("Chihuahua","Chihuahua_(dog)"), W("Corgi","Pembroke_Welsh_Corgi",["pembroke welsh corgi","welsh corgi"]), W("Dachshund","Dachshund",["wiener dog","sausage dog","weiner dog"]),
  W("Rottweiler","Rottweiler"), W("Boxer","Boxer_(dog)",["boxer dog"]), W("Great Dane","Great_Dane"), W("Saint Bernard","Saint_Bernard_(dog)",["st bernard","st. bernard"]),
  W("Shih Tzu","Shih_Tzu",["shih tsu"]), W("Australian Shepherd","Australian_Shepherd",["aussie"]),
  // cats and small pets
  W("Persian Cat","Persian_cat",["persian"]), W("Maine Coon","Maine_Coon"), W("Ragdoll","Ragdoll",["ragdoll cat"]), W("Ferret","Ferret"), W("Chinchilla","Chinchilla"),
  W("Canary","Domestic_canary",["canary bird"]), W("Gerbil","Gerbil"), W("Tortoise","Tortoise",["giant tortoise"]), W("Bearded Dragon","Bearded_dragon",["beardie"]), W("Axolotl","Axolotl"),
  // more farm animals
  W("Highland Cow","Highland_cattle",["highland cattle","scottish cow"]), W("Water Buffalo","Water_buffalo",["buffalo"]), W("Yak","Yak"), W("Camel","Dromedary",["dromedary"]),
  W("Clydesdale","Clydesdale_horse",["clydesdale horse","draft horse","shire"]), W("Rooster","Rooster",["cockerel"]), W("Guineafowl","Guineafowl",["guinea fowl"]), W("Mule","Mule")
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
  P("Babe Ruth",["ruth","george herman ruth"],"I grew up in a school for boys in Baltimore.","I started my career as a star pitcher.","I was sold from the Red Sox to the Yankees.","I was nicknamed 'The Sultan of Swat'.","I'm the most famous home-run hitter of the 1920s."),
  P("Nelson Mandela",["mandela"],"I was a lawyer in Johannesburg before I became famous.","I spent 27 years in prison.","I was released in 1990.","I won the Nobel Peace Prize in 1993.","I became South Africa's first Black president."),
  P("Winston Churchill",["churchill"],"I was born at Blenheim Palace.","I worked as a war correspondent and wrote many books.","I painted as a hobby.","I led Britain through most of World War II.","I was famous for a V-for-victory sign and a cigar."),
  P("Jane Goodall",["goodall"],"I grew up in England with a toy chimpanzee named Jubilee.","I began my research in Gombe, Tanzania, in 1960.","I discovered that chimpanzees make and use tools.","I gave the animals I studied names, not numbers.","I'm the world's most famous expert on chimpanzees."),
  P("Stephen Hawking",["hawking"],"I was born exactly 300 years after Galileo died.","I studied at Oxford and Cambridge.","I lived for decades with a disease called ALS.","I used a computer to speak.","I wrote A Brief History of Time and studied black holes."),
  P("Muhammad Ali",["ali","cassius clay"],"I was born Cassius Clay in Louisville, Kentucky.","I won an Olympic gold medal in 1960.","I said I could float like a butterfly and sting like a bee.","I called myself 'The Greatest'.","I was a world heavyweight boxing champion three times."),
  P("Michael Jordan",["jordan","air jordan","mj"],"I didn't make my high school varsity team as a sophomore.","I won an NCAA title at North Carolina.","I starred in the movie Space Jam.","I won six NBA championships with the Chicago Bulls.","I wore number 23."),
  P("Jackie Robinson",["robinson"],"I was a four-sport star at UCLA.","I served in the U.S. Army during World War II.","I played in the Negro Leagues before the majors.","I broke Major League Baseball's color barrier in 1947.","I played for the Brooklyn Dodgers and wore number 42."),
  P("The Wright Brothers",["wright brothers","wright brother","orville and wilbur","orville wright","wilbur wright","orville and wilbur wright"],"We ran a bicycle shop in Dayton, Ohio.","We built a wind tunnel to test wing shapes.","Our first flights took place at Kitty Hawk, North Carolina.","Our first flight, in 1903, lasted 12 seconds.","We built and flew the first successful airplane."),
  P("Marco Polo",["polo"],"I was born in Venice around 1254.","I traveled with my father and uncle.","I spent years at the court of Kublai Khan.","My travels were recorded in a famous book.","I traveled the Silk Road all the way to China."),
  P("Queen Victoria",["victoria"],"I became queen at age 18.","I married my cousin, Prince Albert.","I had nine children.","I reigned for more than 63 years.","An entire era of British history is named after me."),
  P("Anne Frank",["frank"],"I was born in Frankfurt, Germany, in 1929.","My family moved to Amsterdam.","I hid for over two years in a secret annex.","I wrote in a diary I got for my 13th birthday.","My diary became one of the most-read books in the world."),
  P("Jesse Owens",["owens"],"I was born in Alabama and grew up in Ohio.","In one afternoon in 1935, I set several world records.","I competed at the 1936 Olympics in Berlin.","I won four gold medals at one Olympics.","I won gold in the 100 meters, 200 meters, long jump and relay."),
  P("Louis Pasteur",["pasteur"],"I was a French chemist who started out studying crystals.","I helped protect France's wine and silk industries.","I proved that tiny germs cause many diseases.","I developed vaccines, including one for rabies.","A way of heating milk to make it safe is named after me."),
  P("Ada Lovelace",["lovelace","countess of lovelace"],"I was the daughter of a famous poet.","My mother made sure I studied math and science.","I worked with Charles Babbage on his Analytical Engine.","I wrote the first published computer program.","I'm often called the first computer programmer."),
  P("Sacagawea",["sacajawea","sakakawea"],"I was born into the Lemhi Shoshone people.","I was about sixteen when a famous expedition began.","I traveled with my infant son.","I helped Lewis and Clark as an interpreter and guide.","My picture is on a U.S. golden dollar coin."),
  P("Michelangelo",["michelangelo buonarroti"],"I was born in Italy in 1475.","I thought of myself as a sculptor first.","I carved the Pietà in my early twenties.","I carved a giant statue of David.","I painted the ceiling of the Sistine Chapel."),
  P("Frida Kahlo",["kahlo"],"I was born in Mexico City.","I was badly hurt in a bus accident as a teenager.","I painted many of my works while lying in bed.","I'm famous for my self-portraits.","I often wore flowers in my hair and painted my own unibrow."),
  P("Malala Yousafzai",["malala","yousafzai"],"I was born in Pakistan's Swat Valley.","My father ran a school.","I spoke out for girls' right to go to school.","I survived an attack in 2012.","I became the youngest Nobel Peace Prize winner, at age 17."),
  P("Edmund Hillary",["hillary","sir edmund hillary"],"I was a beekeeper in New Zealand.","I served in the air force in World War II.","I climbed with a Sherpa named Tenzing Norgay.","I reached the top in 1953.","I was one of the first two people to stand on top of Mount Everest.")
];

// What Am I? Five clues each, hardest first.
const THINGS = [
  P("Clock",["watch"],"I can be found on towers, walls and wrists.","I run, but I have no legs.","I go tick-tock.","I have a face but no eyes.","I have hands but can't clap."),
  P("Umbrella",["parasol"],"I live folded up most of the time.","I have ribs but no bones.","People forget me on buses and trains.","I open up when the weather turns.","I keep you dry in the rain."),
  P("Piano",["keyboard"],"I can be grand or upright.","I have strings inside, but you don't pluck them.","I have pedals but I'm not a bike.","I have 88 keys but open no doors.","You play me with black and white keys."),
  P("Candle",[],"I get shorter the longer I live.","I'm made of wax.","I have a wick.","I'm often found on birthday cakes.","You blow me out when you make a wish."),
  P("Egg",[],"I have no hinges, lock or key, but treasure is inside.","I must be broken before you can use me.","I can be scrambled, poached or fried.","Hens lay me.","You eat me for breakfast, sunny side up."),
  P("Map",["atlas"],"I have cities but no houses.","I have rivers but no water.","I often have a compass rose.","I can be folded and unfolded.","You use me to find your way."),
  P("Key",[],"I have teeth but never bite.","I can hang on a ring with my friends.","I'm small but I can keep people out.","People lose me all the time.","I open locks and doors."),
  P("Book",["novel"],"I have a spine but no bones.","I have leaves but I'm not a tree.","I have a cover.","Libraries are full of me.","You read me page by page."),
  P("Mirror",[],"I can show you everything except myself.","I'm made of glass with a shiny back.","Breaking me is said to bring seven years of bad luck.","I hang in bathrooms.","I show your reflection."),
  P("Shadow",[],"I follow you everywhere but make no sound.","I get longer in the evening.","I disappear in the dark.","I need light to exist.","I'm the dark shape you cast on the ground."),
  P("Toothbrush",[],"You should replace me every few months.","I have bristles.","I live in the bathroom, often in a cup.","I work best with paste.","You use me twice a day to clean your teeth."),
  P("Pencil",[],"I'm made of wood, but my heart is graphite.","I get shorter the more you sharpen me.","I often have a pink eraser on my end.","I'm usually yellow.","You write with me and can erase my mistakes."),
  P("Snowman",["snow man"],"I'm born in winter and die in spring.","I have a nose but can't smell.","I often wear a scarf and a hat.","I'm made of three big balls.","Kids build me in the snow with a carrot nose."),
  P("Rainbow",[],"You can never reach my end.","Legend says there's gold where I touch the ground.","I need sun and rain at the same time.","I have seven colors.","I'm a colorful arc in the sky after rain."),
  P("Moon",[],"I'm about 384,000 km away from you.","I pull on the oceans to make tides.","I change shape every night but never really change.","Astronauts have walked on me.","I light up the night sky and can be full or crescent."),
  P("Bicycle",["bike"],"I was once called a 'velocipede'.","I have a chain but I'm not a prisoner.","I have pedals and a bell.","I have two wheels.","You ride me and steer with handlebars."),
  P("Balloon",[],"I can be filled with helium or with your breath.","I go pop.","I float away if you let go.","I'm stretchy rubber.","You see lots of me at birthday parties."),
  P("Smartphone",["phone","cell phone","mobile phone","iphone"],"I'm more powerful than the computers that went to the Moon.","I need charging almost every day.","I have a camera, a clock and a map inside me.","I fit in your pocket.","You call, text and scroll on me."),
  P("Scissors",[],"I have two legs that only work together.","I have two blades joined in the middle.","You should never run with me.","I beat paper in a famous game.","You use me to cut paper."),
  P("Ice Cube",["ice"],"I start as water and end as water.","I'm solid, yet I float in water.","If you leave me out, I disappear.","I live in the freezer in a tray.","I keep your drink cold."),
  P("Television",["tv","telly"],"I have a remote but I'm not an island.","I have channels but no water.","Families gather around me.","I have a screen.","You watch shows and movies on me."),
  P("Refrigerator",["fridge"],"I hum quietly all day and night.","My light goes off when you shut the door. Probably.","Kids' drawings get stuck on me with magnets.","I'm the coldest place in the kitchen except my freezer.","I keep your food cold."),
  P("Tree",[],"I have rings but no fingers.","I have bark but no bite.","I have a trunk but I'm not an elephant.","Birds build nests in me.","I have leaves and branches and can grow very tall."),
  P("Bridge",[],"I can be suspended without being in trouble.","Trolls hide under me in fairy tales.","I span across things.","Cars and people cross over me.","I take you over a river."),
  P("Sponge",[],"I'm full of holes but still hold water.","I can come from the sea or the store.","I get squeezed a lot.","I'm usually yellow with a green scrub side.","You wash dishes with me."),
  P("Coin",["penny","money"],"I have a head and a tail but no body.","I have two sides.","People toss me to make decisions.","I'm round and made of metal.","I'm money you keep in a piggy bank."),
  P("Pillow",["cushion"],"I get punched and never fight back.","I'm stuffed with feathers or foam.","I get fluffed.","I go in a case.","You rest your head on me at night."),
  P("Ladder",[],"Walking under me is said to be bad luck.","I have rungs.","I'm used by painters and firefighters.","I can lean on a wall.","You climb me to reach high places."),
  P("Kite",[],"I need wind but I'm not a boat.","I have a long tail.","I get stuck in trees a lot.","I'm on a string.","You fly me in the park on a breezy day."),
  P("Camera",[],"I have a shutter but no window.","I have a lens.","I can flash without lightning.","People say 'cheese' to me.","I take pictures."),
  P("Volcano",[],"I can sleep for thousands of years.","I'm a mountain with a hot temper.","Mount Vesuvius is one of me.","I have a crater on top.","I erupt with lava."),
  P("Cloud",[],"I can look like animals if you stare at me.","I'm made of tiny water droplets.","I'm sometimes white and fluffy, sometimes dark.","I float in the sky.","Rain falls from me."),
  P("Lighthouse",[],"I live alone by the sea.","I'm usually tall and round, sometimes striped.","I have a keeper.","My light turns round and round.","I warn ships away from the rocks."),
  P("Envelope",[],"I start with E, end with E, and usually contain one letter.","I have a flap.","I wear a stamp.","I go in the mailbox.","You put a letter in me."),
  P("Shoe",["sneaker","boot"],"I have a tongue but can't talk.","I have a sole but I'm not a fish.","I come in pairs.","I have laces.","You wear me on your foot."),
  P("Banana",[],"I'm technically a berry.","I grow in hands and bunches.","I'm famously slippery when I'm thrown away.","Monkeys love me.","I'm a long yellow fruit you peel."),
  P("Compass",["compasses"],"I have a needle but I can't sew.","I always know which way is north.","I helped sailors and explorers find their way.","I point north because of Earth's magnetism.","A hiker uses me along with a map."),
  P("Magnet",["magnets"],"I have two poles.","I attract some metals but ignore others.","I'm found on many refrigerator doors.","Opposites attract when it comes to me.","I stick to metal without any glue."),
  P("Hourglass",["sand timer","sandglass","egg timer"],"I'm made of two glass bulbs joined in the middle.","I count time with sand.","I have a very narrow neck.","Flip me over and I start again.","Sand runs through me from top to bottom."),
  P("Skateboard",["skate board","board"],"I have four wheels but no engine.","I have a deck, trucks and grip tape.","You can do an ollie on me.","People ride me at skate parks.","I'm a board with wheels that you stand on."),
  P("Flashlight",["torch","flash light"],"I run on batteries.","I'm handy in a power outage.","I have a bulb behind a lens.","You switch me on to see in the dark.","I'm a handheld light, also called a torch."),
  P("Thermometer",["thermometers"],"I have a scale of numbers.","I can be glass with a silver line or I can be digital.","My line rises when it gets hot.","Doctors check you with me when you're sick.","I tell you how hot or cold it is."),
  P("Telescope",["telescopes"],"I have lenses or mirrors.","Galileo improved me.","I make faraway things look closer.","Astronomers use me at night.","I help you see the stars and planets."),
  P("Anchor",["anchors"],"I'm heavy and made of metal.","I have flukes that dig in.","I'm often tattooed on sailors.","I hang from a chain on a boat.","I keep a ship from drifting away."),
  P("Windmill",["wind mill"],"I have blades but I'm not a fan.","I stand tall in a breeze.","In Holland, I ground grain.","My sails turn when the wind blows.","My giant modern cousins make electricity."),
  P("Igloo",["iglu"],"I'm built from blocks.","I'm made of frozen water.","I'm shaped like a dome.","People in the Arctic have built me for shelter.","I'm a house made of snow."),
  P("Trampoline",["trampolin"],"I'm round, with springs around my edge.","You jump on me.","I can send you up into the air.","Kids love bouncing on me in the backyard.","The more you bounce, the higher you go."),
  P("Cactus",["cacti","cactuses"],"I store water in my stem.","I live in deserts.","My leaves have turned into spines.","I'm covered in prickly needles.","Ouch! Don't hug me!"),
  P("Globe",["world globe","earth globe"],"I'm a model of a planet.","I spin on a stand.","I have countries and oceans drawn on me.","I show the whole Earth, round like a ball.","You can spin me and point to anywhere in the world."),
  P("Microscope",["microscopes"],"I have a stage and an eyepiece.","Scientists use me in a lab.","I help you see tiny things.","I can reveal cells and bacteria.","I make small things look much bigger."),
  P("Bell",["bells"],"I'm shaped like an upside-down cup.","I have a clapper inside.","I hang in towers.","Ring, ring!","I go ding-dong."),
  P("Broom",["besom"],"I have a handle and bristles.","Witches are said to fly on me.","I'm used for chores.","I make dust disappear.","I sweep the floor."),
  P("Guitar",["electric guitar","acoustic guitar"],"I usually have six strings.","I have frets along my neck.","I can be acoustic or electric.","Rock stars play me.","You strum me."),
  P("Parachute",["chute"],"I'm made of fabric and strings.","I'm packed in a bag until needed.","I open up when pulled.","I slow things that fall.","Skydivers jump with me on their back."),
  P("Submarine",["sub"],"I can dive and surface.","I have a periscope.","I'm powered by engines deep below.","I travel underwater.","I'm a ship that goes under the sea."),
  P("Tent",["tents"],"I'm set up with poles and stakes.","I'm made of fabric.","I have a zipper door.","Campers sleep in me.","I'm a portable shelter used outdoors.")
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


// Team logos use each team's Wikipedia infobox image (the official logo). Names are the full team name; the nickname alone is accepted too.
// Left out on purpose: logos that spell the team name across the picture (Hawks, Pistons, Bulls, Pelicans, Thunder, Spurs, Trail Blazers, Jets).
const T = (city, nick, page, alt = []) => ({ name: `${city} ${nick}`, page: page || `${city} ${nick}`, alt: [nick, ...alt] });
const NFL = [
  T("Arizona","Cardinals"), T("Atlanta","Falcons"), T("Baltimore","Ravens"), T("Buffalo","Bills"), T("Carolina","Panthers"), T("Chicago","Bears"),
  T("Cincinnati","Bengals"), T("Cleveland","Browns"), T("Dallas","Cowboys"), T("Denver","Broncos"), T("Detroit","Lions"), T("Green Bay","Packers"),
  T("Houston","Texans"), T("Indianapolis","Colts"), T("Jacksonville","Jaguars",null,["jags"]), T("Kansas City","Chiefs"), T("Las Vegas","Raiders"),
  T("Los Angeles","Chargers"), T("Los Angeles","Rams"), T("Miami","Dolphins"), T("Minnesota","Vikings"), T("New England","Patriots",null,["pats"]),
  T("New Orleans","Saints"), T("New York","Giants"), T("Philadelphia","Eagles"), T("Pittsburgh","Steelers"), T("San Francisco","49ers",null,["niners","forty niners"]),
  T("Seattle","Seahawks"), T("Tampa Bay","Buccaneers",null,["bucs"]), T("Tennessee","Titans"), T("Washington","Commanders")
];
const NBA = [
  T("Boston","Celtics"), T("Brooklyn","Nets"), T("Charlotte","Hornets"), T("Cleveland","Cavaliers",null,["cavs"]), T("Dallas","Mavericks",null,["mavs"]),
  T("Denver","Nuggets"), T("Golden State","Warriors",null,["dubs"]), T("Houston","Rockets"), T("Indiana","Pacers"), T("Los Angeles","Clippers","Los Angeles Clippers"),
  T("Los Angeles","Lakers"), T("Memphis","Grizzlies"), T("Miami","Heat"), T("Milwaukee","Bucks"), T("Minnesota","Timberwolves",null,["wolves"]),
  T("New York","Knicks"), T("Orlando","Magic"), T("Philadelphia","76ers",null,["sixers","seventy sixers"]), T("Phoenix","Suns"),
  T("Sacramento","Kings"), T("Toronto","Raptors"), T("Utah","Jazz"), T("Washington","Wizards")
];
const FRUIT = [
  W("Apple","Apple",["apples"]), W("Banana","Banana",["bananas"]), W("Orange","Orange_(fruit)",["oranges"]), W("Strawberry","Strawberry",["strawberries"]),
  W("Watermelon","Watermelon"), W("Pineapple","Pineapple"), W("Grapes","Grape",["grape"]), W("Lemon","Lemon",["lemons"]), W("Mango","Mango",["mangoes"]),
  W("Pear","Pear",["pears"]), W("Cherries","Cherry",["cherry"]), W("Blueberries","Blueberry",["blueberry"]), W("Raspberries","Raspberry",["raspberry"]),
  W("Pomegranate","Pomegranate"), W("Plum","Plum",["plums"]), W("Apricot","Apricot",["apricots"]), W("Avocado","Avocado"), W("Lime","Lime_(fruit)",["limes"]),
  W("Grapefruit","Grapefruit"), W("Blackberries","Blackberry",["blackberry"]), W("Dragon Fruit","Pitaya",["pitaya","dragonfruit"]), W("Lychee","Lychee",["litchi","lichi"]),
  W("Persimmon","Persimmon"), W("Guava","Guava"), W("Jackfruit","Jackfruit"), W("Durian","Durian"), W("Starfruit","Carambola",["star fruit","carambola"]),
  W("Mandarin","Mandarin_orange",["mandarin orange","tangerine","clementine"]), W("Pomelo","Pomelo"), W("Rambutan","Rambutan"), W("Gooseberry","Gooseberry",["gooseberries"]),
  W("Honeydew","Honeydew_(melon)",["honeydew melon","melon"])
];
const CARPICS = [
  W("Ford Mustang","Ford_Mustang",["mustang"]), W("VW Beetle","Volkswagen_Beetle",["beetle","volkswagen beetle","vw bug","bug"]), W("Mini Cooper","Mini_Hatch",["mini","cooper"]),
  W("Tesla Model S","Tesla_Model_S",["model s"]), W("Porsche 911","Porsche_911",["911"]), W("Jeep Wrangler","Jeep_Wrangler",["wrangler"]), W("Ford Model T","Ford_Model_T",["model t"]),
  W("Chevrolet Corvette","Chevrolet_Corvette",["corvette","chevy corvette"]), W("DeLorean","DeLorean_DMC-12",["delorean dmc-12","dmc-12","dmc12"]),
  W("Lamborghini Countach","Lamborghini_Countach",["countach"]), W("Toyota Prius","Toyota_Prius",["prius"]), W("Honda Civic","Honda_Civic",["civic"]),
  W("Mazda MX-5","Mazda_MX-5",["miata","mx5","mazda miata","mx-5"]), W("Land Rover Defender","Land_Rover_Defender",["defender"]), W("Fiat 500","Fiat_500",["fiat"]),
  W("Ferrari F40","Ferrari_F40",["f40"]), W("Dodge Challenger","Dodge_Challenger",["challenger"]), W("Chevrolet Camaro","Chevrolet_Camaro",["camaro","chevy camaro"]),
  W("Ford F-150","Ford_F-Series",["f150","f-150","ford pickup"]), W("VW Bus","Volkswagen_Type_2",["volkswagen bus","vw van","microbus","type 2","vw camper"]),
  W("Citroën 2CV","Citroën_2CV",["2cv","deux chevaux"]), W("Bugatti Veyron","Bugatti_Veyron",["veyron"]), W("McLaren F1","McLaren_F1",["mclaren"]),
  W("Nissan GT-R","Nissan_GT-R",["gtr","skyline gtr","godzilla"]), W("Toyota Supra","Toyota_Supra",["supra"]), W("Ford Bronco","Ford_Bronco",["bronco"]),
  W("Tesla Cybertruck","Tesla_Cybertruck",["cybertruck"]), W("Chevrolet Bel Air","Chevrolet_Bel_Air",["bel air","57 chevy","chevy bel air"]),
  W("Jaguar E-Type","Jaguar_E-Type",["e-type","etype"]), W("Aston Martin DB5","Aston_Martin_DB5",["db5","james bond car"]), W("Mercedes 300 SL","Mercedes-Benz_300_SL",["300sl","gullwing","mercedes gullwing"]),
  W("BMW M3","BMW_M3",["m3"]), W("Toyota Land Cruiser","Toyota_Land_Cruiser",["land cruiser","landcruiser"]), W("Hummer","Hummer_H1",["hummer h1","h1"]),
  W("Smart Fortwo","Smart_Fortwo",["smart car","smart"]), W("Dodge Viper","Dodge_Viper",["viper"]), W("Ford GT","Ford_GT",["gt40"]),
  W("Lamborghini Aventador","Lamborghini_Aventador",["aventador"]), W("Ferrari Testarossa","Ferrari_Testarossa",["testarossa"]), W("Mercedes G-Class","Mercedes-Benz_G-Class",["g-class","g wagon","g wagen","gclass"]),
  W("Rolls-Royce Phantom","Rolls-Royce_Phantom_VIII",["phantom","rolls royce phantom"]), W("Subaru WRX","Subaru_Impreza_WRX",["wrx","impreza","subaru impreza"]), W("Lotus Elise","Lotus_Elise",["elise"])
];

const CATS = [
  { id: "logos",  name: "Logos",            blurb: "Every symbol, no names", type: "icon", items: Object.values(LOGO_SETS).flat() },
  { id: "tech",   name: "Tech & Apps",      blurb: "Phones, sites, platforms", type: "icon", items: LOGO_SETS.tech },
  { id: "cars",   name: "Car Logos",        blurb: "Badges on the driveway", type: "icon", items: LOGO_SETS.cars },
  { id: "play",   name: "Games & Screens",  blurb: "Games, streaming, studios", type: "icon", items: LOGO_SETS.play },
  { id: "shops",  name: "Shops & Brands",   blurb: "Food, sneakers, stores", type: "icon", items: LOGO_SETS.shops },
  { id: "nfl",    name: "NFL Logos",        blurb: "Helmets and crests", type: "wikilogo", items: NFL },
  { id: "nba",    name: "NBA Logos",        blurb: "Hardwood crests", type: "wikilogo", items: NBA },
  { id: "carpics",name: "Car Photos",       blurb: "Zooms out from a detail", type: "photo", items: CARPICS },
  { id: "fruit",  name: "Fruits",           blurb: "Zooms out from a detail", type: "photo", items: FRUIT },
  { id: "places", name: "Landmarks",        blurb: "Zooms out from a detail", type: "photo", items: LANDMARKS },
  { id: "farm",   name: "Farm & Pets",      blurb: "Zooms out from a detail", type: "photo", items: FARM },
  { id: "animals",name: "Wild Animals",     blurb: "Zooms out from a detail", type: "photo", items: ANIMALS },
  { id: "who",    name: "Who Am I?",        blurb: "Famous people, five clues", type: "clues", items: PEOPLE },
  { id: "what",   name: "What Am I?",       blurb: "Everyday things, five clues", type: "clues", items: THINGS },
  { id: "flags",  name: "Flags",            blurb: "Countries of the world", type: "flag", items: FLAGS },
  { id: "emoji",  name: "Emoji",            blurb: "Animals, food, things", type: "emoji", items: EMOJI }
  // { id: "family", name: "Family Photos", blurb: "Your own pictures", type: "family", items: [] }  // hidden for now; picker code is in app.js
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
