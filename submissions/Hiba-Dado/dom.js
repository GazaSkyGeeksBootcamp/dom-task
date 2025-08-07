// Task 1: DOM Archaeologist

// 1. Starting from document.body, write code that logs (in order):
// - The tag name of the last element child of <main>, using only navigation properties (no query selectors).
const mainElement = document.body.children[1]; // main
const lastChildOfMain = mainElement.children[mainElement.children.length - 1];
console.log(lastChildOfMain.tagName); // "ASIDE"

// - The number of element children in <section> (not text nodes).
const numberOfChildren = mainElement.children.length;
console.log(numberOfChildren); 

// - The difference in length between childNodes and children of <section>. Explain why they differ.
const childNodesCount = mainElement.childNodes.length;
const childrenCount = mainElement.children.length;
console.log(childNodesCount - childrenCount);

// 2. Determine:
// - What is the nodeType and nodeName of the first node in document.body.childNodes?
const firstNode = document.body.childNodes[0];
console.log(firstNode.nodeType); // 3 = TEXT_NODE
console.log(firstNode.nodeName);

// - Is the first paragraph a sibling of the second, or a descendant?
const sectionElement = mainElement.children[0]; // section
const firstPar = sectionElement.children[0];
const secondPar = sectionElement.children[1];
console.log(firstPar.nextElementSibling === secondPar); // true

// Twist:
// Can you find any unexpected text nodes in the DOM structure? Log them and explain their origin.
for (let node of document.body.childNodes) {
  if (node.nodeType === 3) {
    console.log("Unexpected text node:", node.textContent);
  }
}
//there are text nodes just because of spaces or line breaks in the HTML, So even if there’s no real text, the browser still counts them.

//  Task 2: Synthetic DOM Injection

//Using only DOM methods, construct this structure in memory, then attach it to the page:
/*<div class="card" data-role="admin">
  <h2>Access Panel</h2>
  <p>Authenticated</p>
</div>*/
const cardDiv = document.createElement('div');
cardDiv.className = 'card';
cardDiv.dataset.role = 'admin';

const h2Element = document.createElement('h2');
h2Element.textContent = 'Access Panel';

const pElement = document.createElement('p');
pElement.textContent = 'Authenticated';

cardDiv.appendChild(h2Element);
cardDiv.appendChild(pElement);
document.body.appendChild(cardDiv);

// - Log the value of the data-role as a JS property, not via `.getAttribute`.
console.log("The value of the data-role", cardDiv.dataset.role); // "admin"

// - Change the paragraph text to "Welcome back, Admin" using a property, not a method.
pElement.textContent = "Welcome back, Admin";

// - Add two classes to the div: "authenticated" and "highlight" using `classList`.
cardDiv.classList.add('authenticated', 'highlight');

// Challenge:
// Use `classList.contains()` to verify that "card" still exists, and remove it while keeping the others.
if (cardDiv.classList.contains('card')) {
    console.log("The class 'card' exists.");
    cardDiv.classList.remove('card');
}
