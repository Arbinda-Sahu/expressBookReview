const axios = require('axios');

// Get all books using async callback function
async function getAllBooks() {
  try {
    const response = await axios.get('http://localhost:5000/');
    console.log(response.data);
  } catch (error) {
    console.error(error.message);
  }
}

// Search by ISBN using Promises
function getBookByISBN(isbn) {
  axios
    .get(`http://localhost:5000/isbn/${isbn}`)
    .then((response) => {
      console.log(response.data);
    })
    .catch((error) => {
      console.error(error.message);
    });
}

// Search by Author using async/await
async function getBookByAuthor(author) {
  try {
    const response = await axios.get(
      `http://localhost:5000/author/${author}`
    );
    console.log(response.data);
  } catch (error) {
    console.error(error.message);
  }
}

// Search by Title using Promises
function getBookByTitle(title) {
  axios
    .get(`http://localhost:5000/title/${title}`)
    .then((response) => {
      console.log(response.data);
    })
    .catch((error) => {
      console.error(error.message);
    });
}

// Example calls
getAllBooks();
getBookByISBN(1);
getBookByAuthor('Chinua Achebe');
getBookByTitle('Things Fall Apart');
