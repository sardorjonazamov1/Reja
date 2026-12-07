console.log("Server is running...");
const express = require("express");
const app = express();

// const path = require("path");
//MongoDB chaqirish
const db = require("./server").db();
/* mongodb+srv://sardorjonazamov3101_db_user:SardorjonAzamov31Khusan01Ugli@cluster0.no3qui1.mongodb.net/Reja
 */
// 1 Kirish code
//app.use(express.static(path.join(__dirname, "public")));
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2 Session code

//BSSR Back-end Server-Side Rendering > view yasashning traditional usuli.
// 3 Views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4 Routes code
/* app.get("/hello", function(req, res) {
  res.end(`<h1>Hello World</h1>`);
});
app.get("/gift", function(req, res) {
  res.end(`<h1>You are on the Gift page</h1>`);
});
 */
app.post("/create-item", (req, res) => {
  console.log(req.body);
  /* //console.log(req);
    res.end("Success"); */
  const new_reja = req.body.reja;
  db.collection("plans").insertOne({ reja: new_reja }, (err, data) => {
    if (err) {
      console.log(err);
      res.end("Something went wrong");
    } else {
      console.log(data);
      res.end("Successfully added!");
    }
  });
});

app.get("/", function (req, res) {
  db.collection("plans")
    .find()
    .toArray((err, data) => {
      if (err) {
        console.log(err);
        res.end("Something went wrong!");
      } else {
        console.log(data);
        res.render("reja", { items: data });
      }
    });
});
module.exports = app;