const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString =
  "mongodb+srv://NEO:Ruqo77HUuqKvySrz@neo.decd3sr.mongodb.net/Rejam";

mongodb.connect(
  connectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) {
      console.log("Erorr connection MongoDB");
    } else {
      console.log("succesfuly connection MongoDB");
      module.exports = client;
      const app = require("./app");
      const server = http.createServer(app);
      let PORT = 9000;
      server.listen(PORT, function () {
        console.log(
          `The server is running succersfully on port: ${PORT}, http://localhost:${PORT}`
        );
      });
    }
  }
);
