const express = require('express')
const cors = require('cors')
const app = express()

app.use(express.json());
app.use(cors())

const menuapi = require('./routes/menu')
const orderapi = require('./routes/order')

app.get('/', (req, res) => {
  res.status(200).json({
    success:true,
    message: "API is Ready"
  });
});

app.use('/menu', menuapi)
app.use('/order', orderapi)
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({
        message: "Internal Server Error"
    });
});
module.exports = app;