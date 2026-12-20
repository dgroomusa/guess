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
  { id: "flags",  name: "Flags",            blurb: "Countries of the world", type: "flag", items: FLAGS },
  { id: "emoji",  name: "Emoji",            blurb: "Animals, food, things", type: "emoji", items: EMOJI }
];

function itemSrc(cat, it) {
  if (cat.type === "flag") return `https://flagcdn.com/w320/${it.code}.png`;
  if (cat.type === "icon") return `https://cdn.simpleicons.org/${it.slug}`;
  return null;
}
