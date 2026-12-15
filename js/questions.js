"use strict";

/* ==========================================================
   KodeQuest – Full Question Bank (150 Questions)
   50 HTML + 50 CSS + 50 JavaScript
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
   HTML (50)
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
  "With defer the script downloads in parallel but runs only after the HTML has been parsed. You can also put it just before </body>.");

add("html", "How do you connect a <label> to an input so that clicking the text focuses the field?",
  ["<label for=\"name\"> and <input id=\"name\">", "<label name=\"name\"> and <input name=\"name\">", "<label id=\"name\"> and <input for=\"name\">", "The label must be outside the <form>"],
  "The for attribute on the label must equal the id of the input. This improves usability and accessibility.");

add("html", "Which input type gives a field that checks the value looks like an email address?",
  ["type=\"email\"", "type=\"text\"", "type=\"mail\"", "type=\"address\""],
  "type=\"email\" gives basic validation and the right keyboard on mobile.");

add("html", "What should be the very first line of an HTML5 document?",
  ["<!DOCTYPE html>", "<html lang=\"en\">", "<head>", "<meta charset=\"UTF-8\">"],
  "The doctype tells the browser the document is HTML5, so it does not fall back to “quirks mode”.");

add("html", "Which tag defines a paragraph of text?",
  ["<p>", "<para>", "<text>", "<pg>"],
  "<p> is the paragraph element. Browsers add vertical spacing between paragraphs by default.");

add("html", "Which element creates a numbered (ordered) list?",
  ["<ol>", "<ul>", "<nl>", "<list>"],
  "<ol> numbers its <li> items automatically. Use <ul> for bullets.");

add("html", "Which element embeds an image in a page?",
  ["<img>", "<image>", "<picture-src>", "<figure-img>"],
  "<img> embeds an image. It is a void element, so it has no closing tag.");

add("html", "Which attribute of <img> sets the path to the image file?",
  ["src", "href", "link", "path"],
  "src (source) points to the image file. href is used on links, not on images.");

add("html", "Which element inserts a line break?",
  ["<br>", "<lb>", "<break>", "<nl>"],
  "<br> breaks the line without starting a new paragraph. Do not use it to create spacing, use CSS for that.");

add("html", "Which element should wrap the main content that is unique to a page?",
  ["<main>", "<section>", "<div id=\"content\">", "<body-main>"],
  "<main> marks the dominant content of the page. There should be only one visible <main> per page.");

add("html", "Which element represents the footer of a page or a section?",
  ["<footer>", "<bottom>", "<end>", "<foot>"],
  "<footer> typically holds copyright, contact info or related links.");

add("html", "Which element is meant for self-contained content, such as a blog post, that could be distributed on its own?",
  ["<article>", "<aside>", "<span>", "<details>"],
  "<article> is for independent, reusable pieces of content: blog posts, news stories, forum posts.");

add("html", "Which of these is a void element (it has no closing tag)?",
  ["<input>", "<div>", "<span>", "<button>"],
  "Void elements such as <input>, <img>, <br> and <hr> cannot have any content.");

add("html", "What does this link do?",
  ["Scrolls to the element with id=\"top\" on the same page", "Opens a new page called top", "Downloads a file named top", "Sends an email to top"],
  "A href starting with # points to an element id on the current page.",
  "<a href=\"#top\">Back to top</a>");

add("html", "What does target=\"_blank\" on a link do?",
  ["Opens the link in a new tab or window", "Blocks the link", "Opens the link in the same frame", "Downloads the page"],
  "It opens a new browsing context. For external links also add rel=\"noopener\" for safety.");

add("html", "Which attribute makes a form field mandatory?",
  ["required", "mandatory", "needed", "validate"],
  "required is a boolean attribute. The browser blocks form submission while the field is empty.");

add("html", "Which element creates a dropdown list?",
  ["<select>", "<dropdown>", "<list>", "<input type=\"dropdown\">"],
  "<select> creates a dropdown, with one <option> element per choice.");

add("html", "Which element represents one choice inside a <select>?",
  ["<option>", "<choice>", "<item>", "<li>"],
  "Each <option> has a visible text and an optional value attribute that is sent with the form.");

add("html", "Which element creates a multi-line text input?",
  ["<textarea>", "<input type=\"multiline\">", "<text>", "<input type=\"textbox\">"],
  "<textarea> accepts several lines of text. <input type=\"text\"> accepts only one line.");

add("html", "Which input type displays a checkbox?",
  ["type=\"checkbox\"", "type=\"check\"", "type=\"tick\"", "type=\"boolean\""],
  "type=\"checkbox\" gives an on/off box. type=\"radio\" is for choosing one option from a group.");

add("html", "Radio buttons belong to the same group when they share which attribute?",
  ["name", "id", "class", "value"],
  "Radio buttons with the same name allow only one selection at a time. Each one should have its own value.");

add("html", "Which attribute shows a hint inside an empty input field?",
  ["placeholder", "hint", "tooltip", "default"],
  "placeholder text disappears when the user starts typing. It does not replace a <label>.");

add("html", "Which <form> attribute defines the URL that receives the submitted data?",
  ["action", "target", "href", "send"],
  "action is the URL for the request. method says how the data is sent (get or post).");

add("html", "Which form method appends the data to the URL as a query string?",
  ["get", "post", "put", "append"],
  "With method=\"get\" the data is visible in the URL (?name=Anna). post sends it in the request body.");

add("html", "Which element defines a table row?",
  ["<tr>", "<td>", "<th>", "<row>"],
  "<tr> is a table row. It contains <td> (data) or <th> (header) cells.");

add("html", "Which element defines a table header cell?",
  ["<th>", "<thead-cell>", "<td class=\"head\">", "<hd>"],
  "<th> is a header cell. It is bold and centered by default and helps screen readers understand the table.");

add("html", "Which element defines a normal data cell in a table?",
  ["<td>", "<tc>", "<cell>", "<data>"],
  "<td> means table data. It lives inside a <tr>.");

add("html", "Which element contains metadata such as the title and links to stylesheets?",
  ["<head>", "<header>", "<meta-box>", "<top>"],
  "<head> is not displayed. <header> is a visible section at the top of a page or article.");

add("html", "Which element sets the text shown in the browser tab?",
  ["<title>", "<h1>", "<meta name=\"tab\">", "<caption>"],
  "<title> in the <head> is the page title. It also appears in search results and bookmarks.");

add("html", "Which tag links an external CSS file to a page?",
  ["<link rel=\"stylesheet\" href=\"style.css\">", "<css src=\"style.css\">", "<style href=\"style.css\">", "<script src=\"style.css\">"],
  "<link rel=\"stylesheet\"> goes inside <head>. <style> is for CSS written directly in the HTML.");

add("html", "Which attribute on <html> declares the language of the page?",
  ["lang", "language", "locale", "charset"],
  "lang (for example lang=\"en\") helps screen readers pronounce text correctly and helps translation tools.");

add("html", "Which element groups inline text without adding any meaning?",
  ["<span>", "<div>", "<section>", "<p>"],
  "<span> is a generic inline container, mostly used as a hook for CSS or JavaScript.");

add("html", "Which of these elements is block-level by default?",
  ["<div>", "<span>", "<a>", "<strong>"],
  "Block elements start on a new line and take the full width. <span>, <a> and <strong> are inline.");

add("html", "Which element should you use to mark text that has stress emphasis?",
  ["<em>", "<br>", "<hr>", "<small>"],
  "<em> marks emphasis (usually shown in italics). <strong> marks strong importance.");

add("html", "Which element marks text of strong importance?",
  ["<strong>", "<big>", "<mark-important>", "<heavy>"],
  "<strong> is usually bold. It has meaning, whereas <b> is purely visual.");

add("html", "What is the correct syntax for an HTML comment?",
  ["<!-- comment -->", "// comment", "/* comment */", "# comment"],
  "HTML comments start with <!-- and end with -->. They are not displayed in the page.");

