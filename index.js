// alert("hello")
// Assignment # 9-10: User Input & Conditional Statements

// --- Question 1: City Name Welcome ---
// var cityName = prompt("Q1: Enter city name:");
// if (cityName && cityName.toLowerCase() === "karachi") {
//     alert("Welcome to city of lights");
// }


// /*
// --- Question 2: Gender Greeting ---
var gender = prompt("Q2: Enter your gender (male/female):");
if (gender && gender.toLowerCase() === "male") {
    alert("Good Morning Sir.");
} else if (gender && gender.toLowerCase() === "female") {
    alert("Good Morning Ma'am.");
}


// --- Question 3: Traffic Signal Message ---
// var signalColor = prompt("Q3: Enter traffic signal color (Red, Yellow, Green):");
// if (signalColor) {
//     if (signalColor.toLowerCase() === "red") {
//         alert("Must Stop");
//     } else if (signalColor.toLowerCase() === "yellow") {
//         alert("Ready to move");
//     } else if (signalColor.toLowerCase() === "green") {
//         alert("Move now");
//     } else {
//         alert("Invalid color entered.");
//     }
// }


// // --- Question 4: Fuel Check ---
// var fuel = parseFloat(prompt("Q4: Enter remaining fuel in car (in litres):"));
// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
// }


// // --- Question 5: Script Output Verification ---
// // a.
// var a = 4;
// if (++a === 5) {
//     alert("given condition for variable a is true");
// }

// // b.
// var b = 82;
// if (b++ === 83) {
//     alert("given condition for variable b is true");
// }

// // c.
// var c = 12;
// if (c++ == 13) {
//     alert("condition 1 is true");
// }
// if (c === 13) {
//     alert("condition 2 is true");
// }
// if (++c < 14) {
//     alert("condition 3 is true");
// }
// if (c == 14) {
//     alert("condition 4 is true");
// }

// // d.
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost) {
//     alert("The cost equals");
// }

// // e.
// if (true) {
//     alert("True");
// }
// if (false) {
//     alert("False");
// }

// // f.
// if ("car" < "cat") {
//     alert("car is smaller than cat");
// }


// // --- Question 6: Marks Sheet ---
// var sub1 = parseFloat(prompt("Q6: Enter marks in Subject 1:"));
// var sub2 = parseFloat(prompt("Q6: Enter marks in Subject 2:"));
// var sub3 = parseFloat(prompt("Q6: Enter marks in Subject 3:"));
// var totalMarks = parseFloat(prompt("Q6: Enter total marks:"));

// var obtainedMarks = sub1 + sub2 + sub3;
// var percentage = (obtainedMarks / totalMarks) * 100;
// var grade, remarks;

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// } else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// } else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// } else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// document.write("<h1>Marks Sheet</h1>");
// document.write("Total marks : " + totalMarks + "<br>");
// document.write("Marks obtained : " + obtainedMarks + "<br>");
// document.write("Percentage : " + percentage.toFixed(2) + "%<br>");
// document.write("Grade : " + grade + "<br>");
// document.write("Remarks : " + remarks);


// // --- Question 7: Guess Game ---
// var secretNumber = 7;
// var userGuess = parseInt(prompt("Q7: Guess the secret number (1 to 10):"));

// if (userGuess === secretNumber) {
//     alert("Bingo! Correct answer");
// } else if (userGuess + 1 === secretNumber || userGuess - 1 === secretNumber) {
//     alert("Close enough to the correct answer");
// } else {
//     alert("Try again!");
// }


// // --- Question 8: Divisible by 3 Checker ---

// var numDiv3 = parseInt(prompt("Q8: Enter a number to check divisibility by 3:"));
// if (numDiv3 % 3 === 0) {
//     alert(numDiv3 + " is divisible by 3.");
// } else {
//     alert(numDiv3 + " is NOT divisible by 3.");
// }


// // --- Question 9: Even or Odd Checker --- 

// var numEvenOdd = parseInt(prompt("Q9: Enter a number to check Even or Odd:"));
// if (numEvenOdd % 2 === 0) {
//     alert(numEvenOdd + " is an even number.");
// } else {
//     alert(numEvenOdd + " is an odd number.");
// }


// // --- Question 10: Temperature Message ---

// var temp = parseFloat(prompt("Q10: Enter current temperature:"));
// if (temp > 40) {
//     alert("It is too hot outside.");
// } else if (temp > 30) {
//     alert("The Weather today is Normal.");
// } else if (temp > 20) {
//     alert("Today's Weather is cool.");
// } else if (temp > 10) {
//     alert(" Today's weather is so Cool.");
// } else {
//     alert("It's freezing cold!");
// }


// // --- Question 11: Simple Calculator ---
// var num1 = parseFloat(prompt("Q11: Enter first number:"));
// var num2 = parseFloat(prompt("Q11: Enter second number:"));
// var op = prompt("Q11: Enter operation (+, -, *, /, %):");
// var result;

// if (op === "+") {
//     result = num1 + num2;
//     alert("Result: " + result);
// } else if (op === "-") {
//     result = num1 - num2;
//     alert("Result: " + result);
// } else if (op === "*") {
//     result = num1 * num2;
//     alert("Result: " + result);
// } else if (op === "/") {
//     if (num2 !== 0) {
//         result = num1 / num2;
//         alert("Result: " + result);
//     } else {
//         alert("Error: Division by zero is not allowed.");
//     }
// } else if (op === "%") {
//     if (num2 !== 0) {
//         result = num1 % num2;
//         alert("Result: " + result);
//     } else {
//         alert("Error: Modulus by zero is not allowed.");
//     }
// } else {
//     alert("Invalid operation selected.");
// }
// */