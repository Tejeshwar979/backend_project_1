const express = require('express')
const {open} = require('sqlite')
const app = express()
const path = require('path')
const sqlite3 = require('sqlite3')
const dbpath = path.join(__dirname, 'goodreads.db')

let db = null

const initializeDBandserver = async () => {
  try {
    db = await open({
      filename: dbpath,
      driver: sqlite3.Database,
    })
    app.listen(3000, () => {
      console.log('Server is running at  http://localhost:3000/books/ ')
    })
  } catch (e) {
    console.log(`DB Error : ${e.message}`)
    process.exit(1)
  }
}

initializeDBandserver()

app.get('/books/', async (request, response) => {
  const getbooksquery = `SELECT * FROM book ORDER BY book_id ; `
  const booksarray = await db.all(getbooksquery)
  response.send(booksarray)
})
