import express from 'express'
import cors from 'cors'
import { PrismaClient } from '@prisma/client'


const prisma = new PrismaClient()

const app = express()

app.use(express.json())
// no cors a gente coloca quem deve poder acessar o sistema
app.use(cors())

// Criar usuário -->

app.post('/users', async (req, res) => {

    const user = await prisma.user.create({
        data: {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
        }
    })

    res.status(201).json(user)
})


// Exibindo usuário pelo nome

app.get('/users', async (req, res) => {
    
    let users = []

    if (req.query) {
        users = await prisma.user.findMany({
            where: {
                name: req.query.name,
                age: req.query.age,
                email: req.query.email
            }
        })
    } else{
        users = await prisma.user.findMany()
    }

    res.status(200).json(users)
})


// Editar um usuário -->

app.put('/users/:id', async (req, res) => {

    const user = await prisma.user.update({
        where: {
            id: req.params.id
        },
        data: {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
        }
    })

    res.status(201).json(user)
})


// Deletar um usuário -->

app.delete('/users/:id', async (req, res) => {

    await prisma.user.delete({
        where: {
            id: req.params.id
        }
    })

    res.status(200).json({message: 'Deletado com sucesso!'})
})




app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000')
})


/*
Rotas precisam de:
1- tipo de rota / método http
2- endereço

*/

/* CRUD */

/*

ANOTAÇÕES ->

criar projeto node: npm i express
rodar arquivo com node: node server.js
arquivo vai pegar atualizações sem precisar recarregar aplicação: node --watch server.js
extensão para verificar requisições http: thunder client

biblioteca que tem que usar para conectar o banco de dados com o back-end: prisma.io


*/
