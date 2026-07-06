
const http = require('http');

const server = http.createServer((req, res)=>{
    console.log('Hello form the server');
    res.writeHead(200, {'content-write':'text/html'});
    res.write('<h1>Hello in the brower</h1>');
    res.end();
    
})

server.listen(3000, ()=>{
    console.log('Server in running 3000 port');
    
})