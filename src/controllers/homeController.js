//const HomeModel = require('../models/HomeModel');

//HomeModel.create({
//    titulo: 'Título',
//    descricao: 'Descricao'
//})
//    .then(dados => console.log(dados))
//    .catch(error => console.log(e));

//HomeModel.find().then(dados => console.log(dados));

exports.paginaInicial = (req, res) => { //diz como o app vai se comportar na rota raiz, vai executar uma função com requisição e resposta como parâmetros.
    //res.render('index', {//res é o objeto que vai ser usado para enviar a resposta ao cliente
    //    titulo: 'Este é o título',
    //    numeros: [0,1,2,3,4,5,6,7,8,9]
    //});
    res.render('index')
    //console.log(req.flash('error'), req.flash('success'), req.flash('info')); //a mensagem some assim que for acessada
    return
};

exports.trataPost = (req, res) => {
    console.log(req.body);
    res.send(`nome: ${req.body.nome}`);
}