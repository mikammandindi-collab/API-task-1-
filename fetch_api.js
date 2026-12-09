
// 1. Store the API base URL in a constant

const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";


// 2. Use fetch() with .then() to get all books

fetch(`${API_URL}/books`)
    .then(function(response) {
        if (!response.ok) {
            throw new Error("Could not get books");
        }

        return response.json();
    })
    .then(function(books) {
        console.log("All Books:", books);
    })
    .catch(function(error) {
        console.log("Something went wrong:", error.message);
    });


// 3. Get all books using async and await

async function getBooks() {
    try {
        let response = await fetch(`${API_URL}/books`);

        if (!response.ok) {
            throw new Error("Could not get books");
        }

        let books = await response.json();

        console.log("Books using async/await:", books);

    } catch (error) {
        console.log("Something went wrong:", error.message);
    }
}

getBooks();


// 4. Fetch a single book using its ID

async function getSingleBook() {
    try {
        let response = await fetch(`${API_URL}/books/4`);

        if (!response.ok) {
            throw new Error("Could not find the book");
        }

        let book = await response.json();

        console.log(`Book title: ${book.title}, Year: ${book.year}`);

    } catch (error) {
        console.log("Something went wrong:", error.message);
    }
}

getSingleBook();


// 5 and 6. Check for errors and test with book ID 999

async function testBook() {
    try {
        let response = await fetch(`${API_URL}/books/999`);

        if (!response.ok) {
            throw new Error("Book not found");
        }

        let book = await response.json();

        console.log(book);

    } catch (error) {
        console.log("Sorry, something went wrong:", error.message);
    }
}

testBook();


// 7. Fetch authors and members at the same time

async function getAuthorsAndMembers() {
    try {
        let responses = await Promise.all([
            fetch(`${API_URL}/authors`),
            fetch(`${API_URL}/members`)
        ]);

        if (!responses[0].ok || !responses[1].ok) {
            throw new Error("Could not fetch authors or members");
        }

        let authors = await responses[0].json();
        let members = await responses[1].json();

        console.log("Authors:", authors);
        console.log("Members:", members);

    } catch (error) {
        console.log("Something went wrong:", error.message);
    }
}

getAuthorsAndMembers();
