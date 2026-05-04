require('dotenv').config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const { MongoStore } = require('connect-mongo');
const flash = require('connect-flash');

const app = express();
const MONGOURI = process.env.MONGO_URI
const PORTA = process.env.PORT
const routes = require('./routes');
const helmet = require('helmet');
const csrf = require('csurf');
const { meuMiddleware, checkCsrfError, csrfMiddleware } = require('./src/middlewares/middleware');

app.use(helmet());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.resolve(__dirname, 'public')));
const sessionOptions = session({
    secret: 'secret',
    store: MongoStore.create({mongoUrl: MONGOURI}),
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24 * 7,
        httpOnly: true
    }
})
app.use(sessionOptions)
app.use(flash())

app.set('views', path.resolve(__dirname, 'src', 'views'));
app.set('view engine', 'ejs'); // ejs é um renderizador de views
app.use(csrf());

app.use(csrfMiddleware);
app.use(routes);
app.use(meuMiddleware);
app.use(checkCsrfError);

//http://meusite.com/ -> é um GET pedindo para o navegador entregar a página daquela determinada rota

//http://meusite.com/profile/123451?campanha=googleads
//endereco do site / rota / parametro ? parametro de query string
//coisas mais sensíveis vao no corpo da requisição

//Um middleware é uma função no meio do caminho para realizar uma tarefa

app.get('/testes/:idUsuarios/:parametro', (req, res) => {
    console.log(req.params);
    console.log(req.query);
    res.send({"NOME:": req.query.nome, "PARAMS:": req.params }); 
    res.send();
});

async function start() {
    try {
        await mongoose.connect(MONGOURI);
        console.log('MongoDB conectado!')

        app.listen(PORTA, () => {
            console.log("SERVIDOR EXECUTANDO EM: http://localhost:" + PORTA + "/");
        }); //diz para o express responder chamados para a porta 3000
    } catch (error) {
        console.error('Erro ao conectar no MongoDB: ', error);
        process.exit(1);
    }
}

start();