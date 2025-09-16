console.log("Loyhani boshlanishi");
const express = require("express");
const app = express();
const http = require("http");

// 1 kirish kodlari 
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended:true}))
// 2 sessionga bogliqlar 
// 3 views code
app.set("views", "views");
app.set("view engine", "ejs");
// 4 routing code
app.get("/", function (req, res) {
    res.end("<h1>Hello World</h1>")
});

const server = http.createServer(app);
let PORT = 9000;
server.listen(PORT, function() {
    console.log(`The server is running succersfully on port: ${PORT}`);
});