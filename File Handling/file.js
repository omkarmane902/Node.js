
const fs = require("fs");

// fs.writeFileSync("demo.txt", "Hello, World!");

fs.writeFile("omkar.txt", "Hello, World!", (err)=>{
    if(err){
        console.log("Error:",err);          
    }
    else{
        console.log("File written successfully!");
    }
});

// const result =  fs.readFileSync("./contact.txt", "utf-8");

// console.log(result);


// const result = fs.readFile("./contact.txt", "utf-8",(err,data)=>{
//     if(err){
//         console.log("Error:",err);
        
//     }
//     else{
//         console.log("Data:",data);
//     }
// })