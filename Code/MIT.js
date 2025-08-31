const arr = [1, 4, 7, 2, 1, 1, 9];
console.log(arr.sort());

// Give me the second largest number 
// const uniqueSorted = [...new Set(arr)].sort((a, b) => a - b);
const uniqueSorted1 = arr.sort();
// console.log("uniqueSorted", uniqueSorted)
const secondLargest = uniqueSorted1[uniqueSorted1.length - 2];

console.log("Second largest:", secondLargest);
