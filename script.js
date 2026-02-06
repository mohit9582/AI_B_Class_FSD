const fs = require('fs');

// fs.writeFile("hello.txt", "hello ji", function(err){
//     if(err) console.error(err);
//     else console.log("done");
// })

// fs.appendFile("hello.txt", "how are you", function(err){
//      if(err) console.error(err);
//      else console.log("done");
//  })

const http = require('http');

const server = http.createServer(function(req, res){
    res.end("hello world");
});
server.listen(3000);