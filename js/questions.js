"use strict";

/* ==========================================================
   KodeQuest – Question Bank
   Format: add(topic, text, options, explanation, code?)
   Note: options[0] is always the correct answer (shuffled in app.js).
   ========================================================== */

const QUESTIONS = [];
const questionCount = { html: 0, css: 0, js: 0 };

function add(topic, text, options, explanation, code) {
  questionCount[topic]++;
  QUESTIONS.push({
    id: `${topic}-${questionCount[topic]}`,
    topic,
    text,
    options,
    correct: 0,
    explanation,
    code
  });
}

/* =====================================================
   HTML (10 starter questions)
   ===================================================== */
add("html", "Which element is used for the main heading of a page?",
  ["<h1>", "<header>", "<title>", "<head>"],
  "<h1> is the main heading of the content. <title> is shown in the browser tab, and <header> is a container, not a heading.");

add("html", "Which attribute gives an image alternative text that screen readers can read aloud?",
  ["alt", "title", "src", "name"],
  "alt describes the image for people who cannot see it, and is shown if the image fails to load.");

add("html", "Which element is the semantically correct choice for the main navigation of a page?",
  ["<nav>", "<div class=\"menu\">", "<section>", "<aside>"],
  "<nav> tells browsers and assistive technology that the content is navigation. A <div> has no meaning.");

