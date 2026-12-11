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
  if(res.headersSent) {
    return next(err);
  }
  console.error(err);

  if(err.code === 'LIMIT_FILE_SIZE'){
    return res.status(413).json({
      success: false,
      message: 'uploaded file is too large'
    });
  }

  const statusCode = Number.isInteger(err.statusCode)? err.statusCode :
                     Number.isInteger(err.status) ? err.status :
                     500;
  
  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 ? 'internal server error'
                               : err.message
  });
  
});
module.exports = app;