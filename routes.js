const express = require('express');
const route = express.Router();
const homeController = require('./src/controllers/homeController');
const contactController = require('./src/controllers/contactController');

// Rotas da home
route.get('/', homeController.paginaInicial); //diz qual função chamar quando estiver em determinada rota
route.post('/', homeController.trataPost);

// Rotas de contato
route.get('/contato', contactController.getContacts);

module.exports = route;