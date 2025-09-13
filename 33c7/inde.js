json

console.log("=== hour 1: JSON Basics ===");

let student = {
    "name": "asha",
    "age": 21,
    marks: [85,90,78]
};

let jsonString = JSON.stringify(student);
console.log("JSON String:", jsonString);

let parsedobject = JSON.parse(jsonString);
console.log("Parsed Object:", parsedobject);

let books = [
    { "title": "Book A", "author": "Author 1", "price": 200 },
    { "title": "Book B", "author": "Author 2", "price": 300 },
    { "title": "Book C", "author": "Author 3", "price": 250 }
];

comsole.log("Books titles:", books.map(book => book.title));

console.log("=== hour 2: ajax with fetch ===");
fetch("https://jsonplaceholder.typicode.com/posts")
    .then(response => response.json())
    .then(data =>  console.log("Fetched data:",data))
    .catch(error => console.error("Error:", error)); 
