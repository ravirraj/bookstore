const path = require("path");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

const connectDB = require("../config/db");
const Book = require("../models/Book");

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const sampleBooks = [
  // Fiction
  {
    title: "The Last Lantern Street",
    author: "Mira Ellison",
    description:
      "A moving neighborhood story about friendship, loss, and finding hope in ordinary moments.",
    genre: "Fiction",
    price: 14.99,
    stock: 35,
    coverImage: "https://placehold.co/400x600?text=The+Last+Lantern+Street",
    rating: 4.4,
    publishedYear: 2021,
    featured: true,
  },
  {
    title: "Blue River Mornings",
    author: "Jonah Pike",
    description:
      "Three siblings return home and confront family secrets buried for decades.",
    genre: "Fiction",
    price: 13.5,
    stock: 22,
    coverImage: "https://placehold.co/400x600?text=Blue+River+Mornings",
    rating: 4.1,
    publishedYear: 2019,
    featured: false,
  },
  {
    title: "Paper Birds in Winter",
    author: "Elena Kade",
    description: "A lyrical coming-of-age novel set in a snowy coastal town.",
    genre: "Fiction",
    price: 16.25,
    stock: 28,
    coverImage: "https://placehold.co/400x600?text=Paper+Birds+in+Winter",
    rating: 4.6,
    publishedYear: 2022,
    featured: false,
  },
  {
    title: "The Quiet Orchard",
    author: "Ruben Hale",
    description:
      "A retired teacher rebuilds his life through an abandoned orchard and new friendships.",
    genre: "Fiction",
    price: 12.99,
    stock: 40,
    coverImage: "https://placehold.co/400x600?text=The+Quiet+Orchard",
    rating: 4.0,
    publishedYear: 2018,
    featured: false,
  },

  // Fantasy
  {
    title: "Crown of Emberglass",
    author: "Talia Voss",
    description:
      "A reluctant heir must unite rival kingdoms before a firestorm consumes the realm.",
    genre: "Fantasy",
    price: 18.99,
    stock: 30,
    coverImage: "https://placehold.co/400x600?text=Crown+of+Emberglass",
    rating: 4.7,
    publishedYear: 2023,
    featured: true,
  },
  {
    title: "Moonlit Guild",
    author: "Daren Fleet",
    description:
      "An apprentice mage uncovers a conspiracy hidden inside the empire's largest guild.",
    genre: "Fantasy",
    price: 17.49,
    stock: 26,
    coverImage: "https://placehold.co/400x600?text=Moonlit+Guild",
    rating: 4.5,
    publishedYear: 2020,
    featured: false,
  },
  {
    title: "Forest of Seven Names",
    author: "Iris Morrow",
    description:
      "A ranger and a scholar enter a sentient forest where names can reshape fate.",
    genre: "Fantasy",
    price: 15.99,
    stock: 33,
    coverImage: "https://placehold.co/400x600?text=Forest+of+Seven+Names",
    rating: 4.3,
    publishedYear: 2021,
    featured: false,
  },
  {
    title: "Stone and Starlight",
    author: "Keiran Vale",
    description:
      "A band of outcasts races to recover an ancient map carved into meteor stone.",
    genre: "Fantasy",
    price: 19.25,
    stock: 20,
    coverImage: "https://placehold.co/400x600?text=Stone+and+Starlight",
    rating: 4.8,
    publishedYear: 2024,
    featured: true,
  },

  // Sci-Fi
  {
    title: "Orbit of Ash",
    author: "Naomi Trent",
    description:
      "A crew on a decaying station must choose between survival and truth.",
    genre: "Sci-Fi",
    price: 16.99,
    stock: 25,
    coverImage: "https://placehold.co/400x600?text=Orbit+of+Ash",
    rating: 4.4,
    publishedYear: 2022,
    featured: false,
  },
  {
    title: "The Ninth Colony",
    author: "Victor Renn",
    description:
      "Humanity's final colony receives a signal from Earth after two hundred silent years.",
    genre: "Sci-Fi",
    price: 17.99,
    stock: 31,
    coverImage: "https://placehold.co/400x600?text=The+Ninth+Colony",
    rating: 4.6,
    publishedYear: 2023,
    featured: true,
  },
  {
    title: "Neon Frontier",
    author: "Alia Chen",
    description:
      "A courier in a cyberpunk megacity stumbles onto data that can topple governments.",
    genre: "Sci-Fi",
    price: 15.49,
    stock: 44,
    coverImage: "https://placehold.co/400x600?text=Neon+Frontier",
    rating: 4.2,
    publishedYear: 2020,
    featured: false,
  },
  {
    title: "Gravity's Garden",
    author: "Miles Anwar",
    description:
      "Botanists terraform an asteroid and discover a lifeform unlike anything known.",
    genre: "Sci-Fi",
    price: 18.25,
    stock: 19,
    coverImage: "https://placehold.co/400x600?text=Gravity%27s+Garden",
    rating: 4.7,
    publishedYear: 2024,
    featured: false,
  },

  // Mystery
  {
    title: "Midnight at Briar House",
    author: "Clara Finch",
    description:
      "A locked-room murder at a country estate unravels decades of deception.",
    genre: "Mystery",
    price: 14.49,
    stock: 36,
    coverImage: "https://placehold.co/400x600?text=Midnight+at+Briar+House",
    rating: 4.3,
    publishedYear: 2019,
    featured: false,
  },
  {
    title: "The Vanishing Ledger",
    author: "Owen Pierce",
    description:
      "An accountant's notebook disappears, and with it the truth behind a citywide fraud.",
    genre: "Mystery",
    price: 13.99,
    stock: 27,
    coverImage: "https://placehold.co/400x600?text=The+Vanishing+Ledger",
    rating: 4.1,
    publishedYear: 2021,
    featured: false,
  },
  {
    title: "Signal in the Fog",
    author: "Lena Shore",
    description:
      "A detective investigates strange radio messages tied to missing people.",
    genre: "Mystery",
    price: 15.75,
    stock: 24,
    coverImage: "https://placehold.co/400x600?text=Signal+in+the+Fog",
    rating: 4.5,
    publishedYear: 2022,
    featured: true,
  },
  {
    title: "Casefile: Raven Pier",
    author: "Marco Ellis",
    description:
      "A cold case reopens after a new witness appears with impossible memories.",
    genre: "Mystery",
    price: 12.5,
    stock: 38,
    coverImage: "https://placehold.co/400x600?text=Casefile+Raven+Pier",
    rating: 4.0,
    publishedYear: 2017,
    featured: false,
  },

  // Romance
  {
    title: "Letters to Summer",
    author: "Hannah Bloom",
    description:
      "Two strangers exchange letters by accident and slowly rewrite each other's lives.",
    genre: "Romance",
    price: 11.99,
    stock: 50,
    coverImage: "https://placehold.co/400x600?text=Letters+to+Summer",
    rating: 4.4,
    publishedYear: 2020,
    featured: false,
  },
  {
    title: "Harbor Lights and Promises",
    author: "Evan Reid",
    description:
      "A chef and a shipwright discover second chances in a seaside town.",
    genre: "Romance",
    price: 12.75,
    stock: 41,
    coverImage: "https://placehold.co/400x600?text=Harbor+Lights+and+Promises",
    rating: 4.2,
    publishedYear: 2019,
    featured: false,
  },
  {
    title: "When Maple Leaves Fall",
    author: "Nora Vance",
    description:
      "A wedding planner and a novelist clash, then connect, over one chaotic season.",
    genre: "Romance",
    price: 13.25,
    stock: 29,
    coverImage: "https://placehold.co/400x600?text=When+Maple+Leaves+Fall",
    rating: 4.6,
    publishedYear: 2023,
    featured: true,
  },
  {
    title: "After the Rain Café",
    author: "Jules Carter",
    description:
      "A barista and a traveling photographer meet every year in the same café.",
    genre: "Romance",
    price: 10.99,
    stock: 34,
    coverImage: "https://placehold.co/400x600?text=After+the+Rain+Cafe",
    rating: 4.1,
    publishedYear: 2018,
    featured: false,
  },

  // Self-Help
  {
    title: "Small Steps, Big Change",
    author: "Dr. Maya Brooks",
    description:
      "A practical framework for building lasting habits without burnout.",
    genre: "Self-Help",
    price: 16.0,
    stock: 48,
    coverImage: "https://placehold.co/400x600?text=Small+Steps+Big+Change",
    rating: 4.5,
    publishedYear: 2021,
    featured: true,
  },
  {
    title: "The Calm Productivity Method",
    author: "Aaron West",
    description:
      "How to do meaningful work while protecting your focus and energy.",
    genre: "Self-Help",
    price: 15.5,
    stock: 39,
    coverImage:
      "https://placehold.co/400x600?text=The+Calm+Productivity+Method",
    rating: 4.3,
    publishedYear: 2022,
    featured: false,
  },
  {
    title: "Reset Your Week",
    author: "Priya Nandan",
    description:
      "A weekly reset system to improve health, planning, and motivation.",
    genre: "Self-Help",
    price: 14.0,
    stock: 45,
    coverImage: "https://placehold.co/400x600?text=Reset+Your+Week",
    rating: 4.2,
    publishedYear: 2020,
    featured: false,
  },
  {
    title: "Mindful Momentum",
    author: "Leo Grant",
    description:
      "Mindfulness techniques for consistency in career and personal goals.",
    genre: "Self-Help",
    price: 17.25,
    stock: 32,
    coverImage: "https://placehold.co/400x600?text=Mindful+Momentum",
    rating: 4.6,
    publishedYear: 2024,
    featured: false,
  },

  // Business
  {
    title: "The Lean Founder Playbook",
    author: "Sophie Turner",
    description:
      "A startup guide focused on customer discovery and rapid iteration.",
    genre: "Business",
    price: 19.99,
    stock: 26,
    coverImage: "https://placehold.co/400x600?text=The+Lean+Founder+Playbook",
    rating: 4.5,
    publishedYear: 2023,
    featured: true,
  },
  {
    title: "Numbers That Matter",
    author: "Caleb Ortiz",
    description:
      "A clear introduction to financial metrics every manager should track.",
    genre: "Business",
    price: 18.5,
    stock: 30,
    coverImage: "https://placehold.co/400x600?text=Numbers+That+Matter",
    rating: 4.3,
    publishedYear: 2021,
    featured: false,
  },
  {
    title: "Negotiation Room",
    author: "Dana Ruiz",
    description:
      "Real-world negotiation tactics for sales, hiring, and partnerships.",
    genre: "Business",
    price: 17.75,
    stock: 37,
    coverImage: "https://placehold.co/400x600?text=Negotiation+Room",
    rating: 4.4,
    publishedYear: 2020,
    featured: false,
  },
  {
    title: "Leading Through Change",
    author: "Martin Cole",
    description:
      "Leadership habits for navigating uncertainty and scaling teams.",
    genre: "Business",
    price: 20.25,
    stock: 21,
    coverImage: "https://placehold.co/400x600?text=Leading+Through+Change",
    rating: 4.7,
    publishedYear: 2024,
    featured: true,
  },

  // Programming
  {
    title: "Node.js in Practice",
    author: "Ravi Menon",
    description:
      "Build production-ready APIs with modern Node.js patterns and testing.",
    genre: "Programming",
    price: 24.99,
    stock: 18,
    coverImage: "https://placehold.co/400x600?text=Node.js+in+Practice",
    rating: 4.8,
    publishedYear: 2023,
    featured: true,
  },
  {
    title: "Mastering React Architecture",
    author: "Elise Novak",
    description:
      "State management, routing, and scalable component design for React apps.",
    genre: "Programming",
    price: 26.5,
    stock: 16,
    coverImage:
      "https://placehold.co/400x600?text=Mastering+React+Architecture",
    rating: 4.7,
    publishedYear: 2022,
    featured: false,
  },
  {
    title: "MongoDB Design Patterns",
    author: "Hector Silva",
    description:
      "Schema design strategies and query optimization for MongoDB projects.",
    genre: "Programming",
    price: 23.75,
    stock: 20,
    coverImage: "https://placehold.co/400x600?text=MongoDB+Design+Patterns",
    rating: 4.6,
    publishedYear: 2021,
    featured: false,
  },
  {
    title: "Clean Code for JavaScript Teams",
    author: "Jenna Park",
    description:
      "Team conventions and refactoring techniques for cleaner JavaScript codebases.",
    genre: "Programming",
    price: 22.99,
    stock: 24,
    coverImage:
      "https://placehold.co/400x600?text=Clean+Code+for+JavaScript+Teams",
    rating: 4.5,
    publishedYear: 2020,
    featured: false,
  },

  // Extra mixed books (to reach 32)
  {
    title: "City of Clockwork Dreams",
    author: "Arden Wolfe",
    description:
      "In a city powered by memory, one mechanic discovers who controls the past.",
    genre: "Fantasy",
    price: 18.0,
    stock: 23,
    coverImage: "https://placehold.co/400x600?text=City+of+Clockwork+Dreams",
    rating: 4.4,
    publishedYear: 2022,
    featured: false,
  },
  {
    title: "The Product Strategy Handbook",
    author: "Mina Patel",
    description:
      "A practical guide to roadmap planning, prioritization, and product discovery.",
    genre: "Business",
    price: 21.5,
    stock: 27,
    coverImage:
      "https://placehold.co/400x600?text=The+Product+Strategy+Handbook",
    rating: 4.6,
    publishedYear: 2024,
    featured: true,
  },
  {
    title: "Debugging Distributed Systems",
    author: "Noah Ibrahim",
    description:
      "Observability-first techniques to diagnose failures in cloud-native systems.",
    genre: "Programming",
    price: 27.99,
    stock: 14,
    coverImage:
      "https://placehold.co/400x600?text=Debugging+Distributed+Systems",
    rating: 4.9,
    publishedYear: 2025,
    featured: true,
  },
  {
    title: "Love, In Transit",
    author: "Sierra James",
    description:
      "Two commuters keep crossing paths until one delayed train changes everything.",
    genre: "Romance",
    price: 11.5,
    stock: 42,
    coverImage: "https://placehold.co/400x600?text=Love+In+Transit",
    rating: 4.3,
    publishedYear: 2021,
    featured: false,
  },
];

