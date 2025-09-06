// 👉 Store your **name** and **age** in variables and print them in the console.

let array = ["Gupison Pegu", 22];
console.log(array);


// 👉 Write a program that checks if a number is **even or odd** and prints the result in the console.

let num = prompt("Enter the number: ");
if (num % 2 == 0) {
    console.log("number is even:", num);
} else {
    console.log("number is odd:", num);
}

// 👉 Write a program that prints all numbers from 1 to 10 using a for loop.

for (let i=1; i<=10; i++){
    console.log(i);
}

// 👉 Write a program that prints all even numbers from 1 to 20 using a for loop.

for (let num=1; num<=20; num++){
    if (num%2==0){
        console.log(num);
    }
}

// 👉 Write a program that creates an array of 5 numbers and prints the sum of all numbers.

let numbers = [1, 2, 3, 4, 5];
let sum = 0;

for (let i=0; i<numbers.length; i++){
    sum = sum+numbers[i];
}
console.log(sum);   
