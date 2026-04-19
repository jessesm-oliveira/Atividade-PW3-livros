const express = require("express")

const bookController = require ("./Controllers/BookController")

const app = express()


app.get("/", (req, res) => {

    res.send("SEÇÃO DE LIVROS")

})

app.get("/books", bookController.getAllBooks)

app.get("/livros", )

module.exports = app