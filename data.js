// Categories. Logos load live from the Simple Icons CDN, flags from flagcdn.
// Anything that fails to load is skipped automatically, so lists can be generous.
const L = (name, slug, ...alt) => ({ name, slug, alt });
const F = (name, code, ...alt) => ({ name, code, alt });
const E = (name, emoji, ...alt) => ({ name, emoji, alt });

const LOGO_SETS = {
  food: [
    L("McDonald's","mcdonalds","mcdonalds","mickey ds"), L("Burger King","burgerking"), L("KFC","kfc","kentucky fried chicken"),
    L("Starbucks","starbucks"), L("Subway","subway"), L("Domino's","dominos","dominos pizza"), L("Pizza Hut","pizzahut"),
    L("Wendy's","wendys"), L("Taco Bell","tacobell"), L("Dunkin'","dunkin","dunkin donuts"), L("Chipotle","chipotle"),
    L("Popeyes","popeyes"), L("Papa John's","papajohns"), L("Tim Hortons","timhortons"), L("Shake Shack","shakeshack"),
    L("Coca-Cola","cocacola","coke"), L("Pepsi","pepsi"), L("Red Bull","redbull"), L("Monster Energy","monsterenergy","monster"),
    L("Nestlé","nestle","nestle"), L("Heinz","heinz"), L("Kellogg's","kellogs","kelloggs"), L("Pringles","pringles"),
    L("Nutella","nutella"), L("Oreo","oreo"), L("Hershey's","hersheys","hershey"), L("Lay's","lays"), L("Doritos","doritos")
  ],
  tech: [
    L("Apple","apple"), L("Google","google"), L("Amazon","amazon"), L("Netflix","netflix"), L("Spotify","spotify"),
    L("Intel","intel"), L("NVIDIA","nvidia"), L("Samsung","samsung"), L("Sony","sony"), L("GitHub","github"),
    L("YouTube","youtube"), L("Instagram","instagram"), L("Facebook","facebook"), L("TikTok","tiktok"), L("Snapchat","snapchat"),
    L("WhatsApp","whatsapp"), L("Discord","discord"), L("Reddit","reddit"), L("Pinterest","pinterest"), L("Twitch","twitch"),
    L("Dropbox","dropbox"), L("Airbnb","airbnb"), L("Uber","uber"), L("PayPal","paypal"), L("eBay","ebay"),
    L("Shopify","shopify"), L("Zoom","zoom"), L("Android","android"), L("Firefox","firefox"), L("Chrome","googlechrome","google chrome"),
    L("Wikipedia","wikipedia"), L("OpenAI","openai"), L("Claude","claude"), L("Telegram","telegram"), L("Microsoft","microsoft"),
    L("Slack","slack"), L("Adobe","adobe"), L("LinkedIn","linkedin"), L("Tesla","tesla"), L("Lyft","lyft")
  ],
  cars: [
    L("Toyota","toyota"), L("Honda","honda"), L("Ford","ford"), L("BMW","bmw"), L("Mercedes-Benz","mercedes","mercedes benz","mercedesbenz"),
    L("Audi","audi"), L("Volkswagen","volkswagen","vw"), L("Tesla","tesla"), L("Porsche","porsche"), L("Ferrari","ferrari"),
    L("Lamborghini","lamborghini","lambo"), L("Chevrolet","chevrolet","chevy"), L("Nissan","nissan"), L("Mazda","mazda"),
    L("Subaru","subaru"), L("Hyundai","hyundai"), L("Kia","kia"), L("Jeep","jeep"), L("Volvo","volvo"), L("MINI","mini"),
    L("Land Rover","landrover","land rover"), L("Jaguar","jaguar"), L("Bugatti","bugatti"), L("Maserati","maserati"),
    L("McLaren","mclaren"), L("Dodge","dodge"), L("Lexus","lexus"), L("Aston Martin","astonmartin","aston martin"),
    L("Rolls-Royce","rollsroyce","rolls royce"), L("Bentley","bentley"), L("Fiat","fiat"), L("Peugeot","peugeot"), L("Renault","renault")
  ],
  sports: [
    L("Nike","nike"), L("Adidas","adidas"), L("Puma","puma"), L("Under Armour","underarmour","under armour"), L("Reebok","reebok"),
    L("New Balance","newbalance","new balance"), L("Converse","converse"), L("Vans","vans"), L("The North Face","thenorthface","north face"),
    L("Jordan","jordan","air jordan"), L("NFL","nfl"), L("NBA","nba"), L("MLB","mlb"), L("NHL","nhl"), L("FIFA","fifa"),
    L("Lacoste","lacoste"), L("Fila","fila"), L("ASICS","asics"), L("Umbro","umbro"), L("Skechers","skechers"),
    L("Real Madrid","realmadrid","real madrid"), L("FC Barcelona","fcbarcelona","barcelona","barca"), L("Manchester United","manchesterunited","man united","man utd"),
    L("Liverpool","liverpoolfc","liverpool"), L("Chelsea","chelseafc","chelsea"), L("Arsenal","arsenal"), L("Juventus","juventus"), L("Bayern Munich","fcbayernmunchen","bayern","bayern munich")
  ],
  play: [
    L("LEGO","lego"), L("Minecraft","minecraft"), L("Roblox","roblox"), L("Nintendo","nintendo"), L("PlayStation","playstation"),
    L("Xbox","xbox"), L("Steam","steam"), L("Epic Games","epicgames","epic games","fortnite"), L("Disney+","disneyplus","disney plus","disney"),
    L("HBO","hbo"), L("Hulu","hulu"), L("Marvel","marvelstudios","marvel"), L("Star Wars","starwars","star wars"),
    L("Pokémon","pokemon","pokemon"), L("Pixar","pixar"), L("Rockstar Games","rockstargames","rockstar"), L("Ubisoft","ubisoft"),
    L("EA","ea","electronic arts"), L("SEGA","sega"), L("Duolingo","duolingo"), L("Crunchyroll","crunchyroll"),
    L("Netflix","netflix"), L("Spotify","spotify"), L("YouTube","youtube"), L("Twitch","twitch"), L("Discord","discord"),
    L("Paramount","paramountplus","paramount"), L("Peacock","peacock"), L("DC","dccomics","dc comics","dc")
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
  { id: "mix",    name: "Everything",       blurb: "Brands from every shelf", type: "icon", items: Object.values(LOGO_SETS).flat() },
  { id: "food",   name: "Food & Drink",     blurb: "Fast food, snacks, soda", type: "icon", items: LOGO_SETS.food },
  { id: "tech",   name: "Tech & Apps",      blurb: "Phones, sites, platforms", type: "icon", items: LOGO_SETS.tech },
  { id: "cars",   name: "Cars",             blurb: "Badges on the driveway", type: "icon", items: LOGO_SETS.cars },
  { id: "sports", name: "Sports & Style",   blurb: "Teams, leagues, sneakers", type: "icon", items: LOGO_SETS.sports },
  { id: "play",   name: "Games & Screens",  blurb: "Consoles, studios, streaming", type: "icon", items: LOGO_SETS.play },
  { id: "flags",  name: "Flags",            blurb: "Countries of the world", type: "flag", items: FLAGS },
  { id: "emoji",  name: "Emoji",            blurb: "Animals, food, things", type: "emoji", items: EMOJI }
];

function itemSrc(cat, it) {
  if (cat.type === "flag") return `https://flagcdn.com/w320/${it.code}.png`;
  if (cat.type === "icon") return `https://cdn.simpleicons.org/${it.slug}`;
  return null;
}
