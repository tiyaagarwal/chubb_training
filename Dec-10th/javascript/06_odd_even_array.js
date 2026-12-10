// Array of numbers
// Print of odd and even numbers from the array

let numbers = [1, 2, 3, 4, 5];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        console.log(numbers[i] + " is even");
    } else {
        console.log(numbers[i] + " is odd");
    }
}

// Output
// 1 is odd
// 2 is even
// 3 is odd
// 4 is even
// 5 is odd
