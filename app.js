console.log("Loyhani boshlanishi");
const express = require("express");
const app = express();

const db = require("./server").db();

// 1 kirish kodlari 
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended:true}))
// 2 sessionga bogliqlar 
// 3 views code
app.set("views", "views");
app.set("view engine", "ejs");
// 4 routing code
app.post("/create-item", (req, res) => {
    console.log(req.body);
    res.json({test: "succes"});
})
app.get("/", function (req, res) {
    res.render('rejam');
});

module.exports=app;