add("html", "Which attribute gives an element a unique identifier?",
  ["id", "class", "name", "key"],
  "An id must be unique in the document. It is used by anchors, labels, CSS (#id) and JavaScript.");

add("html", "Which attribute can be reused on many elements to group them for styling?",
  ["class", "id", "type", "group"],
  "Many elements can share the same class, and one element can have several classes separated by spaces.");

add("html", "Which attribute adds play/pause controls to a <video> element?",
  ["controls", "player", "buttons", "ui"],
  "controls is a boolean attribute that shows the browser's built-in player controls.");

add("html", "Which element is meant for a clickable button?",
  ["<button>", "<click>", "<btn>", "<press>"],
  "<button> can contain text and other elements, and is accessible by keyboard by default.");

add("html", "How do you stop a <button> inside a form from submitting the form?",
  ["type=\"button\"", "type=\"stop\"", "disabled=\"submit\"", "novalidate"],
  "Inside a form, a button defaults to type=\"submit\". type=\"button\" makes it do nothing by default.");

add("html", "What does the <section> element represent?",
  ["A thematic group of content, usually with a heading", "A comment area", "The page footer", "A section of CSS"],
  "<section> groups related content. If a generic container is all you need, use <div>.");

add("html", "What does the <aside> element represent?",
  ["Content that is only indirectly related to the main content, such as a sidebar", "The main navigation", "The page title", "A block of code"],
  "<aside> is for tangential content: sidebars, pull quotes, related links.");

