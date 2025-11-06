const path = require('path');

function configViewEngine(app) {
  app.set('view engine', 'ejs');
  app.set('views', "./src/views");
  app.use(require('express').static("./src/public"));
}

module.exports = configViewEngine;


