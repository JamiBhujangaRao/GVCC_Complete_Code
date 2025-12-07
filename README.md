Product Showcase + Enquiry App

Full-Stack Project — React + Node.js + SQL

This is small full stack application where user can view list of products, click to see details, and send enquiry about product. Backend is build with Node.js + Express + SQLite and frontend is made using React. UI is simple, responsive enough and working smooth for basic product browsing.

View all products in card UI

Search products by name

Filter by category

Pagination support

Click product → open details page

Enquiry form (name,email,message mandatory)

Form validation done in frontend

Enquiry gets stored in DB successfully

GET all enquiries

GET enquiry by ID

Check who messaged and for which product

Future improvement maybe add login/admin panel UI

Project Structure
project/
├── backend/
│ ├── server.js
│ ├── data.db
│ └── app.http
├── frontend/
│ ├── src/
│ │ ├── axios/
│ │ └── components/
│ ├── public/
│ └── index.css
└──README.md

Backend and frontend runs seperate, but communicates though REST api.

How to Run the Project (Step by Step)
Backend Setup
cd backend
npm install

Make sure SQLite installed or no need config since file DB already exist.

Start server:

node server.js/ nodemon server.js

Server runs at:

http://localhost:3000/api

Frontend Setup
cd frontend
npm install
npm run dev

App opens automatically at:

http://localhost:5173/ (or 3000/5174 sometimes depending env)

If backend not running, frontend wont fetch anything so keep both open.

SQL Schema Used
CREATE TABLE products (
id TEXT PRIMARY KEY,
name TEXT NOT NULL,
category TEXT,
short_desc TEXT,
long_desc TEXT,
price DECIMAL(10,2),
image_url TEXT,
created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE enquiries (
id INTEGER PRIMARY KEY AUTOINCREMENT,
product_id TEXT,
name TEXT,
email TEXT,
phone TEXT,
message TEXT,
created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
FOREIGN KEY(product_id) REFERENCES products(id)
);
