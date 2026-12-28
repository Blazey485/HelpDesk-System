const express = require("express");
const db = require("../database");

const router = express.Router();

function parseImg(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [String(parsed)];
  } catch {
    return String(raw)
      .split(",")
      .map((images) => images.trim())
      .filter(Boolean);
  }
}

router.get("/", (req, res) => {
  try {
    const rows = db.prepare("SELECT * FROM tickets").all();

    // Destructuring the data som vi fikk fra db
    const tickets = rows.map((data) => ({
      ticketId: String(data.id),
      created: data.created,
      fag: data.fag,
      pcNumber: data.pcNum,
      epost: data.epost,
      sentBy: data.sentBy,
      statusInfo: data.status,
      forum: {
        topic: data.topic,
        emergency: data.emergency,
        desc: data.description,
        bilde: parseImg(data.image),
      },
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
    const ticketRow = db
      .prepare("SELECT * FROM tickets WHERE id = ?")
      .get(req.params.id);

    if (!ticketRow) {
      return res.status(404).json({ error: "Ticket not found" });
    }

    const ticket = {
      ticketId: String(ticketRow.id),
      created: ticketRow.created,
      fag: ticketRow.fag,
      pcNumber: ticketRow.pcNum,

      epost: ticketRow.epost,
      sentBy: ticketRow.sentBy,
      statusInfo: ticketRow.status,
      forum: {
        topic: ticketRow.topic,
        emergency: ticketRow.emergency,
        desc: ticketRow.description,
        bilde: parseImg(ticketRow.image),
      },
    };

    return res.status(200).json({ ticket });
  } catch (err) {
    console.error("Failed to load ticket:", err);
    return res.status(500).json({ error: "Server Error" });
  }
});

module.exports = router;
