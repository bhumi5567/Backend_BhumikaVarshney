const fs=require('fs');

fs.writeFileSync("config.txt",'Server port: 3000\n');

fs.appendFileSync('config.txt','Envi: jnv\n')
fs.appendFileSync('config.txt','Database: MangoDB\n')

const data=fs.readFileSync('config.txt','utf8');
console.log(data);

fs.copyFileSync('config.txt','config_backup.txt');

fs.renameSync('config_backup.txt','backup_config.txt');
console.log('Backup created')

fs.unlinkSync('config.txt')
console.log('Original config file deleted')


