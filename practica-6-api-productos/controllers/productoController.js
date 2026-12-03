
const mongoose = require('mongoose')
const Producto = require('../models/Producto')

// Obtener todos los productos
const obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find()
        res.status(200).json(productos)
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los productos'
        })
    }
}

// Obtener un producto por ID
const obtenerProducto = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                mensaje: 'Id no valido'
            })
        }

        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.status(200).json(producto)
    } catch (error) {
        res.status(400).json({
            mensaje: 'Id no valido'
        })
    }
}

// Crear un producto
const crearProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        if (
            typeof nombre !== 'string' || nombre.trim() === '' ||
            typeof descripcion !== 'string' || descripcion.trim() === '' ||
            precio === undefined || precio === null || precio === '' ||
            !Number.isFinite(Number(precio)) || Number(precio) < 0
        ) {
            return res.status(400).json({
                mensaje: 'El nombre, la descripcion y el precio son obligatorios y el precio no puede ser negativo'
            })
        }

        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio: Number(precio)
        })

        res.status(201).json(nuevoProducto)
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al crear el producto'
        })
    }
}

// Actualizar un producto
const actualizarProducto = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                mensaje: 'Id no valido'
            })
        }

        const { nombre, descripcion, precio } = req.body

        if (
            typeof nombre !== 'string' || nombre.trim() === '' ||
            typeof descripcion !== 'string' || descripcion.trim() === '' ||
            precio === undefined || precio === null || precio === '' ||
            !Number.isFinite(Number(precio)) || Number(precio) < 0
        ) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios y el precio no puede ser negativo'
            })
        }

        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            {
                nombre,
                descripcion,
                precio: Number(precio)
            },
            {
                new: true,
                runValidators: true
            }
        )

        if (!productoActualizado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.status(200).json(productoActualizado)
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al actualizar el producto'
        })
    }
}

// Eliminar un producto
const eliminarProducto = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                mensaje: 'Id no valido'
            })
        }

        const productoEliminado = await Producto.findByIdAndDelete(
            req.params.id
        )

        if (!productoEliminado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.status(200).json({
            mensaje: 'Producto eliminado',
            producto: productoEliminado
        })
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al eliminar el producto'
        })
    }
}

module.exports = {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
}
