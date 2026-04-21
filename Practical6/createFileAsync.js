const fs=require('fs');

fs.writeFile('config.txt','Server port:30000\n',(err)=>{
  if(err) throw err;
  fs.appendFile('config.txt','Database: MangoDB\n',(err)=>{
    if(err) throw err;
    fs.readFile('config.txt','utf8',(err,data)=>{
      if(err) throw err;
      console.log(data);
      fs.copyFile('config.txt','jsn.txt',(err)=>{
        if(err) throw err;
        fs.rename('jsn.txt','ghu.txt',(err)=>{
          if(err) throw err;
          console.log('Backup created');
          fs.unlink('config.txt',(err)=>{
            if(err) throw err;
            console.log('sjdbas');
          })
        })
      })
    })
  })
})