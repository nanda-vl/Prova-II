import express from 'express'

const router = express.Router()

router
    .get('/funcionarios',getPeople)
    .post('/registro', cadastroFuncionario,validarFuncionario)
    .put('/validar')
    .delete('/deletar',daletarFuncionario)