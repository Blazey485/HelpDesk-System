const express = require("express");
const app = express();
const PORT = 8080;

const cors = require("cors");
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", require("./routes/tickets"));

app.listen(PORT, () => {
	console.log(
		`Server listening on http://localhost:${PORT}`
	);
});
