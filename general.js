const axios = require('axios');

// Get all books using async/await
async function getAllBooks() {
  try {
    const response = await axios.get('http://localhost:5000/');

    if (response.status === 200) {
      console.log('All Books:');
      console.log(response.data);
    }
  } catch (error) {
    if (error.response) {
      console.log(`Error: ${error.response.status} - ${error.response.statusText}`);
    } else {
      console.log(`Error: ${error.message}`);
    }
  }
}

// Get book by ISBN using Promises
function getBookByISBN(isbn) {
  axios
    .get(`http://localhost:5000/isbn/${isbn}`)
    .then((response) => {
      console.log(`Book with ISBN ${isbn}:`);
      console.log(response.data);
    })
    .catch((error) => {
      if (error.response) {
        console.log(`Error: ${error.response.status} - Book not found`);
      } else {
        console.log(`Error: ${error.message}`);
      }
    });
}

// Get book by Author using async/await
async function getBookByAuthor(author) {
  try {
    const response = await axios.get(
      `http://localhost:5000/author/${encodeURIComponent(author)}`
    );

    console.log(`Books by ${author}:`);
    console.log(response.data);
  } catch (error) {
    if (error.response) {
      console.log(`Error: ${error.response.status} - Author not found`);
    } else {
      console.log(`Error: ${error.message}`);
    }
  }
}

// Get book by Title using Promises
function getBookByTitle(title) {
  axios
    .get(`http://localhost:5000/title/${encodeURIComponent(title)}`)
    .then((response) => {
      console.log(`Book titled "${title}":`);
      console.log(response.data);
    })
    .catch((error) => {
      if (error.response) {
        console.log(`Error: ${error.response.status} - Title not found`);
      } else {
        console.log(`Error: ${error.message}`);
      }
    });
}

// Example function calls
getAllBooks();
getBookByISBN(1);
getBookByAuthor('Chinua Achebe');
getBookByTitle('Things Fall Apart');
