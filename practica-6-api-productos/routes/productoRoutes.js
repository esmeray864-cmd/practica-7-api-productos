
const express = require('express')
const router = express.Router()

const {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController')

const verificarToken = require('../middlewares/auth')

// Consultar productos (público)
router.get('/', obtenerProductos)
router.get('/:id', obtenerProducto)

// Crear producto (requiere autenticación)
router.post('/', verificarToken, crearProducto)

// Actualizar producto (requiere autenticación)
router.put('/:id', verificarToken, actualizarProducto)

// Eliminar producto (requiere autenticación)
router.delete('/:id', verificarToken, eliminarProducto)

module.exports = router
