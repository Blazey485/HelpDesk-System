const db = require("./database");

const express = require("express");
const app = express();
app.use(express.json());
const PORT = 8080;

app.get("/api", (req, res) => {
	try {
		const rows = db.prepare("SELECT * FROM tickets").all();

		//destructureing the data.
		const tickets = rows.map((data) => ({
			ticketId: String(data.id),
			created: data.created,
			fag: data.fag,
			epost: data.epost,
			sentBy: data.sent_by,
			forum: {
				topic: data.topic,
				emergency: data.emergency,
				desc: data.description,
				bilde: data.image
			}
		}));

		//error handle
		return res.status(200).json({ tickets });
	} catch (err) {
		console.error("Failed to load tickets:", err);
		return res.status(500).json({ error: " Server Error" });
	}
});

app.post("/api", (req, res) => {
	try {
		const {
			created,
			fag,
			sentBy,
			epost,
			topic,
			emergency,
			desc,
			bilde
		} = req.body;

		if (
			!created ||
			!fag ||
			!sentBy ||
			!epost ||
			!topic ||
			!emergency ||
			!desc
		) {
			return res.status(400).json({
				error:
					"Missing required fields: created, fag, sentBy, epost, topic, emergency, desc"
			});
		}

		const insert = db.prepare(`
			INSERT INTO tickets (created, fag, sent_by, epost, topic, emergency, description, image)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?)
		`);

		const result = insert.run(
			created,
			fag,
			sentBy,
			epost,
			topic,
			emergency,
			desc,
			bilde ?? null
		);

		return res.status(201).json({
			message: "Ticket created",
			ticketId: String(result.lastInsertRowid)
		});
	} catch (err) {
		console.error("Failed to create ticket:", err);
		return res.status(500).json({ error: "Server Error" });
	}
});

app.listen(PORT, () => {
	console.log(
		`Server listening on http://localhost:${PORT}`
	);
});
