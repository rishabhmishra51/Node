const http = require('http');

const userData=[
     {
          name:"Rishabh",
          age:22,
          add:"Gzb"
     },
      {
          name:"Nikesh",
          age:21,
          add:"rdp"
     },
      {
          name:"vivek",
          age:21,
          add:"alg"
     },
      {
          name:"Raju",
          age:22,
          add:"lck"
     }
]

http.createServer((req,resp)=>{
     resp.setHeader("Content-Type",'application/json')
    resp.write(JSON.stringify(userData))
     resp.end();
}).listen(6100)