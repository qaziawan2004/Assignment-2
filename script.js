// 1. Creating a variable called username
let userName ;
// 2. Creating a variable called myName & assigning to it a string that represents my Full Name.
let myName = "Mudassir Awan";
// 3. Writing a Scrpt for message Hello World
let message = "Hello World!";
alert(message);
// 4. Save  student data and show it in alert box one by one.
let studentName = prompt("Enter Your Name");
alert(studentName);

let studentAge = prompt("Enter Your Age");
alert(studentAge + "years old");

let studentAcademy = prompt("Enter Your Academy");
alert(studentAcademy);

let studentCourse = prompt("Enter Your Course");
alert(studentCourse);

// 5. Writting a display message of line break

alert("PIZZA \n PIZZ \n PIZ \n PI \n P ");


// 6. Fortune Seeker 

let userChildren = 3;

let userWife = "Ayesha";

let userResidancy = "Iran";

let userJob = "Intelligance Service spy";


alert("you will be a " + userJob + " in " + userResidancy + " and married to " + userWife + " and have " + userChildren + " Kids ");

// 7. userEmail display
let userEmail = prompt("Enter Your Email");

alert("Your Email Address is " + userEmail);

// 8. Book
let  userBook = "A smarter way to learn JavaScript";
 
alert("Iam trying to learn from the book " + userBook);

// 9. Student detail together from 4 th point
alert("I am " + studentName + " I am " + studentAge + " years old " + " I study in " + studentAcademy + " I take "+ studentCourse + " classes" )


// 10. Scripting for innerHtml
let frontEnd =  document.getElementById("HTML");

frontEnd.innerHTML = " Yay! I can write HTML through Javascript";