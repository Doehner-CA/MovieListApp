const sqlite3 = require("sqlite3").verbose();
const sqlite = require("sqlite");
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

// middleware
app.use(cors());
app.use(express.json());

let db;

// COLLECTION routes /api
// GET /api get all movies
app.get("/api", async function (req, res) {
  console.log("GET COLLECTION REQUEST RECEIVED");

  try {
    const movies = await db.all(
      "SELECT rowid as id, name, year, genres, director, language FROM Movies"
    );
    console.log(`Returning ${movies.length} movies`);
    res.json(movies);
  } catch (err) {
    console.error("Error fetching movies:", err);
    res.status(500).json({ error: "Failed to fetch movies" });
  }
});

// POST /api - add new movie
app.post("/api", async function (req, res) {
  console.log("POST REQUEST RECEIVED");
  console.log("Body:", req.body);

  const { name, year, genres, director, language } = req.body;

  try {
    await db.run(
      "INSERT INTO Movies (name, year, genres, director, language) VALUES (?, ?, ?, ?, ?)",
      [name, year, genres, director, language]
    );
    console.log("Movie created successfully");
    res.json({ status: "CREATE ENTRY SUCCESSFUL" });
  } catch (err) {
    console.error("Error creating movie:", err);
    res.status(500).json({ error: "Failed to create movie" });
  }
});

// PUT /api - replace entire collection
app.put("/api", async function (req, res) {
  console.log("PUT COLLECTION REQUEST RECEIVED");
  console.log("Body:", req.body);

  const movies = req.body;

  try {
    // Delete all existing movies
    await db.run("DELETE FROM Movies");

    // Insert all new movies
    const stmt = await db.prepare(
      "INSERT INTO Movies (name, year, genres, director, language) VALUES (?, ?, ?, ?, ?)"
    );

    for (const movie of movies) {
      await stmt.run(movie.name, movie.year, movie.genres, movie.director, movie.language);
    }

    await stmt.finalize();

    console.log(`Collection replaced with ${movies.length} movies`);
    res.json({ status: "REPLACE COLLECTION SUCCESSFUL" });
  } catch (err) {
    console.error("Error replacing collection:", err);
    res.status(500).json({ error: "Failed to replace collection" });
  }
});

// DELETE /api/ - delete entire collection
app.delete("/api", async function (req, res) {
  console.log("DELETE COLLECTION REQUEST RECEIVED");

  try {
    await db.run("DELETE FROM Movies");
    console.log("Collection deleted successfully");
    res.json({ status: "DELETE COLLECTION SUCCESSFUL" });
  } catch (err) {
    console.error("Error deleting collection:", err);
    res.status(500).json({ error: "Failed to delete collection" });
  }
});

// ITEM routes (/api/:id)
// GET /api/:id - get single movie by ID
app.get("/api/:id", async function (req, res) {
  const id = req.params.id;
  console.log(`GET ITEM REQUEST RECEIVED for id: ${id}`);

  try {
    const movie = await db.get(
      "SELECT rowid as id, name, year, genres, director, language FROM Movies WHERE rowid = ?",
      [id]
    );

    if (movie) {
      console.log("Movie found:", movie);
      res.json(movie);
    } else {
      console.log("Movie not found");
      res.status(404).json({ error: "Movie not found" });
    }
  } catch (err) {
    console.error("Error fetching movie:", err);
    res.status(500).json({ error: "Failed to fetch movie" });
  }
});

// PUT /api/:id - update movie by ID
app.put("/api/:id", async function (req, res) {
  const id = req.params.id;
  console.log(`PUT ITEM REQUEST RECEIVED for id: ${id}`);
  console.log("Body:", req.body);

  const { name, year, genres, director, language } = req.body;

  try {
    const result = await db.run(
      "UPDATE Movies SET name = ?, year = ?, genres = ?, director = ?, language = ? WHERE rowid = ?",
      [name, year, genres, director, language, id]
    );

    if (result.changes > 0) {
      console.log("Movie updated successfully");
      res.json({ status: "UPDATE ITEM SUCCESSFUL" });
    } else {
      console.log("Movie not found");
      res.status(404).json({ error: "Movie not found" });
    }
  } catch (err) {
    console.error("Error updating movie:", err);
    res.status(500).json({ error: "Failed to update movie" });
  }
});

// DELETE /api/:id - Delete movie by ID
app.delete("/api/:id", async function (req, res) {
  const id = req.params.id;
  console.log(`DELETE ITEM REQUEST RECEIVED for id: ${id}`);

  try {
    const result = await db.run("DELETE FROM Movies WHERE rowid = ?", [id]);

    if (result.changes > 0) {
      console.log("Movie deleted successfully");
      res.json({ status: "DELETE ITEM SUCCESSFUL" });
    } else {
      console.log("Movie not found");
      res.status(404).json({ error: "Movie not found" });
    }
  } catch (err) {
    console.error("Error deleting movie:", err);
    res.status(500).json({ error: "Failed to delete movie" });
  }
});


// DATABASE INITIALIZATION & SERVER STARTUP

async function startup() {
  // database connection
  db = await sqlite.open({
    filename: "movies.db",
    driver: sqlite3.Database,
  });

  // Create Movies table if not exists
  await db.run(`
    CREATE TABLE IF NOT EXISTS Movies (
      name TEXT NOT NULL,
      year INTEGER,
      genres TEXT,
      director TEXT,
      language TEXT
    )
  `);

  // if table is empty, initialize movie list
  const count = await db.get("SELECT COUNT(*) as count FROM Movies");

  if (count.count === 0) {
    console.log("Initializing movie list");

    const initialMovies = [
      { name: "Wheel of Fortune and Fantasy", year: 2021, genres: "Romance & Drama", director: "Ryusuke Hamaguchi", language: "Japanese" },
      { name: "Mind Game", year: 2004, genres: "Animation", director: "Masaaki Yuasa", language: "Japanese" },
      { name: "Her", year: 2013, genres: "Science Fiction", director: "Spike Jonze", language: "English" },
      { name: "Midsommar", year: 2019, genres: "Horror", director: "Ari Aster", language: "English" },
      { name: "Parasite", year: 2019, genres: "Thriller", director: "Bong Joon Ho", language: "Korean" },
      { name: "Chungking Express", year: 1994, genres: "Romance", director: "Wong Kar-Wai", language: "Chinese" },
      { name: "The Batman", year: 2022, genres: "Crime", director: "Matt Reeves", language: "English" },
      { name: "Zootopia 2", year: 2025, genres: "Animation", director: "Jared Bush & Byron Howard", language: "English" },
      { name: "The Worst Person in the World", year: 2021, genres: "Drama", director: "Joachim Trier", language: "English" }
    ];

    const stmt = await db.prepare(
      "INSERT INTO Movies (name, year, genres, director, language) VALUES (?, ?, ?, ?, ?)"
    );

    for (const movie of initialMovies) {
      await stmt.run(movie.name, movie.year, movie.genres, movie.director, movie.language);
    }

    await stmt.finalize();
    console.log(`Seeded ${initialMovies.length} movies`);
  }

  // Start server
  app.listen(PORT, function () {
    console.log(`Movie List API running on http://localhost:${PORT}`);
  });
}

startup();
