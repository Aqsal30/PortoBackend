const express = require('express')
const cors = require('cors')
const app = express()

app.use(express.json());
app.use(cors())

const baseapi = require('./routes/baseapi')
const menuapi = require('./routes/menu')
const orderapi = require('./routes/order')

app.get('/', (req, res) => {
  res.status(200).json({
    data: "ini data",
    message: "ini pesan"
  })
})

app.use('/base', baseapi)
app.use('/menu', menuapi)
app.use('/order', orderapi)
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({
        message: "Internal Server Error"
    });
});
module.exports = app;