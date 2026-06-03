const express = require("express");
const fs = require("fs");
const app = express();
const zlib = require("zlib");
const statusMonitor = require("express-status-monitor");
const PORT = 8000;

app.use(statusMonitor());

fs.createReadStream("./sample.txt").pipe(zlib.createGzip().pipe(fs.createWriteStream("./sample.zip")));

app.get("/", (req, res) => {
//     fs.readFile("./sample.txt", (err, data) => {
//     res.end(data);
//   });
const readStream = fs.createReadStream("./sample.txt", "utf-8");
readStream.on("data", (chunk) => res.write(chunk));
readStream.on("end", () => res.end());
});

app.listen(PORT, () =>
    console.log('Server Started at http://localhost:${PORT}'));