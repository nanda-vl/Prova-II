import express from 'express'
import initRoutes from './src/routes/routes.js'

const app = express()

initRoutes(app)

app.get('/',(req,res) =>{
    return res.send('API rodando!')
})

app.listen(8000, () => {
    console.log('Aplicação rodando em http://localhost:8000')
})
