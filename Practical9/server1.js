const http=require('http');

http.createServer((req,res)=>{
  res.write("Serever running");
  res.end();
}).listen(5000,()=>{
  console.log("http://localhost:5000")
})