
const nameBooks = require ("../data/Books")

 

    const create = (book) =>{
    nameBooks.push (book)
     
    return book

    }

    const findbyId = (id) =>{

         


         for (let i =0; i < nameBooks.length; i++)

            if (nameBooks [i].id === id){

                 return book
            }
               

            return undefined

    }


    const findAll = () => {

        return nameBooks

    }

    module.exports = {
        create,
        findAll,
        findbyId

    }