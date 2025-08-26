const http = require('http');
const arg = process.argv;
const port = arg[2];

http.createServer((req, resp) => {
  resp.write("taking port no from cli ");
  resp.end();
}).listen(port);
