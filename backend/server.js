
const express = require("express");
const { open } = require("sqlite");
const path = require("path");
const sqlite3 = require("sqlite3");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

let db = null;
const dbPath = path.join(__dirname, "data.db");

const connectDB = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });
    
    app.listen(3000, () => console.log("Server running on port 3000"));
  } catch (e) {
    console.error("DB Error:", e.message);
    process.exit(1);
  }
};

connectDB();


app.get("/api/products", async (req, res) => {
  try {
    const search = req.query.search ? `%${req.query.search}%` : "%";
    const category = req.query.category && req.query.category !== "All" ? req.query.category : null;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    let whereClause = `WHERE name LIKE ?`;
    const params = [search];

    if (category) {
      whereClause += ` AND category = ?`;
      params.push(category);
    }

    const countRow = await db.get(`SELECT COUNT(*) as cnt FROM products ${whereClause}`, params);
    const total = countRow ? countRow.cnt : 0;

    const query = `
      SELECT * FROM products
      ${whereClause}
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
    `;
    params.push(limit, offset);
    const products = await db.all(query, params);

    res.json({ total, page, limit, products });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});


app.get("/api/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await db.get(`SELECT * FROM products WHERE id = "${id}"`);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch product" });
  }
});



app.post("/api/enquiries", async (req, res) => {
  try {
    const { product_id, name, email, phone, message } = req.body;
    if (!product_id || !name || !email || !message) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const insert = `
      INSERT INTO enquiries (product_id, name, email, phone, message)
      VALUES (?, ?, ?, ?, ?)
    `;
    const result = await db.run(insert, [product_id, name, email, phone || "", message]);
    res.status(201).json({ message: "Enquiry saved", enquiryId: result.lastID });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save enquiry" });
  }
});



app.get("/api/enquiries", async (req, res) => {
  try {
    const enquiries = await db.all(`
      SELECT e.*, p.name as product_name FROM enquiries e
      LEFT JOIN products p ON e.product_id = p.id
      ORDER BY created_at DESC
    `);
    res.json({ total: enquiries.length, enquiries });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch enquiries" });
  }
});

app.get("/", (req, res) => res.send("API running"));
