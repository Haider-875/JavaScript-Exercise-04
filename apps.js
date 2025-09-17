//-------------------------------------

//Chapter 17 to 20 Arrays and Loops START

//-------------------------------------

//-------------------------

//Q3.

//-------------------------

// for (var i = 1; i <= 10; i++) {
//   document.write(i, "<br>");
// }

//-------------------------

//Q4.

//-------------------------
// var table = +prompt("Enter a number");

// var range = +prompt("Enter range");

// for (var i = 1; i <= range; i++) {
//     document.write(table, " x ", i, "=", table * i, "<br>");
// }

//-------------------------

//Q5.

//-------------------------

// var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

// for (var i = 0; i < fruits.length; i++) {
//     document.write(fruits[i], "<br>");
// }

// document.write("<br> <br> <br>")

// for (var i = 0; i < fruits.length; i++) {
//     document.write("Element at index " + i + " is " + fruits[i], "<br>");
// }

//-------------------------

//Q6.

//-------------------------

// document.write("<h3>Counting:</h3>");
// for (var i = 1; i <= 15; i++) {
//     document.write(i + ", ");
// }

// document.write("<h3>Reverse counting:</h3>");
// for (var i = 10; i >= 1; i--) {
//     document.write(i + ", ");
// }

// document.write("<h3>Even:</h3>");
// for (var i = 0; i <= 20; i += 2) {
//     document.write(i + ", ");
// }

// document.write("<h3>Odd:</h3>");
// for (var i = 1; i < 20; i += 2) {
//     document.write(i + ", ");
// }

// document.write("<h3>Series:</h3>");
// for (var i = 2; i <= 20; i += 2) {
//     document.write(i + "k, ");
// }

//-------------------------

//Q7.

//-------------------------

// var A = ["cake", "apple pie", "cookie", "chips", "patties"];

// var userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");

// var itemFound = false;

// for (var i = 0; i < A.length; i++) {
//     if (A[i].toLowerCase() === userInput.toLowerCase()) {
//         document.write(userInput + " is <strong>available</strong> at index " + i + " in our bakery");
//         itemFound = true;

//     }
// }

// if (!itemFound) {
//     document.write("We are sorry. " + userInput + " is <strong>not available</strong> in our bakery");
// }

//-------------------------

//Q8.

//-------------------------

// var A = [24, 53, 78, 91, 12];

// document.write("Array items: " + A.join(", ") + "<br>");

// var largest = A[0];

// for (var i = 1; i < A.length; i++) {
//     if (A[i] > largest) {
//         largest = A[i];
//     }
// }

// document.write("The largest number is " + largest);

//-------------------------

//Q9.

//-------------------------

// var A = [24, 53, 78, 91, 12];

// document.write("Array items: " + A.join(", ") + "<br>");

// var largest = A[0];

// for (var i = 1; i > A.length; i++) {
//     if (A[i] < largest) {
//         largest = A[i];
//     }
// }

// document.write("The largest number is " + largest);

//-------------------------

//Q10.

//-------------------------

// document.write("<b>");

// for (var i = 5; i <= 100; i += 5) {
//     document.write(i + ", ");
// }

// document.write("</b>");

//-------------------------------------

//Chapter 17 to 20 Arrays and Loops ENDS

//-------------------------------------

//-------------------------------------

//Chapter 20 to 22 String Methods STARTS

//-------------------------------------

//-------------------------

//Q1.

//-------------------------

// var firstName = prompt("Enter your First name");
// var lastName = prompt("Enter your Last name");

// var fullName = firstName + " " + lastName;

// alert("Welcome to the website " + fullName)

//-------------------------

//Q2.

//-------------------------

// var phone = prompt("Enter your favorite mobile phone model:");

// document.write("My favorite phone is: " + phone + "<br>");
// document.write("Length of string: " + phone.length);

