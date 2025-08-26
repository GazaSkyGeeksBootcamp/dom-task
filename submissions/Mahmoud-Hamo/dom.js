// Task 1
// 1
console.log(document.body.lastElementChild.tagName);

// 2
console.log(document.body.children.length);

// 3
console.log(document.body.children.length); // 2
console.log(document.body.childNodes.length); // 4

// the 'children' query get NodeList with only element children(element node) who has the tag <> , not
// text node like like text inside the element or newlines and spaces.
// but childNodes query returns a NodeList of all child nodes, including text nodes.

// 4
console.log(document.body.childNodes[0].nodeType); // 3 --> means text node, according to standard nodeType number
console.log(document.body.childNodes[0].nodeName); // #text --> name of the text nodes
const first = document.querySelector("section p:first-of-type");
const second = document.querySelector("section p:last-of-type");
if (first.parentNode === second.parentNode) {
  console.log("The two <p> elements are siblings.");
}
// the first paragraph a sibling of the second, because both paragraphs are direct children of the same <section>

// 5
function unexpectedNodes(node) {
  node.childNodes.forEach((child) => {
    if (child.nodeType === 3) {
      console.log(JSON.stringify(child.nodeValue));
    }
    unexpectedNodes(child);
  });
}

unexpectedNodes(document.body);

// the origin of this text nodes is whitespace and newlines between elements in HTML code.

// Task 2
const structure = document.createElement("div");
structure.classList.add("card");
structure.dataset.role = "admin";

const title = document.createElement("h2");
title.textContent = "Access Panel";

const paragraph = document.createElement("p");
paragraph.textContent = "Authenticated";

structure.prepend(title, paragraph);
document.body.prepend(structure);

// 1
console.log(structure.dataset.role);

// 2
paragraph.textContent = "Welcome back, Admin";

// 3
structure.classList.add("authenticated", "highlight");

// 4
console.log(structure.classList.contains("card")); // true
if (structure.classList.contains("card")) {
  structure.classList.remove("card");
}
console.log(structure.classList.contains("card")); // false
