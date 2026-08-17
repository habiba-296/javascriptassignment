// Q1: Print numbers from 10 to 20
console.log("Q1: Numbers 10 to 20");
for (let i = 10; i <= 20; i++) {
    console.log(i);
}


// Q2: Print all even numbers from 2 to 20
console.log("Q2: Even numbers 2 to 20");
for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}


// Q3: Print all odd numbers from 7 to 11
console.log("Q3: Odd numbers 7 to 11");
for (let i = 7; i <= 11; i += 2) {
    console.log(i);
}


// Q4: Print numbers divisible by 5 from 1 to 50
console.log("Q4: Numbers divisible by 5");
for (let i = 1; i <= 50; i++) {
    if (i % 5 === 0) {
        console.log(i);
    }
}


// Q5: Print "Hello World" 10 times
console.log("Q5: Hello World");
for (let i = 1; i <= 10; i++) {
    console.log("Hello World");
}


// Q6: Print your name 5 times
console.log("Q6: Your Name");
for (let i = 1; i <= 5; i++) {
    console.log("Your Name");
}


// Q7: Find the sum of numbers from 1 to 10
console.log("Q7: Sum 1 to 10");
let sum1 = 0;

for (let i = 1; i <= 10; i++) {
    sum1 += i;
}

console.log("Sum =", sum1);


// Q8: Find the sum of numbers from 1 to 100
console.log("Q8: Sum 1 to 100");
let sum2 = 0;

for (let i = 1; i <= 100; i++) {
    sum2 += i;
}

console.log("Sum =", sum2);


// Q9: Print table of 2
console.log("Q9: Table of 2");
for (let i = 1; i <= 10; i++) {
    console.log("2 x " + i + " = " + (2 * i));
}


// Q10: Print table of 5
console.log("Q10: Table of 5");
for (let i = 1; i <= 10; i++) {
    console.log("5 x " + i + " = " + (5 * i));
}


// Q11: Print table of 10
console.log("Q11: Table of 10");
for (let i = 1; i <= 10; i++) {
    console.log("10 x " + i + " = " + (10 * i));
}


// Q12: Ask the user for a number and print its table
let number = Number(prompt("Enter a number:"));

console.log("Q12: Table of " + number);

for (let i = 1; i <= 10; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}


// Q13: Print tables from 1 to 10
console.log("Q13: Tables from 1 to 10");

for (let n = 1; n <= 10; n++) {
    console.log("Table of " + n);

    for (let i = 1; i <= 10; i++) {
        console.log(n + " x " + i + " = " + (n * i));
    }

    console.log("----------------");
}
console.log("Hello World");
console.log("My JavaScript is working!");