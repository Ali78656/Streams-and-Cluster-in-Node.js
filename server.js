// For Clustered Node.js server setup




// const cluster = require("cluster");
// const os = require("os");
// const express = require("express");

// const numCPUs = os.cpus().length;
// console.log("Number of CPUs:", numCPUs);

// if (cluster.isPrimary) {
//   // Fork workers.
//   for (let i = 0; i < numCPUs; i++) {
//     cluster.fork();
//   }
// } else {
//   const app = express();
//   const PORT = process.env.PORT || 7000;
  
//   app.get("/", (req, res) => {
//     return res.json({
//       message: `Hello from the main server process ${process.pid}`,
//     });
//   });

//   app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
//   });
// }
