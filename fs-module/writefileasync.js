const fs = require("fs");
fs.writeFile("file.txt", "Hello Node", (err) => {
    if (err) console.log(err);
});