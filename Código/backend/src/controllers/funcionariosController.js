import { response } from 'express'
import {connection} from '../database/db.js'

export const getPeople = (req,res) => {
    const users = connection.query('SELECT * FROM funcionarios',(err,results) => {
        if(err){
            return res.status(500).send({response: 'Erro!!!!'})
        }
        return res.status(200).send(results)
    })
}

export const cadastroFuncionario = (req,res) => {
    const {nome,sobrenome,setor,funcao} = req.body

    try{
        connection.query('INSERT INTO funcionarios (nome,sobrenome,setor,funcao) VALUES (?,?,?)',
            [nome,sobrenome,setor,funcao],
            (err,results) => {
                if(err){
                    return res.status(500).send({response: 'Erro!!!'})
                }
            }
        )
        return res.status(201).send({response: 'Usuário cadastrado!'})
    }
    catch{
        return res.status(500).send({response: 'Erro no cadastro!!!'})
    }
}
