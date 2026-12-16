console.log("Server is running...");
const express = require("express");
const app = express();
const mongodb = require("mongodb");
// const path = require("path");
//MongoDB chaqirish
const db = require("./server").db();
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
  console.log("user entered /create-item");
  console.log(req.body);
  //console.log(req);
  //res.end("Success");
  const new_reja = req.body.reja;
  db.collection("plans").insertOne({ reja: new_reja }, (err, data) => {
    console.log(data.ops);
    res.json(data.ops[0]);
  });
});
app.post("/delete-item", (req, res) => {
  const id = req.body.id;
  db.collection("plans").deleteOne(
    { _id: new mongodb.ObjectId(id) },
    function (err, data) {
      res.json({ state: "success" });
    },
  );
});
app.post("/edit-item", (req, res) => {
  const data = req.body;
  console.log(data);
  db.collection("plans").findOneAndUpdate(
    { _id: new mongodb.ObjectId(data.id) },
    { $set: { reja: data.new_input } },
    function (err, date) {
      res.json({ state: "success" });
    },
  );
  //res.end("done");
});
app.post("/delete-all", (req, res) => {
  if (req.body.delete_all) {
    db.collection("plans").deleteMany(function () {
      res.json({ state: "hamma rejalar ochirildi!" });
    });
  }
});
app.get("/", function (req, res) {
  console.log("user entered /");
  db.collection("plans")
    .find()
    .toArray((err, data) => {
      if (err) {
        console.log(err);
        res.end("Something went wrong!");
      } else {
        console.log(data);
        res.render("reja", { items: data }); //
      }
    });
});
module.exports = app; 
