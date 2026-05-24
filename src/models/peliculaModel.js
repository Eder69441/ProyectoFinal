const db = require('../db')

// Obtener los pelicula.
const obtenerPelicula = (callback) => {
    const sql = 'SELECT * FROM peliculas'

    db.query(sql, callback)

}

//Crear pelicula
const crearPelicula =  (pelicula, callback) => {
    const sql = 'INSERT INTO peliculas(titulo, director, anio, genero) VALUES (?, ?, ?, ?)'

    db.query(sql, 
        [   pelicula.titulo,
            pelicula.director, 
            pelicula.anio, 
            pelicula.genero],
            callback
        )
}

//Actualizar pelicula
const actualizarPelicula = async  (id, pelicula, callback) => {
    const sql = 'UPDATE peliculas SET titulo = ?, director = ?, anio = ?, genero = ? WHERE id = ?'

    db.query(sql,
        [
            pelicula.titulo, 
            pelicula.director,
            pelicula.anio, 
            pelicula.genero, 
            id],
        callback
    )


}

//Eliminar pelicula
const eliminarPelicula = async (id) => {
    const sql = 'DELETE FROM peliculas WHERE id = ?'

    db.query(sql, [id], callback)

    return resultado
}

module.exports = {
    obtenerPelicula,
    crearPelicula,
    actualizarPelicula,
    eliminarPelicula
}