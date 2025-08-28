const express = require('express')
const app = express();
const port = 3000

const books = 
[
    {bookid : 101, bookname: 'Let Us C', author: 'Yashwant Kanetkar'},
    {bookid : 102, bookname: 'Object Oriented Principles', author: 'Grady Buch'},
    {bookid : 103, bookname: 'C Programming', author: 'Dennis Ritchie'}
]

app.get('/books', (req, res) =>{
    res.json(books)
});

app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});






























/*

// Route to get all books
app.get('/books', (req, res) => {
  res.json(books);
});


app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.bookid === parseInt(req.params.id));
  if (book) {
    res.json(book);
  } else {
    res.status(404).send('Book not found');
  }
});



 */