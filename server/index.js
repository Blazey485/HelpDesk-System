const db = require("./database");

const express = require("express");
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const PORT = 8080;

app.get("/api", (req, res) => {
	try {
		const rows = db.prepare("SELECT * FROM tickets").all();

		// Destructuring the data.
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

		// Error handle
		return res.status(200).json({ tickets });
	} catch (err) {
		console.error("Failed to load tickets:", err);
		return res.status(500).json({ error: "Server Error" });
	}
});

app.post("/api", (req, res) => {
	try {
		const {

			// dette er variabler basert på taggen name på select. vi henter de inn her. se linje 31 f.eks
			navn,
			fag,
			epost,
			tema,
			hastighet,
			beskrivelse,
			bilde
		} = req.body;

		//re-assigner de til backend 
		const sentBy = navn?.trim();
		const topic = tema;
		const emergency = hastighet;
		const desc = beskrivelse?.trim();
		const created = new Date().toISOString();

		if (
			!fag ||
			!sentBy ||
			!epost ||
			!topic ||
			!emergency ||
			!desc
		) {
			return res.status(400).json({
				error:
					"Missing required fields: navn, fag, epost, tema, hastighet, beskrivelse"
			});
		}

		const insert = db.prepare(`
			INSERT INTO tickets (created, fag, sent_by, epost, topic, emergency, description, image)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?)
		`);

		insert.run(
			created,
			fag,
			sentBy,
			epost,
			topic,
			emergency,
			desc,
			bilde ?? null
		);

		return res.redirect(303, "http://localhost:5173/");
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