const express = require('express');
const bodyParser = require('body-parser');
const configViewEngine = require('./config/viewEngine');
const initWebRoutes = require('./route/web');
const connectDB = require('./config/configdb');
require('dotenv').config();

let app = express();

// config app
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
configViewEngine(app);
initWebRoutes(app);
connectDB();

let port = process.env.PORT || 6969; // tạo tham số port lấy từ .env
// Port === undefined => port = 6969
// chạy server
app.listen(port, () => {
  // callback
  console.log('Backend Nodejs is runing on the port : ' + port);
});

