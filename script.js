// ---------- Shared array of books (used in tasks 7-14) ----------
var books = ["Harry Potter", "The Hobbit", "1984", "Hamlet", "Dracula", "Emma"];


// ================= STRINGS =================

// 1. split into letters -> reverse -> join back
function task1() {
  var title = document.getElementById("t1").value;
  var reversed = title.split("").reverse().join("");
  document.getElementById("r1").innerHTML = reversed;
}

// 2. charAt(index): first = 0, third = 2, last = length - 1
function task2() {
  var title = document.getElementById("t2").value;
  var first = title.charAt(0);
  var third = title.charAt(2);
  var last = title.charAt(title.length - 1);
  document.getElementById("r2").innerHTML = "First: " + first + ", Third: " + third + ", Last: " + last;
}

// 3. split into words, loop, keep the longest
function task3() {
  var text = document.getElementById("t3").value;
  var words = text.split(" ");
  var longest = "";
  for (var i = 0; i < words.length; i++) {
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }
  document.getElementById("r3").innerHTML = "Longest word: " + longest;
}

// 4. toLowerCase()
function task4() {
  var title = document.getElementById("t4").value;
  document.getElementById("r4").innerHTML = title.toLowerCase();
}

// 5. replace(old, new)  (replaceAll changes every match)
function task5() {
  var text = document.getElementById("t5").value;
  var oldName = document.getElementById("t5old").value;
  var newName = document.getElementById("t5new").value;
  document.getElementById("r5").innerHTML = text.replaceAll(oldName, newName);
}

// 6. words = split by space, special symbol = not letter, number or space
function task6() {
  var text = document.getElementById("t6").value.trim();
  var wordCount = 0;
  if (text != "") {
    wordCount = text.split(" ").length;
  }
  var special = 0;
  var symbols = "!@#$%^&*()_+-=[]{};:,.<>?/|~'\"";
  for (var i = 0; i < text.length; i++) {
    if (symbols.indexOf(text.charAt(i)) != -1) {
      special++;
    }
  }
  document.getElementById("r6").innerHTML = "Words: " + wordCount + ", Special symbols: " + special;
}


// ================= ARRAYS =================

// 7. show whole array
function task7() {
  document.getElementById("r7").innerHTML = books.join(", ");
}

// 8. array index starts at 0, so 4th book = books[3]
function task8() {
  document.getElementById("r8").innerHTML = "Fourth book: " + books[3];
}

// 9. prompt() three times, push() into array, show last one
function task9() {
  var entered = [];
  for (var i = 1; i <= 3; i++) {
    var b = prompt("Enter book title " + i);
    entered.push(b);
  }
  document.getElementById("r9").innerHTML = "Last entered book: " + entered[entered.length - 1];
}

// 10. indexOf() gives -1 if not found
function task10() {
  var title = document.getElementById("t10").value;
  var index = books.indexOf(title);
  if (index == -1) {
    document.getElementById("r10").innerHTML = "Book not found";
  } else {
    document.getElementById("r10").innerHTML = "Index: " + index;
  }
}

// 11. map() makes a new array
function task11() {
  var upper = books.map(function (b) {
    return b.toUpperCase();
  });
  document.getElementById("r11").innerHTML = upper.join(", ");
}

// 12. keep a book only if its first position equals the current position
function task12() {
  var list = ["Hamlet", "Emma", "Hamlet", "Dracula", "Emma"];
  var unique = list.filter(function (b, i) {
    return list.indexOf(b) == i;
  });
  document.getElementById("r12").innerHTML = "Before: " + list.join(", ") + "<br>After: " + unique.join(", ");
}

// 13. splice(position, 1) removes 1 item
function task13() {
  var title = document.getElementById("t13").value;
  var index = books.indexOf(title);
  if (index == -1) {
    document.getElementById("r13").innerHTML = "Book not found";
  } else {
    books.splice(index, 1);
    document.getElementById("r13").innerHTML = "Updated list: " + books.join(", ");
  }
}

