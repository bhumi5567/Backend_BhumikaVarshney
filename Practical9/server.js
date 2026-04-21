const http=require('http');

const PORT=process.env.PORT || 3000;

http.createServer((req,res)=>{
  res.end(`Server sunning on ${PORT}`)
}).listen(PORT,()=>{
  console.log(`Server started on ${PORT}`)
})