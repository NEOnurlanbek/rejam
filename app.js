console.log("Loyhani boshlanishi");
const express = require("express");
const app = express();

const db = require("./server").db();

// 1 kirish kodlari
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// 2 sessionga bogliqlar
// 3 views code
app.set("views", "views");
app.set("view engine", "ejs");
// 4 routing code
app.post("/create-item", (req, res) => {
  console.log("user create-itemga keldi");
  const new_rejam = req.body.rejam;
  db.collection("plans").insertOne({ rejam: new_rejam }, (err, data) => {
    if (err) return res.status(500).json({ error: "DB error" });
    res.json({ _id: data.insertedId, rejam: new_rejam });
  });
});
app.get("/", function (req, res) {
  console.log("user / ga keldi ");
  db.collection("plans")
    .find()
    .toArray((err, data) => {
      if (err) {
        console.log(err);
        res.end("somting vent vrong");
      } else {
        res.render("rejam", { items: data });
      }
    });
});

module.exports = app;
