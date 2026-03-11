import express from 'express';

//Rotas

const app = express();

app.get("/", function(req, res){
    res.send("<h1>Olá, bem vindo ao Meu site!</h1>");
});

app.get("/sobre{/:idade}", function(req, res){
    var idade = req.params.idade;

    if(!idade){
        idade = 21;
    }
    // mostra 21 ou a idade informada na URL
    res.send("<h1>Sou Guilherme, tenho " + idade + " anos, sou estudante de Ciencia da Computação e estou aprendendo NodeJS!</h1>");
});

app.get("/canal/youtube", function(req, res){
    //query params, está em desuso.
    var canal = req.query["canal"];

    if(!canal){
        res.send("Nenhum canal fornecido!");
    }else{
        res.send("Bem vindo ao canal " + canal +"!!");
    }

});
''
app.get("/ola/:nome/:empresa", function(req, res){
    var nome = req.params.nome;
    var empresa = req.params.empresa;

    res.send("<h1>Oi " + nome + " da empresa " + empresa + "!</h1>");
});


app.listen(4000 ,function(error){
    if(error){
        console.log("ocorreu um erro ao iniciar o servidor!");
    }else{
        console.log('Servidor rodando com Express!');
        console.log('Acesse: http://localhost:4000');
    }
})