add("html", "How do you read the value of this attribute in JavaScript?",
  ["element.dataset.level", "element.data.level", "element.getData(\"level\")", "element.level"],
  "Attributes starting with data- are available on the dataset object. data-level becomes dataset.level.",
  "<div id=\"card\" data-level=\"3\"></div>");

/* =====================================================
   CSS (50)
   ===================================================== */
add("css", "Which CSS property changes the text color?",
  ["color", "text-color", "font-color", "foreground"],
  "color sets the text color. background-color sets the background.");

add("css", "Which selector matches all elements with class=\"card\"?",
  [".card", "#card", "card", "*card"],
  "A dot is the class selector, # is the id selector, and a bare word matches an element type (for example div).");

add("css", "What is the correct order of the box model, from the content outwards?",
  ["content, padding, border, margin", "content, margin, border, padding", "padding, content, border, margin", "content, border, padding, margin"],
  "The content has padding around it, then a border, and margin on the outside.");

add("css", "What does display: flex do on a container?",
  ["Its children become flex items arranged along an axis", "The container becomes invisible", "Its children get absolute positioning", "The container gets scrollbars automatically"],
  "Flexbox makes it easy to lay out items in a row or column, with alignment and spacing.");

add("css", "What does box-sizing: border-box do?",
  ["width and height include padding and border", "Removes borders from all elements", "Puts the margin outside the border", "Makes all boxes square"],
  "With border-box an element with width: 200px really is 200px wide, even with padding and border. This makes sizing much easier.");

add("css", "Which unit is relative to the font size of the root element (<html>)?",
  ["rem", "em", "px", "vh"],
  "rem means root em. em is relative to the element's own (or parent's) font size, px is fixed, and vh is relative to the viewport height.");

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

add("css", "Which property sets the background color of an element?",
  ["background-color", "bgcolor", "color-background", "fill"],
  "background-color sets the background. The shorthand background can also set images, position and more.");

add("css", "Which property changes the size of the text?",
  ["font-size", "text-size", "font-style", "size"],
  "font-size accepts units such as px, rem and em. font-style is for italic or normal.");

add("css", "Which property adds space between an element's content and its border?",
  ["padding", "margin", "spacing", "gap"],
  "padding is the inner space. The element's background color also fills the padding.");

add("css", "Which property adds space outside an element's border?",
  ["margin", "padding", "outline", "border-spacing"],
  "margin is the outer space. Margins are transparent and can collapse vertically between blocks.");

add("css", "Which selector matches the element with id=\"main\"?",
  ["#main", ".main", "main#", "@main"],
  "# is the id selector. Ids should be unique in the page.");

add("css", "What does this selector match?",
  ["Every <p> inside a <div>, at any depth", "Only <p> elements that are direct children of <div>", "Every <div> and every <p>", "A <div> that has the class p"],
  "A space is the descendant combinator. It matches children, grandchildren and so on.",
  "div p { color: red; }");

add("css", "What does this selector match?",
  ["Only <p> elements that are direct children of a <div>", "Every <p> inside a <div>, at any depth", "A <div> followed by a <p>", "Every <div> and every <p>"],
  "The > symbol is the child combinator. It only matches direct children.",
  "div > p { color: red; }");

add("css", "What does the comma mean in this rule?",
  ["It applies the same declarations to both selectors", "It matches h2 only inside h1", "It matches h1 followed by h2", "It is a syntax error"],
  "A comma groups selectors, which saves you from repeating the same declarations.",
  "h1, h2 { color: navy; }");

