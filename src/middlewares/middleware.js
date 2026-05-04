exports.meuMiddleware = (req, res, next) => {
    req.session.nome = 'A' //Adiciona um objeto no corpo da sessão, pode ser acessado por qualquer middleware na sequência
    console.log('passei no middleware.'); //next executa a próxima função
    //res.local.umaVariavelLocal = 'Valor da variavel local' //Injeta info em todas as rotas por onde esse middleware se aplica
    next();
} 

exports.checkCsrfError = (err, req, res, next) => {
    if(err && 'EBADCSRFTOKEN' === err.code) {
        return res.render('csrfError');
    }
}

exports.csrfMiddleware = (req, res, next) => {
    res.locals.csrfToken = req.csrfToken();
    next();
}