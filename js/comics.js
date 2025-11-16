// Comic Book Database
const comics = [
  {
    id: "001",
    title: "Batman: Dark Knight Returns",
    publisher: "DC Comics",
    character: "Batman",
    genre: ["Action", "Dark", "Mystery"],
    price: 24.99,
    cover: "./images/comic-batman.jpg",
    description: "In a dark dystopian future, Gotham has sunk deeper into decadence and lawlessness. Now, as his city needs him most, Bruce Wayne returns from years of retirement to don the cape and cowl and become Batman once more.",
    writer: "Frank Miller",
    artist: "Klaus Janson",
    releaseDate: "2024-01-15",
    featured: true,
    popular: true
  },
  {
    id: "002",
    title: "The Joker: Endgame",
    publisher: "DC Comics",
    character: "Joker",
    genre: ["Horror", "Thriller", "Dark"],
    price: 19.99,
    cover: "./images/comic-joker.jpg",
    description: "The Clown Prince of Crime returns with his most twisted plan yet. As chaos descends upon Gotham, the Joker's endgame threatens not just Batman, but the entire city.",
    writer: "Scott Snyder",
    artist: "Greg Capullo",
    releaseDate: "2024-02-20",
    featured: true,
    popular: true
  },
  {
    id: "003",
    title: "Deadpool: Maximum Effort",
    publisher: "Marvel Comics",
    character: "Deadpool",
    genre: ["Action", "Comedy", "Adventure"],
    price: 22.99,
    cover: "./images/comic-deadpool.jpg",
    description: "Wade Wilson is back with more fourth-wall breaking, chimichanga-eating action! When a new threat emerges, Deadpool must team up with unlikely allies to save the day his way.",
    writer: "Gerry Duggan",
    artist: "Mike Hawthorne",
    releaseDate: "2024-01-28",
    featured: false,
    popular: true
  },
  {
    id: "004",
    title: "Amazing Spider-Man: Web of Shadows",
    publisher: "Marvel Comics",
    character: "Spider-Man",
    genre: ["Action", "Adventure", "Drama"],
    price: 21.99,
    cover: "./images/comic-spiderman.jpg",
    description: "Peter Parker faces his greatest challenge yet as a symbiote invasion threatens Manhattan. With great power comes great responsibility, and Spider-Man must make impossible choices.",
    writer: "Dan Slott",
    artist: "Ryan Stegman",
    releaseDate: "2024-03-10",
    featured: true,
    popular: true
  },
  {
    id: "005",
    title: "Harley Quinn: Mad Love Deluxe",
    publisher: "DC Comics",
    character: "Harley Quinn",
    genre: ["Action", "Comedy", "Romance"],
    price: 18.99,
    cover: "./images/comic-harley.jpg",
    description: "Harley Quinn breaks free and goes solo in this explosive new series. Chaos, mayhem, and a whole lot of fun as Gotham's favorite anti-hero takes center stage.",
    writer: "Amanda Conner",
    artist: "Jimmy Palmiotti",
    releaseDate: "2024-02-14",
    featured: false,
    popular: true
  },
  {
    id: "006",
    title: "Wolverine: Old Man Logan",
    publisher: "Marvel Comics",
    character: "Wolverine",
    genre: ["Action", "Drama", "Post-Apocalyptic"],
    price: 26.99,
    cover: "./images/comic-wolverine.jpg",
    description: "In a dystopian future where the villains have won, an aged Logan embarks on one final mission. The past haunts him, but the berserker rage still burns within.",
    writer: "Mark Millar",
    artist: "Steve McNiven",
    releaseDate: "2024-01-05",
    featured: false,
    popular: false
  },
  {
    id: "007",
    title: "Wonder Woman: Paradise Found",
    publisher: "DC Comics",
    character: "Wonder Woman",
    genre: ["Action", "Fantasy", "Mythology"],
    price: 23.99,
    cover: "./images/comic-wonderwoman.jpg",
    description: "Princess Diana of Themyscira returns to Paradise Island to confront ancient threats. The fate of the Amazons and the world hangs in the balance.",
    writer: "Greg Rucka",
    artist: "Liam Sharp",
    releaseDate: "2024-03-22",
    featured: true,
    popular: false
  }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = comics;
}
