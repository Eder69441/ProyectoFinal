require('dotenv').config()

const express = require('express')
const morgan = require('morgan')
const helmet = require('helmet')
const cors = require('cors')
const rateLimit= require('express-rate-limit')

const app = express()

const PORT = process.env.PORT || 3000

const limiter = rateLimit({
    windowsMs: 15 * 60 * 1000,
    max: 100,
    message: "Has superado el límite de solicitudes. Por favor, inténtalo de nuevo más tarde",
})

const peliculasRouter = require('./routes/peliculas')
const authRouter = require('./routes/auth')

app.use(express.json())
app.use(morgan('dev'))
app.use(helmet())
app.use(limiter)
app.use(cors({
    
    methods: ['GET', 'POST', 'PUT', 'DELETE']
}))

app.use('/', peliculasRouter)
app.use('/', authRouter)

app.listen(PORT, () => {
    console.log('Servidor corriendo en http://localhost:' + PORT)
})



