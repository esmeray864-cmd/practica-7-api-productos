
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')

const app = express()

// Middleware para recibir datos JSON
app.use(express.json())

// Rutas de la aplicación
app.use('/productos', require('./routes/productoRoutes'))
app.use('/auth', require('./routes/authRoutes'))

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado correctamente a MongoDB')

        app.listen(process.env.PORT || 3000, () => {
            console.log(`Servidor corriendo en http://localhost:${process.env.PORT || 3000}`)
        })
    })
    .catch(error => {
        console.error('Error al conectar con MongoDB:', error.message)
    })
