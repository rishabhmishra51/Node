const http=require('http');
// http.createServer().listen(4800);

http.createServer((req,res)=>{
res.write("this is rishabh ")  ;   
res.end("Hello");
}).listen(4800);