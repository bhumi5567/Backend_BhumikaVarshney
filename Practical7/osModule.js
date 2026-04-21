const os=require('os');

console.log("Operating System",os.type());
console.log("Platform",os.platform());
console.log("CPU Architecture",os.arch());
console.log("TotalMemory",os.totalmem());
console.log("Free memory",os.freemem());
console.log("HomeDirectory",os.homedir());