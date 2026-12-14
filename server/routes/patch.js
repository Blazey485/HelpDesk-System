const express = require("express");
const db = require("../database");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

const patchJs = express.Router();

patchJs.patch("/:id", (req, res) => {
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
module.exports = patchJs;
