const expree=require('express');

const app=express();

app.get("/",(req,res)=>{
  res.send('Welcome');
});
app.get('/home',(req,res)=>{
  res.send('Welcome home');
});
app.get('/search',(req,res)=>{

const data=req.query;

if(!data){
  res.send('search without result')
} else{
  res.send(req.query)
}
});
app.listen(3000,()=>{
  
})
