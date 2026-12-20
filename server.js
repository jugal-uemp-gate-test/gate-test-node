const express = require("express");
const { exec } = require("child_process");
const app = express();
app.get("/run", (req, res) => { exec("ls " + req.query.dir, (e, out) => res.send(out)); });
app.listen(3000);
