// Task 1: create multidimensional array where books are stored in 2D array with each row representing a shelf and each column representing an item on that shelf

books = [
  ["ACOTAR", "Crescent City", "Throne of Glass"],
  ["The Nightingale", "The Great Alone", "The Women"],
  ["The Housemaid", "Never Lie", "The Crash"]
  ];

// Task 2: Access and log all elements in the array using bracket notation with numbers

console.log("Fantasy Books I've read by Sarah J. Maas: ", books[0]);
console.log("Historical Fiction books I've read by Kristin Hannah: ", books[1]);
console.log("Thriller books I've read by Frieda McFadden: ", books[2]);

// Task 3: Access and log all elements in array using bracket notation with variables as indices. 
// Use variables row and item

for (let row = 0; row < books.length; row++) {
  for (let item =0; item < books[row].length; item++) {
    console.log("All books on each shelf: ", books[row][item]);
  }
}

// Task 4: Write a loop that prints all the items on the second shelf
for (let item = 0; item < books[1].length; item++) {
  console.log("Books on second shelf: ", books[1][item]);
}
