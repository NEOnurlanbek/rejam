console.log("Loyhani boshlanishi");
const express = require("express");
const app = express();
// MongoDB chaqirish
const db = require("./server").db();
const mongodb = require("mongodb");

// 1 kirish kodlari
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// 2 sessionga bogliqlar
// 3 views code
app.set("views", "views");
app.set("view engine", "ejs");
// 4 routing code
/** ------------------ CREATE datani Db ga yozish ---------------- */
app.post("/create-item", (req, res) => {
  console.log("user create-itemga keldi");
  const new_rejam = req.body.rejam;
  db.collection("plans").insertOne({ rejam: new_rejam }, (err, data) => {
    if (err) return res.status(500).json({ error: "DB error" });
    res.json({ _id: data.insertedId, rejam: new_rejam });
  });
});
/** ----------------------- DELETE datani ochirsh----------------- */
app.post("/delete-item", (req, res) => {
  const id = req.body.id;
  db.collection("plans").deleteOne(
    { _id: new mongodb.ObjectId(id) },
    function (err, data) {
      res.json({ state: "succcess" });
    }
  );
});
/**-------------- EDIT datani ozgartirish ------------------------ */
app.post("/edit-item", (req, res) => {
  const data = req.body;
  console.log(data);
  db.collection("plans").findOneAndUpdate(
    { _id: new mongodb.ObjectId(data.id) },
    { $set: { rejam: data.new_input } },
    function (err, data) {
      res.json({ state: "success" });
    }
  );
});
/** ----------------------Hamma malumotni ochirish --------------- */
app.post("/delete-all", (req, res) => {
  if (req.body.delete_all) {
    db.collection("plans").deleteMany(function () {
      res.json({ state: "hamma rejalar ochirildi" });
    });
  }
});
/** -------------------------------------------------------------- */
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
