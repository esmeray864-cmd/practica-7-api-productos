const express = require('express')
const app = express()

app.use(express.json())

const productos = [
    {
        id: 1,
        nombre: 'Teclado inalambrico',
        descripcion: 'Teclado 101 teclas idioma ingles',
        precio: 1500.00
    },
    {
        id: 2,
        nombre: 'Mouse inalambrico',
        descripcion: 'Mouse optico inalambrico.',
        precio: 600.00
    },
    {
        id: 3,
        nombre: 'Monitor 23.5 pulgadas full hd',
        descripcion: 'Monitor Full HD panel IPS',
        precio: 6500.00
    }
]

// GET - Listar todos los productos
app.get('/productos', (req, res) => {
    res.json(productos)
})

// GET - Obtener un producto por id
app.get('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const producto = productos.find(p => p.id === id)

    if (!producto) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    res.json(producto)
})


// ============================================================
// PRÁCTICA 6: Completa los siguientes métodos de la API
// ============================================================

// TODO: POST /productos - Crear nuevo producto


app.post('/productos', (req, res) => {
    const { nombre, descripcion, precio } = req.body

    // Validar que todos los campos sean obligatorios
    if (
        nombre === undefined || nombre === '' ||
        descripcion === undefined || descripcion === '' ||
        precio === undefined || precio === ''
    ) {
        return res.status(400).json({
            mensaje: 'El nombre, la descripcion y el precio son obligatorios'
        })
    }

    // Generar un ID nuevo y único
    const nuevoId = Math.max(...productos.map(p => p.id)) + 1

    // Crear el nuevo producto
    const nuevoProducto = {
        id: nuevoId,
        nombre,
        descripcion,
        precio: parseFloat(precio)
    }

    // Agregar el producto al arreglo
    productos.push(nuevoProducto)

    // Responder con código 201
    res.status(201).json(nuevoProducto)
})


// TODO: PUT /productos/:id - Actualizar producto


app.put('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id)

    // Buscar la posición del producto
    const indice = productos.findIndex(p => p.id === id)

    // Comprobar si existe
    if (indice === -1) {
        return res.status(404).json({
            mensaje: 'Producto no encontrado'
        })
    }

    const { nombre, descripcion, precio } = req.body

    // Validar los campos obligatorios
    if (
        nombre === undefined || nombre === '' ||
        descripcion === undefined || descripcion === '' ||
        precio === undefined || precio === ''
    ) {
        return res.status(400).json({
            mensaje: 'El nombre, la descripcion y el precio son obligatorios'
        })
    }

    // Actualizar el producto conservando su ID
    productos[indice] = {
        id: id,
        nombre,
        descripcion,
        precio: parseFloat(precio)
    }

    // Responder con el producto actualizado
    res.status(200).json(productos[indice])
})

// TODO: DELETE /productos/:id - Eliminar producto


app.delete('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id)

    // Buscar la posición del producto
    const indice = productos.findIndex(p => p.id === id)

    // Comprobar si existe
    if (indice === -1) {
        return res.status(404).json({
            mensaje: 'Producto no encontrado'
        })
    }

    // Guardar los datos del producto eliminado
    const productoEliminado = productos[indice]

    // Eliminar el producto del arreglo
    productos.splice(indice, 1)

    // Responder con la confirmación
    res.status(200).json({
        mensaje: 'Producto eliminado',
        producto: productoEliminado
    })
})


app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000')
})
