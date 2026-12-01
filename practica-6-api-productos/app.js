
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models/Producto')

const app = express()

app.use(express.json())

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

// GET - Listar todos los productos
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find()
        res.status(200).json(productos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
})

// GET - Obtener un producto por ID
app.get('/productos/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }

        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json(producto)

    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})

// POST - Crear un producto
app.post('/productos', async (req, res) => {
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
        res.status(400).json({ mensaje: 'Error al crear el producto' })
    }
})

// PUT - Actualizar un producto
app.put('/productos/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }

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
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json(productoActualizado)

    } catch (error) {
        res.status(400).json({ mensaje: 'Error al actualizar el producto' })
    }
})

// DELETE - Eliminar un producto
app.delete('/productos/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }

        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json({
            mensaje: 'Producto eliminado',
            producto: productoEliminado
        })

    } catch (error) {
        res.status(400).json({ mensaje: 'Error al eliminar el producto' })
    }
})
