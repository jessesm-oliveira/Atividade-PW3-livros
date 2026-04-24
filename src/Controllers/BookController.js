
const BookModel =require("../model/BookModels")

const getAllBooks = (req,res) =>{

    const books = BookModel.findAll()
    return res.json(books)
}



const getBookById = (req, res) => {

    const id =1

    const book = BookModel.findbyId(id)

    return res.json(book)
}






const createBook =(req,res) => {
    
 

 const {name, ano} = req.body

 const newBook = {

    id: Date.now(),
    name:name,
    ano: ano


 }

 const createBook = BookModel.create(newBook)
 


  return res.status(201).json(createBook)

}






module.exports = {
createBook,
getAllBooks,
getBookById

}