
const express = require("express");
const cors = require("cors");
const notesRoute = require("./routes/notes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/notes", notesRoute);

app.listen(5000, () => console.log("Server running on port 5000"));
