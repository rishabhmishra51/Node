const http=require('http');

http.createServer((req,resp)=>{
     resp.setHeader("Content-Type","text/html")
     resp.write("<h2>Hello shambhu Sharan Mishra</h2>")
resp.end()
}).listen(4800);