// 14. splice(position, 0, newItem) inserts without removing
function task14() {
  var title = document.getElementById("t14").value;
  books.splice(2, 0, title);   // adds at position 2
  document.getElementById("r14").innerHTML = "Updated list: " + books.join(", ");
}


// ================= FUNCTIONS =================

// 15. read two numbers and the operator, then use if / else if
function task15() {
  var a = Number(document.getElementById("a15").value);
  var b = Number(document.getElementById("b15").value);
  var op = document.getElementById("op15").value;
  var result;
  if (op == "+") {
    result = a + b;
  } else if (op == "-") {
    result = a - b;
  } else if (op == "*") {
    result = a * b;
  } else {
    if (b == 0) {
      result = "Cannot divide by zero";
    } else {
      result = a / b;
    }
  }
  document.getElementById("r15").innerHTML = "Result: " + result;
}

// 16. a function that takes days and returns the fee
function borrowFee(days) {
  return days * 1;
}
function task16() {
  var days = Number(document.getElementById("t16").value);
  document.getElementById("r16").innerHTML = "Fee: " + borrowFee(days) + " euro";
}

// 17. a function with 3 parameters
function totalPrice(a, b, c) {
  return a + b + c;
}
function task17() {
  var p1 = Number(document.getElementById("p1").value);
  var p2 = Number(document.getElementById("p2").value);
  var p3 = Number(document.getElementById("p3").value);
  document.getElementById("r17").innerHTML = "Total: " + totalPrice(p1, p2, p3) + " euro";
}

// 18. a palindrome reads the same forwards and backwards
function isPalindrome(id) {
  var reversed = id.split("").reverse().join("");
  return id == reversed;
}
function task18() {
  var id = document.getElementById("t18").value;
  if (isPalindrome(id)) {
    document.getElementById("r18").innerHTML = id + " is a palindrome";
  } else {
    document.getElementById("r18").innerHTML = id + " is not a palindrome";
  }
}

