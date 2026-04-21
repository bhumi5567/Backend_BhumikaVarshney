const http=require('http');

http.createServer((req,res)=>{
  res.end("Server running");
}).listen(5000,()=>{
  console.log("http://localhost:5000")
})