const indianBooks = [
  {
    title: "The Guide",
    author: "R.K. Narayan",
    description:
      "A classic Indian novel about identity, transformation, and fate in a small town.",
    genre: "Fiction",
    price: 399,
    stock: 45,
    coverImage: "https://placehold.co/400x600?text=The+Guide",
    rating: 4.6,
    publishedYear: 1958,
    featured: true,
  },
  {
    title: "Malgudi Days",
    author: "R.K. Narayan",
    description:
      "Beloved short stories capturing life, humor, and humanity in Malgudi.",
    genre: "Fiction",
    price: 349,
    stock: 52,
    coverImage: "https://placehold.co/400x600?text=Malgudi+Days",
    rating: 4.7,
    publishedYear: 1943,
    featured: true,
  },
  {
    title: "Train to Pakistan",
    author: "Khushwant Singh",
    description:
      "A powerful historical fiction set during the Partition of India.",
    genre: "Fiction",
    price: 429,
    stock: 38,
    coverImage: "https://placehold.co/400x600?text=Train+to+Pakistan",
    rating: 4.5,
    publishedYear: 1956,
    featured: false,
  },
  {
    title: "The White Tiger",
    author: "Aravind Adiga",
    description:
      "A darkly comic story of ambition and social mobility in modern India.",
    genre: "Fiction",
    price: 499,
    stock: 34,
    coverImage: "https://placehold.co/400x600?text=The+White+Tiger",
    rating: 4.4,
    publishedYear: 2008,
    featured: false,
  },
  {
    title: "The Palace of Illusions",
    author: "Chitra Banerjee Divakaruni",
    description: "A retelling of the Mahabharata from Draupadi's perspective.",
    genre: "Fantasy",
    price: 459,
    stock: 40,
    coverImage: "https://placehold.co/400x600?text=The+Palace+of+Illusions",
    rating: 4.6,
    publishedYear: 2008,
    featured: true,
  },
  {
    title: "Wings of Fire",
    author: "A.P.J. Abdul Kalam",
    description:
      "An inspiring autobiography tracing the journey from Rameswaram to Rashtrapati Bhavan.",
    genre: "Self-Help",
    price: 299,
    stock: 60,
    coverImage: "https://placehold.co/400x600?text=Wings+of+Fire",
    rating: 4.9,
    publishedYear: 1999,
    featured: true,
  },
  {
    title: "Let Us C",
    author: "Yashavant Kanetkar",
    description:
      "A beginner-friendly programming guide widely used by Indian students.",
    genre: "Programming",
    price: 549,
    stock: 47,
    coverImage: "https://placehold.co/400x600?text=Let+Us+C",
    rating: 4.3,
    publishedYear: 2008,
    featured: false,
  },
  {
    title: "The 3 Mistakes of My Life",
    author: "Chetan Bhagat",
    description:
      "A coming-of-age story around friendship, business dreams, and cricket in Ahmedabad.",
    genre: "Fiction",
    price: 279,
    stock: 55,
    coverImage: "https://placehold.co/400x600?text=The+3+Mistakes+of+My+Life",
    rating: 4.0,
    publishedYear: 2008,
    featured: false,
  },
];

const usdToInrRate = 83;
const booksInINR = [
  ...sampleBooks.map((book) => ({
    ...book,
    price: Math.round(book.price * usdToInrRate),
  })),
  ...indianBooks,
];

const seedBooks = async () => {
  const shouldClear = process.argv.includes("--clear");
  const clearOnly = process.argv.includes("--clear-only");

  try {
    await connectDB();

    if (shouldClear || clearOnly) {
      const deleted = await Book.deleteMany({});
      console.log(`Cleared books collection. Removed: ${deleted.deletedCount}`);
    }

    if (!clearOnly) {
      const inserted = await Book.insertMany(booksInINR);
      console.log(`Inserted ${inserted.length} sample books.`);
    }

    console.log("Book seeding completed successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Book seeding failed:", error.message);
    process.exit(1);
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
  }
};

seedBooks();
