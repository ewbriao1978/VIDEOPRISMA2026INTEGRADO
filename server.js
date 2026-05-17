const express = require('express');
const dotenv = require('dotenv');
const app = express();

const funcRoutes = require('./routes/funcRoutes');
// le o .env e carrega as variáveis de ambiente para process.env
dotenv.config();
app.use(express.json());

app.use(funcRoutes);


app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});