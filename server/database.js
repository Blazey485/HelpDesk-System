const { readFile } = require("node:fs");
const { DatabaseSync } = require("node:sqlite");

const db = new DatabaseSync("tickets.db");

db.exec(
  `
   CREATE TABLE IF NOT EXISTS tickets (
   id INTEGER PRIMARY KEY AUTOINCREMENT,
   created TEXT NOT NULL,
   fag TEXT NOT NULL,
   pcNum NUMBER NOT NULL,
   sentBy TEXT NOT NULL,
   epost TEXT NOT NULL,
   status TEXT NOT NULL,
   topic TEXT NOT NULL,
   emergency TEXT NOT NULL,
   description TEXT NOT NULL,
   image BLOB
   )   
`,
);

const { ticket } = db.prepare("SELECT COUNT(*) AS ticket FROM tickets").get();

if (ticket === 0) {
  const insert = db.prepare(`
    INSERT INTO tickets (created, fag,pcNum, sentBy, epost, status, topic, emergency, description, image)
    VALUES (?, ?,?, ?, ?, ?,?, ?, ?, ? )
  `);
}

module.exports = db;
