
const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  db.all("SELECT * FROM notes", [], (err, rows) => {
    res.json(rows);
  });
});

router.post("/", (req, res) => {
  const { title, content } = req.body;
  db.run(
    "INSERT INTO notes (title, content) VALUES (?, ?)",
    [title, content],
    function () {
      res.json({ id: this.lastID });
    }
  );
});

router.put("/:id", (req, res) => {
  const { title, content } = req.body;
  db.run(
    "UPDATE notes SET title=?, content=? WHERE id=?",
    [title, content, req.params.id],
    () => res.sendStatus(200)
  );
});

router.delete("/:id", (req, res) => {
  db.run("DELETE FROM notes WHERE id=?", [req.params.id], () =>
    res.sendStatus(200)
  );
});

module.exports = router;
