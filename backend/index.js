const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db"); // 👈 add this

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("SmartDine Backend is running 🚀");
});

// TEST DB ROUTE
app.get("/test-db", (req, res) => {
  db.query("SELECT * FROM restaurants", (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});
app.post("/recommend", (req, res) => {
  const userText = req.body.query?.toLowerCase();
  const currentHour = new Date().getHours();

  if (!userText) {
    return res.status(400).json({ message: "No query provided" });
  }

  let conditions = [];
  let reasonParts = [];

  if (userText.includes("cheap") || userText.includes("budget")) {
    conditions.push("price_range = 'budget'");
    reasonParts.push("budget-friendly");
  }

  if (userText.includes("expensive") || userText.includes("fancy")) {
    conditions.push("price_range = 'expensive'");
    reasonParts.push("premium");
  }

  if (userText.includes("cheesy")) {
    conditions.push("tags LIKE '%cheesy%'");
    reasonParts.push("cheesy dishes");
  }

  if (userText.includes("comfort")) {
    conditions.push("moods LIKE '%comfort%'");
    reasonParts.push("comfort food");
  }

  if (userText.includes("spicy")) {
    conditions.push("tags LIKE '%spicy%'");
    reasonParts.push("spicy food");
  }

  if (currentHour >= 6 && currentHour <= 11) {
    conditions.push("moods LIKE '%breakfast%'");
  }

  if (currentHour >= 22 || currentHour <= 3) {
    conditions.push("moods LIKE '%late-night%'");
  }

  let sql = "SELECT * FROM restaurants";
  if (conditions.length > 0) {
    sql += " WHERE " + conditions.join(" OR ");
  }
  sql += " ORDER BY rating DESC, review_count DESC LIMIT 4";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }

    // fallback
    if (results.length === 0) {
      return db.query(
        "SELECT * FROM restaurants ORDER BY rating DESC LIMIT 3",
        (err, fallback) => {
          if (err) {
            return res.status(500).json({ message: err.message });
          }

          const formatted = fallback.map(formatRestaurant);

          res.json({
            message: "These are some top-rated places students love ❤️",
            restaurants: formatted,
          });
        }
      );
    }

    const formatted = results.map(formatRestaurant);

    res.json({
      message: `Recommended because you wanted ${reasonParts.join(" and ")}`,
      restaurants: formatted,
    });
  });
});

/* 🔹 helper */
function formatRestaurant(r) {
  return {
    id: r.id,
    name: r.name,
    cuisine: r.cuisine,
    priceRange: r.price_range,
    rating: Number(r.rating),
    reviewCount: r.review_count,
    location: r.location,
    distance: r.distance,
    description: r.description,
    specialties: r.specialties,
    moods: r.moods,
    image: r.image,
    isOpen: Boolean(r.is_open),
    openingHours: r.opening_hours,
    tags: r.tags,
  };
}

app.get("/surprise", (req, res) => {
  const sql = `
    SELECT * FROM restaurants
    ORDER BY RAND()
    LIMIT 1
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results[0]);
  });
});
app.get("/restaurants", (req, res) => {
  db.query("SELECT * FROM restaurants", (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    const formatted = results.map(r => ({
  id: r.id,
  name: r.name,
  cuisine: r.cuisine,
  priceRange: r.price_range,
  rating: Number(r.rating),
  reviewCount: r.review_count,
  location: r.location,
  distance: r.distance,
  description: r.description,
  specialties: r.specialties,
  moods: r.moods,
  image: r.image,
  isOpen: Boolean(r.is_open),
  openingHours: r.opening_hours,
  tags: r.tags
}));

res.json(formatted);
  });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});

