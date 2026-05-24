const express = require('express')
const router = express.Router()

const peliculaModel = require('../models/peliculaModel')
const { verificarToken } = require('../middleware/authMiddleware')

//Metodo Get de HTTP
router.get('/peliculas', (req, res) => {

    peliculaModel.obtenerPelicula((error, peliculas) => {
        if(error) {
            return res. status(500).json( {error: 'Error consultando las peliculas'})
        }

        res.json(peliculas)
    })

    

    
})

//Método POST 
router.post('/peliculas', verificarToken,  (req, res) => {

    const pelicula = req.body

    peliculaModel.crearPelicula(pelicula, (error, resultado) => {
        if(error) {
            res.status(500).send({ error: 'Error creando película'})
    }

    else {
        pelicula.id = resultado.insertId

        res.status(201).json(pelicula)

    }

    })
 

})

//Método PUT 
router.put('/peliculas/:id', verificarToken, (req, res) => {

        const id = req.params.id
        const pelicula = req.body

        peliculaModel.actualizarPelicula(
            id, 
            pelicula,
            (error, resultado) => {

                if(error) {
                    return res.status(500).json({ error: 'Error actualizando película'

                    })
                }

                if(resultado.affectedRows === 0) {
                    return res.status(404).json({ error: 'Película no encontrada'})
        }
            res.send('Película actualizada')

    })             

})

//Método DELETE 
router.delete('/peliculas/:id', verificarToken,  (req, res) => {

    const id = req.params.id

    peliculaModel.eliminarPelicula(
        id,
        (error, resultado) => {
            
            if(error) {
                return res.status(500).json({ error: 'Error eliminando película'

                })
            }

            if(resultado.affectedRows === 0) {
                return res.status(404).json({ error: 'Pelicula no encontrada'})
            }

            res.send('Pelicula eliminada')
            
        })       

})


module.exports = router