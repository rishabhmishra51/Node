//js by default async hoti h but we can use settimeout , promises etc for async

// console.log("hello");
// setTimeout(()=>{
// console.log("hello2");
// },5000)

// console.log("hello3");

const fs=require('fs');
// fs.readFile("text/hello.txt","utf-8",(error,data)=>{
//      if(error){
//           return false
//      }
//      console.log(data);
     
// })
const data=fs.readFileSync("text/hello.txt","utf-8")
console.log(data);

console.log("end scripting");


