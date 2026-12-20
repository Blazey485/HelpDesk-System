const express = require("express");
const app = express();
const PORT = 8080;

const cors = require("cors");

const path = require("node:path");
app.use(
	"/uploads",
	express.static(path.join(__dirname, "uploads"))
);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", require("./routes/get"));
app.use("/api", require("./routes/post"));
app.use("/api", require("./routes/patch"));

app.use((err, req, res, next) => {
	if (err?.code === "LIMIT_UNEXPECTED_FILE") {
		return res.status(400).json({ error: "Maks 5 bilder" });
	}
	next(err);
});

app.listen(PORT, () => {
	console.log(
		`Server listening on http://localhost:${PORT}`
	);
});
