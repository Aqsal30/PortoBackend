require("dotenv").config();
// server.js
const app = require("./api/app");

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});