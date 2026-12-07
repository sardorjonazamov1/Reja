const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString =
  "mongodb+srv://sardorjonazamov3101_db_user:SardorjonAzamov31Khusan01Ugli@cluster0.no3qui1.mongodb.net/Reja";

mongodb.connect(
  connectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) console.log("Error on connection MongoDB!");
    else {
        console.log("MongoDb connection is Successful!");
       module.exports = client;

      const app = require("./app");
      const server = http.createServer(app);
      let PORT = 3000;

      server.listen(PORT, () => {
        console.log(
          `Server is running on port ${PORT}, http://localhost:${PORT}`,
        );
      });
    }
  },
);
