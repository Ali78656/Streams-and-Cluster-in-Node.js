const express = require("express");
const fs = require("fs");
const status = require("express-status-monitor");
const zlib = require("zlib");



const app = express();
const PORT = process.env.PORT || 7000;


app.use(status());


fs.createReadStream("./sample.txt")
  .pipe(zlib.createGzip())
  .pipe(fs.createWriteStream("./sample.txt.gz")); 

app.get("/", (req, res) => {  
  const stream = fs.createReadStream("./sample.txt", "utf8");
  stream.on("data", (chunk) => res.write(chunk));
  stream.on("end", () => res.end());
});




// Cluster setup
  // app.get("/", (req, res) => {
  //   return res.json({
  //     message: `Hello from the main server process ${process.pid}`,})
  // });

  
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
