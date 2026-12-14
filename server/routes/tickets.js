const express = require("express");
const db = require("../database");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

const router = express.Router();

router.get("/", (req, res) => {
	try {
		const rows = db.prepare("SELECT * FROM tickets").all();

		// Destructuring the data som vi fikk fra db
		const tickets = rows.map((data) => ({
			ticketId: String(data.id),
			created: data.created,
			fag: data.fag,
			epost: data.epost,
			sentBy: data.sent_by,
			statusInfo: data.status,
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

router.get("/:id", (req, res) => {
	try {
		const idPage = db
			.prepare("SELECT * FROM tickets WHERE id = ?")
			.get(req.params.id);

		if (!idPage) {
			return res
				.status(404)
				.json({ error: "Ticket not found" });
		}

		const ticket = {
			ticketId: String(idPage.id),
			created: idPage.created,
			fag: idPage.fag,
			epost: idPage.epost,
			sentBy: idPage.sent_by,
			statusInfo: idPage.status,
			forum: {
				topic: idPage.topic,
				emergency: idPage.emergency,
				desc: idPage.description,
				bilde: [idPage.image]
			}
		};

		return res.status(200).json({ ticket });
	} catch (err) {
		console.error("Failed to load ticket:", err);
		return res.status(500).json({ error: "Server Error" });
	}
});

router.post("/", upload.array("bilde"), (req, res) => {
	try {
		const {
			// dette er variabler basert på taggen name på select. vi henter de inn her. se linje 31 f.eks inne på forum
			navn,
			fag,
			epost,
			tema,
			hastighet,
			beskrivelse
		} = req.body;

		const image = (req.files ?? [])
			.filter((images) => images.size > 0)
			.map((images) => images.originalname)
			.join(", ");

		//re-assigner de til backend
		const sentBy = navn?.trim();
		const topic = tema;
		const emergency = hastighet;
		const desc = beskrivelse?.trim();
		const created = new Date().toLocaleString("en-GB", {
			timeZone: "Europe/Helsinki",
			day: "2-digit",
			month: "2-digit",
			year: "2-digit",
			hour: "2-digit",
			minute: "2-digit"
		});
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
		INSERT INTO tickets (created, fag, sent_by, epost, status, topic, emergency, description, image)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ? )
		`);

		insert.run(
			created,
			fag,
			sentBy,
			epost,
			"Ikke Åpnet",
			topic,
			emergency,
			desc,
			image ?? null
		);

		return res
			.status(201)
			.json({ message: "ticket created" });
	} catch (err) {
		console.error("Failed to create ticket:", err);
		return res.status(500).json({ error: "Server Error" });
	}
});

router.patch("/:id", (req, res) => {
	const { status } = req.body;
	const allowed = [
		"Ikke Åpnet",
		"Opened",
		"Working On",
		"Finished",
		"Dropped"
	];

	if (!allowed.includes(status)) {
		return res
			.status(400)
			.json({ error: "invalid status" });
	}

	const newStatus = db
		.prepare("UPDATE tickets SET status = ? WHERE id = ?")
		.run(status, req.params.id);

	if (newStatus.changes === 0) {
		return res
			.status(404)
			.json({ error: "ticket not found" });
	}
	return res
		.status(200)
		.json({ ticketId: req.params.id, statusInfo: status });
});

module.exports = router;
