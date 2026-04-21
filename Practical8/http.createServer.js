const http=require('http');

http.createServer((req,res)=>{
  res.writeHead(200);//OK
  res.write("Server is running successfully.")
  res.end();
}).listen(8000,()=>{
  console.log("http://localhost:8000")
  console.log("Server running on port 8000")
})

