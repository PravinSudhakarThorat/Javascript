const arr1 = [1, 4, 7, 2, 1, 1, 9];

// Step 1: Remove duplicates
const uniqueArr = [...new Set(arr1)];

// Step 2: Sort in descending order
uniqueArr.sort((a, b) => b - a);

// Step 3: Get the second largest
const secondLargest = uniqueArr[1];

console.log("Second largest:", secondLargest);