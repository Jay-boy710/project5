
// STRING MANIPULATION

// 1. Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}


// 2. Count Characters in a String
function countCharacters(str) {
    return str.length;
}

// 3. Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}


// ARRAY FUNCTIONS
// 4. Find Maximum Value
function findMax(arr) {
    return Math.max(...arr);
}

// 5. Find Minimum Value
function findMin(arr) {
    return Math.min(...arr);
}

// 6. Sum of Array
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

// 7. Filter Array (Example: remove numbers less than a threshold)
function filterArray(arr, condition) {
    return arr.filter(condition);
}


// MATHEMATICAL FUNCTIONS
// 8. Factorial
function factorial(n) {
    if (n < 0) return undefined;
    return n === 0 ? 1 : n * factorial(n - 1);
}

// 9. Prime Number Check
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

// 10. Fibonacci Sequence
function fibonacci(n) {
    let sequence = [0, 1];
    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return n <= 0 ? [] : sequence.slice(0, n);
}
