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
  const new_reja = req.body.reja;
  db.collection("plans").insertOne({ rejam: new_reja }, (err, data) => {
    if (err) {
      console.log("Error", err);
      res.end("qanaqadir hatolik yuz berdi ");
    } else {
      res.end("databasega yuklandi");
    }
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
        res.render("rejam",{items: data});
      }
    });
});

module.exports = app;