add("css", "What does margin: 0 auto do on a block element that has a fixed width?",
  ["Centers it horizontally", "Centers it vertically", "Removes its width", "Makes it float right"],
  "auto margins on the left and right share the leftover space equally, which centers the block.");

add("css", "In what order are the values of this shorthand applied?",
  ["top, right, bottom, left (clockwise)", "left, top, right, bottom", "top, bottom, left, right", "bottom, left, top, right"],
  "Remember: clockwise from the top. With two values it is vertical then horizontal.",
  "margin: 10px 20px 30px 40px;");

add("css", "What does border-radius do?",
  ["Rounds the corners of an element", "Makes the border thicker", "Draws a circle around the text", "Sets the border color"],
  "A large border-radius such as 50% turns a square element into a circle.");

add("css", "What does visibility: hidden do?",
  ["Hides the element but it still takes up space", "Removes the element from the layout", "Makes the element transparent to clicks only", "Deletes the element from the DOM"],
  "display: none removes the element from the layout completely. visibility: hidden keeps its space.");

add("css", "What does display: none do?",
  ["Removes the element from the layout, so it takes no space", "Hides it but keeps its space", "Makes it transparent", "Moves it off screen"],
  "The element is not rendered and is skipped by screen readers too.");

add("css", "An element has position: absolute. Relative to what is it positioned?",
  ["The nearest ancestor that has a position other than static", "Always the browser window", "Its previous sibling", "Always its parent"],
  "If no positioned ancestor exists, it uses the initial containing block (roughly the page).");

add("css", "What does position: relative do?",
  ["Offsets the element from its normal position and creates a positioning context for children", "Removes it from the normal flow", "Fixes it to the viewport", "Makes its size relative to its parent"],
  "The element still occupies its original space. It is often used as the parent of an absolutely positioned child.");

add("css", "What does position: sticky do?",
  ["Behaves normally until a scroll threshold is reached, then sticks in place", "Glues the element to the bottom of the page", "Makes the element unselectable", "Prevents the element from being scrolled"],
  "Sticky headers use it together with top: 0.");

add("css", "What does position: fixed do?",
  ["Positions the element relative to the viewport, so it stays when scrolling", "Positions relative to the parent", "Prevents any changes to the element", "Positions it at the end of the document"],
  "Fixed elements stay in the same place on screen while the page scrolls.");

add("css", "What does the z-index property control?",
  ["The stacking order of overlapping elements", "The zoom level", "The transparency", "The order of items in a list"],
  "Higher values appear on top. It works on positioned elements and on flex or grid items.");

add("css", "Which property sets the space between flex or grid items?",
  ["gap", "spacing", "margin-between", "space"],
  "gap is supported by both flexbox and grid. It avoids extra margin on the first or last item.");

add("css", "Which declaration places flex items in a vertical column?",
  ["flex-direction: column", "flex-flow: vertical", "display: column", "align-items: column"],
  "The default is flex-direction: row.");

add("css", "Which declaration lets flex items move to the next line when there is not enough space?",
  ["flex-wrap: wrap", "flex-flow: break", "overflow: wrap", "display: wrap"],
  "By default flex items shrink and stay on one line (nowrap).");

add("css", "What does flex: 1 on a flex item usually do?",
  ["Lets the item grow to fill the available space", "Gives the item a width of 1px", "Makes the item the first one in order", "Disables flexbox on the item"],
  "flex: 1 is shorthand for growing and shrinking equally with the other items.");

add("css", "Which declaration creates a grid container?",
  ["display: grid", "grid: on", "layout: grid", "display: table-grid"],
  "Use grid-template-columns and grid-template-rows to define the tracks.");

add("css", "What does this declaration create?",
  ["Three columns of equal width", "A grid with three rows", "Three columns of 1px", "One column repeated three times in height"],
  "repeat(3, 1fr) repeats a track definition three times, each 1 fraction of the free space.",
  "grid-template-columns: repeat(3, 1fr);");

add("css", "What does the unit fr mean in CSS grid?",
  ["A fraction of the available space", "Fixed ratio in pixels", "Fractional rem", "Frame rate"],
  "1fr 2fr gives the second column twice the width of the first.");

add("css", "Which unit equals 1% of the viewport width?",
  ["vw", "vh", "%w", "rw"],
  "vw is viewport width and vh is viewport height.");