// 19. subtract dates (milliseconds), divide by ms in one day
function daysLeft(returnDate) {
  var today = new Date();
  var ret = new Date(returnDate);
  var diff = ret - today;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
function task19() {
  var date = document.getElementById("t19").value;
  var days = daysLeft(date);
  document.getElementById("r19").innerHTML = "Days remaining: " + days;
}


// ================= VALIDATION =================

// 20. keep asking until the input is exactly 8 digits
function task20() {
  var number = prompt("Enter 8 digit membership number");
  while (number == null || number.length != 8 || isNaN(number)) {
    if (number == null) {
      return;
    }
    number = prompt("Wrong! It must be exactly 8 digits. Try again");
  }
  document.getElementById("r20").innerHTML = "Valid membership number: " + number;
}

// 21. isNaN(x) is true when x is NOT a number
//     Rule: number + number = add, string + string = join, mixed = error
function task21() {
  var v1 = prompt("Enter first value");
  var v2 = prompt("Enter second value");
  var firstIsNumber = !isNaN(v1);
  var secondIsNumber = !isNaN(v2);
  var result;
  if (firstIsNumber && secondIsNumber) {
    result = "Both are numbers. Sum = " + (Number(v1) + Number(v2));
  } else if (!firstIsNumber && !secondIsNumber) {
    result = "Both are strings. Joined = " + v1 + v2;
  } else {
    result = "One is a number and one is a string. Cannot do the operation.";
  }
  document.getElementById("r21").innerHTML = result;
}

// 22. positive integer = number, whole, greater than 0
function task22() {
  var q = Number(document.getElementById("t22").value);
  if (Number.isInteger(q) && q > 0) {
    document.getElementById("r22").innerHTML = "Valid quantity";
  } else {
    document.getElementById("r22").innerHTML = "Invalid! Enter a positive whole number";
  }
}

// 23. basic email: has @ and a . after the @
function isValidEmail(email) {
  var at = email.indexOf("@");
  var dot = email.lastIndexOf(".");
  return at > 0 && dot > at + 1 && dot < email.length - 1;
}
function task23() {
  var email = document.getElementById("t23").value;
  if (isValidEmail(email)) {
    document.getElementById("r23").innerHTML = "Valid email";
  } else {
    document.getElementById("r23").innerHTML = "Invalid email";
  }
}


// ================= FORMS =================

// 24 + 25. read the form, check it, add a new row to the table
function addMember() {
  var name = document.getElementById("mname").value;
  var email = document.getElementById("memail").value;
  var phone = document.getElementById("mphone").value;
  var cat = document.getElementById("mcat").value;
  var date = document.getElementById("mdate").value;

  if (name == "" || phone == "" || date == "") {
    document.getElementById("r24").innerHTML = "Please fill in all fields";
    return;
  }
  if (!isValidEmail(email)) {
    document.getElementById("r24").innerHTML = "Email is not valid";
    return;
  }

  var table = document.getElementById("memberTable");
  var row = table.insertRow(-1);       // -1 = add at the end
  row.insertCell(0).innerHTML = name;
  row.insertCell(1).innerHTML = email;
  row.insertCell(2).innerHTML = phone;
  row.insertCell(3).innerHTML = cat;
  row.insertCell(4).innerHTML = date;

  document.getElementById("r24").innerHTML = "Member registered!";
}

// 26. clear the inputs and remove all table rows except the header
function resetAll() {
  document.getElementById("mname").value = "";
  document.getElementById("memail").value = "";
  document.getElementById("mphone").value = "";
  document.getElementById("mdate").value = "";
  document.getElementById("r24").innerHTML = "";

  var table = document.getElementById("memberTable");
  while (table.rows.length > 1) {
    table.deleteRow(1);
  }
}


// ================= OBJECTS =================

// 27. an object stores data as key: value pairs
var book1 = {
  title: "The Hobbit",
  author: "J.R.R. Tolkien",
  year: 1937,
  category: "Fantasy",
  available: true
};
function task27() {
  document.getElementById("r27").innerHTML =
    "Title: " + book1.title + "<br>" +
    "Author: " + book1.author + "<br>" +
    "Year: " + book1.year + "<br>" +
    "Category: " + book1.category + "<br>" +
    "Available: " + book1.available;
}

// 28. an array of 3 objects, loop through it and make a card for each
var bookList = [
  { title: "1984", author: "George Orwell", year: 1949, category: "Dystopian", available: true },
  { title: "Emma", author: "Jane Austen", year: 1815, category: "Romance", available: false },
  { title: "Dracula", author: "Bram Stoker", year: 1897, category: "Horror", available: true }
];

function showCards() {
  var html = "";
  for (var i = 0; i < bookList.length; i++) {
    var b = bookList[i];
    html += "<div class='card' id='card" + i + "'>";
    html += "<h3>" + b.title + "</h3>";
    html += "Author: " + b.author + "<br>";
    html += "Year: " + b.year + "<br>";
    html += "Category: " + b.category + "<br>";
    if (b.available) {
      html += "Status: Available<br>";
    } else {
      html += "Status: Not available<br>";
    }
    html += "<button onclick='changeColor(" + i + ")'>Change colour</button>";
    html += "</div>";
  }
  document.getElementById("cards").innerHTML = html;
}
showCards();

// 30. button click event -> change the background of that card
var colors = ["lightblue", "lightgreen", "pink", "yellow", "orange"];
function changeColor(i) {
  var randomIndex = Math.floor(Math.random() * colors.length);
  document.getElementById("card" + i).style.backgroundColor = colors[randomIndex];
}


// 29. countdown timer with setInterval
var seconds = 60;
var interval = null;

function startTimer() {
  if (interval != null) {
    return;                         // already running
  }
  interval = setInterval(function () {
    seconds--;
    document.getElementById("timer").innerHTML = seconds;
    if (seconds <= 0) {
      clearInterval(interval);
      interval = null;
      document.getElementById("timer").innerHTML = "Time is up! Return the book.";
    }
  }, 1000);                         // runs every 1000 ms = 1 second
}
function pauseTimer() {
  clearInterval(interval);
  interval = null;
}
function resetTimer() {
  clearInterval(interval);
  interval = null;
  seconds = 60;
  document.getElementById("timer").innerHTML = seconds;
}
