const  http = require("http");

const fs = require("fs");

const server = http.createServer((req ,res)=>{

let log = `${Date.now()}: New reqest come from client\n`;

fs.appendFile("log.txt",log,(error,result)=>{

 res.end("hello from server.....")
  })
})

PORT = 8080
server.listen(PORT,()=>{

    console.log(`server is running on ${PORT}`);
    
})