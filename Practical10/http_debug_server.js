 const http=require('http');
const url=require('url');

http.createServer((req,res)=>{
  const myUrl=url.parse(req.url,true);

  console.log("Request Method:", req.method);
  console.log("Request URL:", req.url);
  console.log("Headers:", req.headers);
  console.log("Query Strings:", myUrl.query);

   res.writeHead(200, { "Content-Type": "text/plain" });
   

  if(req.method === 'GET'){
    res.end('GET Request recieved.')
  } else if(req.method==='POST'){
    res.end('POST method.')
  }else{
    res.end('Other')
  }
}).listen(8000,()=>{
  console.log('http://localhost:8000')
})