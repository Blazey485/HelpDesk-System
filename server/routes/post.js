const express = require("express");
const db = require("../database");
const postJs = express.Router();

const multer = require("multer");

const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `image-${file.originalname}${ext}`);
  },
});

const upload = multer({
  storage: storage,
  // limits: { fileSize: 6144 * 6144 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("venligst bare legge inn bilder som er støttet."));
    }
  },
});

postJs.post("/", upload.array("bilde", 5), (req, res) => {
  try {
    const {
      // dette er variabler basert på taggen name på select. vi henter de inn her. se linje 31 f.eks inne på forum
      navn,
      fag,
      epost,
      pcId,
      tema,
      hastighet,
      beskrivelse,
    } = req.body;

    const fileNames = (req.files ?? [])
      .filter((images) => images.size > 0)
      .map((images) => images.filename);
    const imageJSON = JSON.stringify(fileNames);

    //re-assigner de til backend
    const sentBy = navn?.trim();
    const topic = tema;
    const emergency = hastighet;
    const pcNumber = pcId;
    const desc = beskrivelse?.trim();
    const created = new Date().toLocaleString("en-GB", {
      timeZone: "Europe/Oslo",
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
    if (!fag || !sentBy || !epost || !topic || !emergency || !desc) {
      return res.status(400).json({
        error:
          "Missing required fields: navn, fag, epost, tema, hastighet, beskrivelse",
      });
    }

    //names you defined inside the database.js
    const insert = db.prepare(`
		INSERT INTO tickets (created, fag, sentBy, epost,	pcNum, status, topic, emergency, description, image)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?,? )
		`);

    //names you have defined here in post.js
    insert.run(
      created,
      fag,
      sentBy,
      epost,
      pcNumber,
      "Ikke Åpnet",
      topic,
      emergency,
      desc,
      imageJSON ?? null,
    );

    return res.status(201).json({ message: "ticket created" });
  } catch (err) {
    console.error("Failed to create ticket:", err);
    return res.status(500).json({ error: "Server Error" });
  }
});
module.exports = postJs;
