const fs=require('fs')
const http = require("http");

http.createServer((req, res) => {
    if(req.url=='/favicon.ico'){
        res.writeHead(204)
        res.end()
        return;
    }


fs.appendFile(
  "log.txt",
  `${new Date()}: New Request recorded\n`,
  (err) => {
    if (err) console.log("error");
  });


    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Content-Type", "text/plain");

    res.end("Welcome dude!!");
}).listen(8000, 'localhost', (err) => {
    if (err) console.log(err);
    console.log("Server is active dude http://localhost:8000");
});
