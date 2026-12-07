console.log("Server is running...");
const express = require("express");
const app = express();
const http = require("http");
const path = require("path");

// 1 Kirish code
app.use(express.static("public"));
//app.use(express.static(path.join(__dirname, "public")));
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
    //console.log(req);
    res.json({ test: "Success" });
});
app.get("/", function (req, res) {
  res.render("rejalar");
});

const server = http.createServer(app);
let PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}, http://localhost:${PORT}`);
});
