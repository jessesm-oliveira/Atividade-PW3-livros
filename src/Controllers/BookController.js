
const BookModel =require("../model/BookModels")

const getAllBooks = (req,res) =>{

    const books = BookModel.findAll()
    return res.json(books)
}

module.exports = {

getAllBooks

}