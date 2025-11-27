import express from 'express'

const app = express()
const port = 3000

app.listen(port, () => console.log(`Escutando na porta ${port}: 'http://localhost:${port}'`))

app.get('/', (req, res) => res.send("O express funcionou"))

//Rota Estática
app.get('/estatica', (req, res) => res.send("Esta é uma página com rota estática"))

//Rota Dinâmica
app.get('/dinamica/:id', (req, res) => {
    const id = parseInt(req.params.id)
    res.send(`Exibindo o perfil do usuário com o ID: ${id}`)
})