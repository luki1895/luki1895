require('dotenv').config();

const express = require('express');
const { Sequelize } = require('sequelize');

const app = express();

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: process.env.DB_DIALECT,
        port: process.env.DB_PORT
    }
);

sequelize.authenticate()
    .then(() => {
        console.log('✅ Conectado a MySQL');
    })
    .catch(err => {
        console.log('❌ Error:', err);
    });

app.get('/', (req, res) => {
    res.send('API funcionando 🚀');
});

app.listen(3000, () => {
    console.log('🚀 Servidor corriendo en http://localhost:3000');
});