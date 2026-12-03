
const jwt = require('jsonwebtoken')

const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization

    // Verificar que exista el encabezado Bearer
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'Token no proporcionado'
        })
    }

    // Extraer el token
    const token = encabezado.split(' ')[1]

    try {
        // Verificar el token
        const datosUsuario = jwt.verify(
            token,
            process.env.JWT_SECRET
        )

        req.usuario = datosUsuario

        // Continuar con la siguiente función
        next()

    } catch (error) {
        return res.status(401).json({
            mensaje: 'Token invalido o expirado'
        })
    }
}

module.exports = verificarToken