add("css", "Which property aligns text horizontally?",
  ["text-align", "align-text", "text-position", "font-align"],
  "text-align: center, left, right or justify.");

add("css", "Which property controls the space between lines of text?",
  ["line-height", "letter-spacing", "text-indent", "word-spacing"],
  "line-height of about 1.4–1.6 is comfortable for body text.");

add("css", "Which property makes text bold?",
  ["font-weight", "font-style", "text-bold", "text-decoration"],
  "font-weight: bold (or 700). font-style: italic is for slanted text.");

add("css", "Which property adds a shadow to an element's box?",
  ["box-shadow", "shadow", "element-shadow", "drop-shadow-box"],
  "box-shadow takes offsets, blur, spread and color.");

add("css", "How do you define and use a CSS custom property (variable)?",
  [":root { --brand: teal; }  a { color: var(--brand); }", "$brand: teal;  a { color:$brand; }", "var brand = teal;  a { color: brand; }", "@brand: teal;  a { color: @brand; }"],
  "Custom properties start with two dashes and are read with var(). They can be changed in JavaScript or in dark mode.");

add("css", "What does the transition property do?",
  ["Animates a change of a property smoothly over time", "Moves the element to another page", "Hides the element after a delay", "Loads a CSS file later"],
  "For example transition: background 0.3s makes a hover color change fade instead of snap.");

add("css", "Which at-rule defines the steps of a CSS animation?",
  ["@keyframes", "@animate", "@steps", "@motion"],
  "You define the steps in @keyframes and apply them with the animation property.");

add("css", "Which pseudo-element inserts generated content before an element's content?",
  ["::before", ":before-content", "::first", "::insert"],
  "::before needs a content property to show up. ::after works the same way at the end.");

add("css", "Which pseudo-class selects an element that is the first child of its parent?",
  [":first-child", ":first", ":start", ":initial"],
  ":first-child, :last-child and :nth-child(n) are structural pseudo-classes.");

add("css", "What does overflow: hidden do?",
  ["Clips content that does not fit inside the box", "Hides the whole element", "Adds scrollbars", "Shrinks the content to fit"],
  "overflow: auto adds scrollbars only when needed. overflow: scroll always shows them.");

add("css", "Two rules have the same specificity. Which one wins?",
  ["The one that appears later in the stylesheet", "The one that appears first", "The shorter one", "A random one"],
  "This is the “cascade” in Cascading Style Sheets: the last rule wins when everything else is equal.");

add("css", "What does !important do?",
  ["Makes a declaration override normal specificity rules", "Marks a rule as a comment", "Prevents a rule from being overridden by the browser", "Loads the rule first"],
  "It is best avoided because it makes the code harder to maintain.");

add("css", "What does object-fit: cover do for an image?",
  ["Fills the box while keeping the aspect ratio, cropping if needed", "Stretches the image to the box ignoring the ratio", "Shrinks the image to fit with empty bars", "Repeats the image"],
  "It is great for avatars and card images with a fixed size.");

add("css", "What does the opacity property do?",
  ["Sets transparency from 0 (invisible) to 1 (fully visible)", "Sets the blur of an element", "Sets how thick the border is", "Sets the brightness of the text"],
  "opacity applies to the element and all of its children.");

