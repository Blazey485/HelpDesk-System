const { DatabaseSync } = require("node:sqlite");

const db = new DatabaseSync("tickets.db");

db.exec(
	`
   CREATE TABLE IF NOT EXISTS tickets (
   id INTEGER PRIMARY KEY AUTOINCREMENT,
   created TEXT NOT NULL,
   fag TEXT NOT NULL,
   sent_by TEXT NOT NULL,
   epost TEXT NOT NULL,
   topic TEXT NOT NULL,
   emergency TEXT NOT NULL,
   description TEXT NOT NULL,
   image TEXT
   )   
`
);

const { ticket } = db
	.prepare("SELECT COUNT(*) AS ticket FROM tickets")
	.get();

if (ticket === 0) {
	const insert = db.prepare(`
    INSERT INTO tickets (created, fag, sent_by, epost, topic, emergency, description, image)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

	insert.run(
		"09:20",
		"Programvare",
		"Blazey",
		"blazey@example.com",
		"Skjerm",
		"medium",
		"GREIA IKKE FUNKA KA BOOM",
		"img.png"
	);
	insert.run(
		"09:20",
		"Maskinvare",
		"Blazey",
		"blazey@example.com",
		"Wifi",
		"medium",
		"GREIA IKKE FUNKA KA BOOM",
		"img.png"
	);
	insert.run(
		"19:20",
		"Nettverk",
		"jason",
		"jason@example.com",
		"Display",
		"medium",
		"GREIA IKKE FUNKA KA BOOM",
		"img.png"
	);
	insert.run(
		"19:20",
		"Support",
		"jason",
		"jason@example.com",
		"Display",
		"medium",
		"GREIA IKKE FUNKA KA BOOM",
		"img.png"
	);
	insert.run(
		"19:20",
		"Annet",
		"jason",
		"jason@example.com",
		"Display",
		"medium",
		"GREIA IKKE FUNKA KA BOOM",
		"img.png"
	);
}

module.exports = db;
