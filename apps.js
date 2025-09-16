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

//-------------------------

//Q3.

//-------------------------

// var word = "Pakistan";
// var index = word.indexOf("n");

// document.write("<b>String:</b> " + word + "<br>");
// document.write("Index of 'n': " + index);

//-------------------------

//Q4.

//-------------------------

// var str = "Hello World";
// var lastIndex = str.lastIndexOf("l");

// document.write("<b>String:</b> " + str + "<br>");
// document.write("Last index of 'l': " + lastIndex);

//-------------------------

//Q5.

//-------------------------

// var word = "Pakistani";
// var charAtIndex3 = word.charAt(3);

// document.write("<b>String:</b> " + word + "<br>");
// document.write("Character at index 3: " + charAtIndex3);

//-------------------------

//Q6.

//-------------------------

// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");

// var fullName = firstName.concat(" ", lastName);

// alert("Welcome to the website " + fullName);

//-------------------------

//Q7.

//-------------------------

// var city = "Hyderabad";
// var replacedCity = city.replace("Hyder", "Islam");

// document.write("<b>City:</b> " + city + "<br>");
// document.write("After replacement: " + replacedCity);

//-------------------------

//Q8.

//-------------------------

// var message = "Ali and Sami are best friends. They play cricket and football together.";

// var updatedMessage = message.replace(/and/g, "&");

// document.write("<b>Original Message:</b> " + message + "<br>");
// document.write("<b>Updated Message:</b> " + updatedMessage);

//-------------------------

//Q9.

//-------------------------

// var str = "472";

// var num = Number(str);

// document.write("Value: " + str + "<br>");
// document.write("Type: " + typeof str + "<br>");

// document.write("Value: " + num + "<br>");
// document.write("Type: " + typeof num + "<br>");

//-------------------------

//Q10.

//-------------------------

// var userInput = prompt("Enter a word:");

// var upperCaseInput = userInput.toUpperCase();

// document.write("User input: " + userInput + "<br>");
// document.write("Upper case: " + upperCaseInput);

//-------------------------

//Q11.

//-------------------------

// var userInput = prompt("Enter a word:");

// var titleCase =
//   userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();

// document.write("User input: " + userInput + "<br>");
// document.write("Title case: " + titleCase);

//-------------------------

//Q12.

//-------------------------

// var num = 35.36;

// var numStr = num.toString();

// var result = numStr.replace(".", "");

// document.write("Number: " + num + "<br>");
// document.write("Result: " + result);

//-------------------------

//Q13.

//-------------------------

// var username = prompt("Enter your username:");

// var invalidChars = ["@", ".", "!", ","];

// var isValid = true;

// for (var i = 0; i < username.length; i++) {
//   if (invalidChars.includes(username[i])) {
//     isValid = false;
//     break;
//   }
// }

// if (!isValid) {
//   alert("Please enter a valid username");
// } else {
//   alert("Username is valid: " + username);
// }

//-------------------------

//Q14.

//-------------------------

// var bakeryItems = ["cake", "apple pie", "cookie", "chips", "patties"];

// var userInput = prompt("Welcome to ABC Bakery. What do you want to order?");

// var searchItem = userInput.toLowerCase();

// var found = false;

// for (var i = 0; i < bakeryItems.length; i++) {
//   if (bakeryItems[i].toLowerCase() === searchItem) {
//     found = true;
//     break;
//   }
// }

// if (found) {
//   alert(userInput + " is available at index " + i + " in our bakery.");
// } else {
//   alert("We are sorry. " + userInput + " is not available in our bakery.");
// }

//-------------------------

//Q15.

//-------------------------

// var password = prompt("Enter your password:");

// var startsWithNumber = !isNaN(password.charAt(0));

// var hasLetter = /[a-zA-Z]/.test(password);
// var hasNumber = /[0-9]/.test(password);

// var isLongEnough = password.length >= 6;

// if (!startsWithNumber && hasLetter && hasNumber && isLongEnough) {
//   alert("Password is valid ");
// } else {
//   alert(
//     " Please enter a valid password.\n\nRequirements:\n- At least 6 characters\n- Alphabets and numbers\n- Should not start with a number"
//   );
// }

//-------------------------

//Q16.

//-------------------------

// var university = "University of Karachi";

// var chars = university.split("");

// for (var i = 0; i < chars.length; i++) {
//   document.write(chars[i] + "<br>");
// }

//-------------------------

//Q17.

//-------------------------

// var userInput = prompt("Enter a word:");

// var lastChar = userInput.charAt(userInput.length - 1);

// document.write("User input: " + userInput + "<br>");
// document.write("Last character of input: " + lastChar);

//-------------------------

//Q18.

//-------------------------

// var text = "The quick brown fox jumps over the lazy dog";

// var lowerText = text.toLowerCase();

// var words = lowerText.split(" ");

// var count = 0;
// for (var i = 0; i < words.length; i++) {
//   if (words[i] === "the") {
//     count++;
//   }
// }

// document.write("Text: " + text + "<br>");
// document.write("There are " + count + " occurrence(s) of word 'the'");