/* =====================================================
   JavaScript (50)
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
  "map creates a new array where the function has been applied to every element. The original array is not changed.",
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
  "=== compares both value and type. The number 3 and the string \"3\" have different types. (With == the result would be true.)",
  "3 === \"3\"");

add("js", "Which array method creates a new array with only the elements that pass a test?",
  ["filter()", "map()", "reduce()", "forEach()"],
  "filter keeps the elements for which the function returns true. map transforms elements, and reduce combines them into one value.");

add("js", "What does JSON.stringify(object) do?",
  ["Converts the object into a JSON string", "Converts a JSON string into an object", "Deletes all properties of the object", "Checks whether the object is empty"],
  "We use stringify before saving objects in localStorage, and JSON.parse to read them back.");

add("js", "Which keyword declares a block-scoped variable that can be reassigned?",
  ["let", "const", "define", "dim"],
  "Use let when the value will change, and const otherwise. Avoid var in modern code.");

add("js", "What does typeof \"hi\" return?",
  ["\"string\"", "\"text\"", "\"char\"", "\"String\""],
  "The typeof operator returns the name of the type as a lowercase string.");

add("js", "What is the result?",
  ["\"53\"", "8", "\"8\"", "NaN"],
  "When one operand is a string, + concatenates. So the number 3 is converted to \"3\" and joined.",
  "\"5\" + 3");

add("js", "What is the result?",
  ["2", "\"53\"", "\"2\"", "NaN"],
  "The - operator only works with numbers, so \"5\" is converted to the number 5 first.",
  "\"5\" - 3");

add("js", "What does Number(\"42\") return?",
  ["The number 42", "The string \"42\"", "NaN", "undefined"],
  "Number() converts a value to a number. Invalid input such as Number(\"abc\") gives NaN.");

add("js", "Which property gives the number of elements in an array?",
  ["length", "size", "count", "length()"],
  "length is a property, not a method, so there are no parentheses.");

add("js", "Which array method removes the last element and returns it?",
  ["pop()", "shift()", "splice()", "remove()"],
  "pop removes from the end. shift removes the first element.");

add("js", "Which array method removes the first element and returns it?",
  ["shift()", "pop()", "unshift()", "first()"],
  "shift removes from the beginning. unshift adds to the beginning.");

add("js", "Which method returns the first element that passes a test?",
  ["find()", "filter()", "search()", "first()"],
  "find returns one element (or undefined). filter returns an array of all matches.");

add("js", "Which array method returns true if at least one element passes the test?",
  ["some()", "every()", "has()", "any()"],
  "some stops as soon as one element passes. every requires all elements to pass.");

add("js", "Which array method returns true only if all elements pass the test?",
  ["every()", "some()", "all()", "each()"],
  "every returns true for an empty array, and false as soon as one element fails.");

add("js", "What is the result?",
  ["6", "[1, 2, 3]", "\"123\"", "0"],
  "reduce combines all elements into a single value. The second argument (0) is the start value.",
  "[1, 2, 3].reduce((sum, n) => sum + n, 0)");

add("js", "What does this expression return?",
  ["true", "false", "2", "undefined"],
  "includes checks whether the array contains the value.",
  "[1, 2, 3].includes(2)");

add("js", "Which method joins all array elements into a string?",
  ["join()", "concat()", "merge()", "toText()"],
  "[\"a\", \"b\"].join(\"-\") gives \"a-b\".");

add("js", "What does this expression return?",
  ["\"HELLO\"", "\"hello\"", "\"Hello\"", "undefined"],
  "Strings are immutable: toUpperCase returns a new string and does not change the original.",
  "\"Hello\".toUpperCase()");

add("js", "What does this expression return?",
  ["[\"a\", \"b\", \"c\"]", "\"a b c\"", "[\"a,b,c\"]", "3"],
  "split cuts a string into an array at each separator.",
  "\"a,b,c\".split(\",\")");

add("js", "Which syntax is a template literal that inserts the variable name into the text?",
  ["`Hello ${name}`", "\"Hello ${name}\"", "'Hello #{name}'", "\"Hello \" ++ name"],
  "Template literals use backticks and ${ } for expressions. They can also span several lines.");

add("js", "Which of these values is falsy?",
  ["0", "\"0\"", "[]", "{}"],
  "Falsy values: false, 0, \"\", null, undefined and NaN. The string \"0\", an empty array and an empty object are truthy.");

add("js", "What does the ?? operator do?",
  ["Returns the right side only if the left side is null or undefined", "Returns the right side if the left side is falsy", "Checks if two values are equal", "Throws an error if the left side is missing"],
  "0 ?? 5 gives 0, but 0 || 5 gives 5. That is the difference between ?? and ||.",
  "const name = input ?? \"Guest\";");

add("js", "What does Math.floor(4.9) return?",
  ["4", "5", "4.9", "4.0 as a string"],
  "Math.floor rounds down, Math.ceil rounds up, Math.round rounds to the nearest integer.");

add("js", "What does Math.random() return?",
  ["A number from 0 (inclusive) up to 1 (exclusive)", "An integer from 1 to 10", "A number from 0 to 100", "A random string"],
  "To get an integer from 0 to 9 use Math.floor(Math.random() * 10).");

add("js", "Which of these is a valid arrow function?",
  ["const add = (a, b) => a + b;", "const add = (a, b) -> a + b;", "const add => (a, b) { a + b };", "function => add(a, b) { return a + b; }"],
  "Arrow functions use =>. A single expression is returned automatically.");

add("js", "What does a function return if it has no return statement?",
  ["undefined", "null", "0", "An empty string"],
  "Without return, a function gives back undefined.");

add("js", "What does document.querySelector(\".card\") return?",
  ["The first element that matches, or null", "An array of all matching elements", "A string", "The number of matching elements"],
  "querySelector takes any CSS selector and returns only the first match.");

add("js", "What does document.querySelectorAll(\".card\") return?",
  ["A NodeList of all matching elements", "Only the first matching element", "An HTML string", "A boolean"],
  "A NodeList can be looped with forEach or converted to an array with Array.from or the spread operator.");

add("js", "Which property is the safe way to change the text of an element?",
  ["textContent", "innerHTML", "outerText()", "value.text"],
  "textContent treats the value as plain text. innerHTML parses HTML, which can create security problems.");

add("js", "How do you add the class \"active\" to an element?",
  ["element.classList.add(\"active\")", "element.class.add(\"active\")", "element.addClass(\"active\")", "element.className.push(\"active\")"],
  "classList has add, remove, toggle and contains.");

add("js", "How do you create a new <div> element in JavaScript?",
  ["document.createElement(\"div\")", "new Element(\"div\")", "document.newTag(\"div\")", "document.write(\"div\")"],
  "createElement makes the element but does not add it to the page until you append it.");

add("js", "How do you add a child element at the end of a parent element?",
  ["parent.appendChild(child)", "parent.add(child)", "parent.insert(child, end)", "child.appendTo(parent)"],
  "appendChild moves the child to the end of parent. parent.append(child) also works and accepts text.");

add("js", "What does event.preventDefault() do?",
  ["Stops the browser's default action, such as submitting a form", "Stops the event from bubbling up", "Deletes the event listener", "Blocks all other scripts"],
  "It is commonly used on form submit and link click events. stopPropagation stops bubbling.");

add("js", "What is event delegation?",
  ["Using one listener on a parent to handle events from its children", "Giving each child its own listener", "Sending events to another page", "Delaying an event by a few seconds"],
  "It works because events bubble up. It is efficient and also works for elements added later.");

add("js", "What does this code do?",
  ["Runs the function once after 1 second", "Runs the function every second", "Waits 1 second then stops the script", "Runs the function 1000 times"],
  "setTimeout runs once. setInterval repeats. clearTimeout and clearInterval cancel them.",
  "setTimeout(sayHi, 1000);");

add("js", "What does this code do?",
  ["Runs the function repeatedly, every second", "Runs the function once after 1 second", "Runs the function 1000 times immediately", "Does nothing"],
  "Use clearInterval(id) to stop it. The return value of setInterval is the id.",
  "setInterval(tick, 1000);");

add("js", "What does JSON.parse(text) do?",
  ["Converts a JSON string into a JavaScript value", "Converts an object into a JSON string", "Checks whether a string is valid HTML", "Splits a string into words"],
  "JSON.parse throws an error if the text is not valid JSON, so wrap it in try/catch when reading user data.");

add("js", "What does localStorage.getItem(\"missing\") return when the key does not exist?",
  ["null", "undefined", "An empty string", "An error"],
  "getItem returns null for a missing key. Remember to handle that case before using JSON.parse.");

add("js", "What does typeof null return?",
  ["\"object\"", "\"null\"", "\"undefined\"", "\"empty\""],
  "This is a famous historical bug in JavaScript that was never fixed. Check for null with value === null.");

add("js", "Which operator is the strict “not equal” comparison?",
  ["!==", "!=", "=/=", "<>"],
  "!== compares value and type. Prefer === and !== to avoid surprising type conversions.");

add("js", "What does the spread syntax do in this code?",
  ["Creates a shallow copy of the array", "Deletes the array", "Sorts the array", "Creates a reference to the same array"],
  "The new array is separate, so changing the copy does not change the original (but nested objects are shared).",
  "const copy = [...original];");

add("js", "What does this code print?",
  ["20", "10", "[10, 20]", "undefined"],
  "Array destructuring assigns values by position: x is 10 and y is 20.",
  "const [x, y] = [10, 20];\nconsole.log(y);");

add("js", "What does Array.isArray([]) return?",
  ["true", "false", "\"array\"", "undefined"],
  "typeof [] gives \"object\", so use Array.isArray to detect arrays reliably.");