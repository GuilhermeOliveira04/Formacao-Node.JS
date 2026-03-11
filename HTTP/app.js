import http from 'http';

http.createServer(function(req, res){
    res.end("<h1>Bem vindo ao meu Site!</h1><h4>Desenvolvido por Guilherme Oliveira</h4>");
}).listen(8181);
console.log('Server running at http://localhost:8181/');