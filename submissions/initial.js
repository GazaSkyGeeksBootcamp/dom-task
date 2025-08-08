// Starting from document.body, write code that logs (in order):
// The tag name of the last element child of
// , using only navigation properties (no query selectors).

console.log(document.body.lastElementChild);



//The number of element children in
//(not text nodes).

console.log(document.body.children.length);



//The difference in length between childNodes and children of

//. Explain why they differ.

console.log("childNodes:", document.body.childNodes.length);
console.log("children:", document.body.children.length);
console.log("difference:", document.body.childNodes.length - document.body.children.length);


//. Explain why they differ.

// The difference between childNodes and children is that childNodes includes all node types,
//  such as elements and text nodes (including whitespace), 
//  while children includes only actual HTML element nodes.
// Therefore, the number of childNodes is larger because it counts text nodes 
// that are not counted in children.


//Determine:
//What is the nodeType and nodeName of the first node in document.body.childNodes?

const firstNode = document.body.childNodes[0];
console.log("nodeType:", firstNode.nodeType);
console.log("nodeName:", firstNode.nodeName);


//Is the first paragraph a sibling of the second, or a descendant?

const main = document.body.children[1];       
const section = main.firstElementChild;          
const firstParagraph = section.firstElementChild; 
const secondParagraph = firstParagraph.nextElementSibling;

console.log(firstParagraph.parentNode === secondParagraph.parentNode); // true




//Twist:
//Can you find any unexpected text nodes in the DOM structure? Log them and explain their origin.

const firstTextNode = document.body.childNodes[0];
const secondTextNode = document.body.childNodes[2];

if (firstTextNode.nodeType === 3) {
  console.log('First text node:', firstTextNode.textContent.trim());
}

if (secondTextNode.nodeType === 3) {
  console.log('Second text node:', secondTextNode.textContent.trim());
}

//هناك عقد نصية غير متوقعة في الـ DOM بسبب وجود فراغات وأسطر جديدة بين عناصر HTML في ملف الصفحة.
//هذه الفراغات تُعتبر نصوصًا داخل DOM لكنها غير مرئية للمستخدم،
// وتظهر عند استخدام childNodes لأنها تشمل كل العقد، سواء كانت عناصر أو نصوص.




//Task 2: Synthetic DOM Injection
//Log the value of the data-role as a JS property, not via .getAttribute.

const card = document.createElement('div');
card.classList.add('card');
card.dataset.role = 'admin';

const title = document.createElement('h2');
title.textContent = 'Access Panel';

const status = document.createElement('p');
status.textContent = 'Authenticated';

card.appendChild(title);
card.appendChild(status);

document.body.appendChild(card);

console.log(card.dataset.role);


//Change the paragraph text to "Welcome back, Admin" using a property, not a method.

const paragraph = document.createElement('p');
paragraph.textContent = 'Authenticated';

paragraph.textContent = "Welcome back, Admin";
//status.textContent = "Welcome back, Admin";



//Add two classes to the div: "authenticated" and "highlight" using classList.

card.classList.add('authenticated', 'highlight');



//Challenge:
//Use classList.contains() to verify that "card" still exists, and remove it while keeping the others.

if (card.classList.contains('card')) {
  card.classList.remove('card');
}