add("html", "What does this line in the <head> do?",
  ["Makes the page scale correctly on mobile devices", "Sets the character encoding to UTF-8", "Loads the CSS file", "Hides the page from search engines"],
  "The viewport tag tells the browser to use the device width as the page width. Without it many pages look tiny on phones.",
  "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">");

add("html", "Which code creates a link to https://example.com with the text “Visit”?",
  ["<a href=\"https://example.com\">Visit</a>", "<a src=\"https://example.com\">Visit</a>", "<link href=\"https://example.com\">Visit</link>", "<url>https://example.com</url>"],
  "Links are made with <a> and the href (hypertext reference) attribute.");

add("html", "Which element creates a bulleted (unordered) list?",
  ["<ul>", "<ol>", "<li>", "<dl>"],
  "<ul> is an unordered list, <ol> is numbered, and <li> is a single list item inside either.");

add("html", "Where is the best place for <script src=\"app.js\"> so the page loads fast and the DOM is ready?",
  ["In the <head> with the defer attribute", "Inside <title>", "After </html>", "Inside <style>"],
  "With defer the script downloads in parallel but runs only after the HTML has been parsed.");

add("html", "How do you connect a <label> to an input so that clicking the text focuses the field?",
  ["<label for=\"name\"> and <input id=\"name\">", "<label name=\"name\"> and <input name=\"name\">", "<label id=\"name\"> and <input for=\"name\">", "The label must be outside the <form>"],
  "The for attribute on the label must equal the id of the input.");

add("html", "Which input type gives a field that checks the value looks like an email address?",
  ["type=\"email\"", "type=\"text\"", "type=\"mail\"", "type=\"address\""],
  "type=\"email\" gives basic validation and the right keyboard on mobile.");

add("html", "What should be the very first line of an HTML5 document?",
  ["<!DOCTYPE html>", "<html lang=\"en\">", "<head>", "<meta charset=\"UTF-8\">"],
  "The doctype tells the browser the document is HTML5, so it does not fall back to “quirks mode”.");

/* =====================================================
   CSS (10 starter questions)
   ===================================================== */
add("css", "Which CSS property changes the text color?",
  ["color", "text-color", "font-color", "foreground"],
  "color sets the text color. background-color sets the background.");

add("css", "Which selector matches all elements with class=\"card\"?",
  [".card", "#card", "card", "*card"],
  "A dot is the class selector, # is the id selector, and a bare word matches an element type.");

add("css", "What is the correct order of the box model, from the content outwards?",
  ["content, padding, border, margin", "content, margin, border, padding", "padding, content, border, margin", "content, border, padding, margin"],
  "The content has padding around it, then a border, and margin on the outside.");

add("css", "What does display: flex do on a container?",
  ["Its children become flex items arranged along an axis", "The container becomes invisible", "Its children get absolute positioning", "The container gets scrollbars automatically"],
  "Flexbox makes it easy to lay out items in a row or column, with alignment and spacing.");

add("css", "What does box-sizing: border-box do?",
  ["width and height include padding and border", "Removes borders from all elements", "Puts the margin outside the border", "Makes all boxes square"],
  "With border-box an element with width: 200px really is 200px wide, even with padding and border.");

add("css", "Which unit is relative to the font size of the root element (<html>)?",
  ["rem", "em", "px", "vh"],
  "rem means root em. em is relative to the element's own font size, px is fixed, and vh is relative to viewport height.");

add("css", "When do the rules inside this block apply?",
  ["When the viewport is 600px wide or narrower", "When the viewport is 600px wide or wider", "Only when printing", "Only on elements exactly 600px wide"],
  "max-width means “up to”. This is how mobile-friendly (responsive) layouts are built.",
  "@media (max-width: 600px) {\n  .menu { display: none; }\n}");

add("css", "Which selector has the highest specificity?",
  ["#menu", ".menu", "div", "*"],
  "From highest to lowest: id (#) > class (.) > element type (div) > universal (*).");

add("css", "Which pseudo-class styles an element while the mouse pointer is over it?",
  [":hover", ":active", ":focus", ":visited"],
  ":hover = pointer is over it, :active = while pressed, :focus = element has focus, :visited = visited link.");

add("css", "How do you center a child both horizontally and vertically in a flex container?",
  ["justify-content: center; align-items: center;", "text-align: center; vertical-align: middle;", "margin: center;", "position: center;"],
  "In flexbox, justify-content controls the main axis and align-items controls the cross axis.");

/* =====================================================
   JavaScript (10 starter questions)
   ===================================================== */
add("js", "Which keyword declares a variable that cannot be reassigned?",
  ["const", "let", "var", "static"],
  "const cannot be reassigned (but an object or array stored in a const can still be changed internally).");

add("js", "What does typeof [] return?",
  ["\"object\"", "\"array\"", "\"list\"", "\"undefined\""],
  "Arrays are objects in JavaScript. Use Array.isArray(x) to check whether something is an array.");

add("js", "Which array method adds an element to the end?",
  ["push()", "pop()", "shift()", "unshift()"],
  "push adds to the end, pop removes the last, shift removes the first, unshift adds to the beginning.");

add("js", "What is the result?",
  ["[2, 4, 6]", "[1, 2, 3]", "6", "[1, 4, 9]"],
  "map creates a new array where the function has been applied to every element.",
  "[1, 2, 3].map(n => n * 2)");

add("js", "How do you get the element with id=\"start\" from the DOM?",
  ["document.getElementById(\"start\")", "document.getElement(\"#start\")", "document.id(\"start\")", "document.querySelector(\"start\")"],
  "getElementById takes the id without #. querySelector(\"#start\") would also work, but with the #.");

add("js", "What does this code do?",
  ["Runs showMessage every time the button is clicked", "Runs showMessage immediately, once", "Removes the button from the page", "Clicks the button automatically"],
  "We pass the function without () so that it is called only when the event happens.",
  "button.addEventListener(\"click\", showMessage);");

add("js", "What is the correct way to store the value 50 under the key “xp” in localStorage?",
  ["localStorage.setItem(\"xp\", 50)", "localStorage.save(\"xp\", 50)", "localStorage.xp.set(50)", "storage.local(\"xp\") = 50"],
  "setItem saves and getItem reads. Values are always stored as strings.");

add("js", "What does this expression evaluate to?",
  ["false", "true", "undefined", "An error"],
  "=== compares both value and type. The number 3 and the string \"3\" have different types.",
  "3 === \"3\"");

add("js", "Which array method creates a new array with only the elements that pass a test?",
  ["filter()", "map()", "reduce()", "forEach()"],
  "filter keeps the elements for which the function returns true.");

add("js", "What does JSON.stringify(object) do?",
  ["Converts the object into a JSON string", "Converts a JSON string into an object", "Deletes all properties of the object", "Checks whether the object is empty"],
  "We use stringify before saving objects in localStorage, and JSON.parse to read them back.");