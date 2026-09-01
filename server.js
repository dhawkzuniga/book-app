const express = require('express')
const app = express()
const path = require ('path')
const MongoClient = require('mongodb').MongoClient
const PORT = 3000
require('dotenv').config({ path: '.env' })
const uri = process.env.DB_STRING


//********SET UP SERVER **********/
app.set('view engine', 'ejs')
app.use(express.static('public'))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

const port = process.env.PORT || PORT
app.listen(port, ()=>{
    console.log(`Server running on port ${port}`)
})

//*****MONGO DB CONNECTION******/
let db,
    dbConnectionStr = uri,
    dbName = 'books'
MongoClient.connect(dbConnectionStr)
    .then(client => {
        console.log(`Connected to ${dbName} Database`)
        db = client.db(dbName)
    })

//********Serving EJS file, taking from DB...****** */
app.get('/',(req,res)=>{
    db.collection('book-collection').find().toArray()
    .then(data=> {
        res.render('index.ejs',{info:data})
        console.log(data)
    })
    .catch(error => console.error(error))
})

//********POST Request- New Book***** */

app.post('/createBook',(req,res)=>{
    console.log(req.body)
    db.collection('book-collection').insertOne({title: req.body.bookTitle})
        .then(result =>{
        console.log('song added!')
        res.redirect('/')
    })
    .catch(error => console.log(error))
})
// NEXT STEPS: DELETE Request (delete a book from list)