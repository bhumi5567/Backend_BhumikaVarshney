const http=require('http');

http.createServer((req,res)=>{
  res.writeHead(200);

  switch(req.url){

    case "/home":
      res.end("Welcome to Home Page");
      break;

    case "/login":
      res.end("Login page");
      break;
     
    default:
      res.end("Page Not Found");
  }
}).listen(8000,()=>{
  console.log("http://localhost:8000")
})