// Task 1: DOM Archaeologist
const body = document.body;

// Task 1.1
console.log(
  "The tag name of the last element child of <main>: ",
  body.lastElementChild.tagName
);

console.log(
  "The number of element children in <section>: ",
  body.children.length
);

console.log(
  "The difference in length between childNodes and children of <section>: ",
  body.childNodes.length - body.children.length
);
console.log("ChildNodes length: ", body.childNodes.length);
console.log("Children of <section> length: ", body.children.length);

// Task 1.2
console.log("First node type: ", body.childNodes[0].nodeType);
console.log("First node name: ", body.childNodes[0].nodeName);

const section = body.children[1].children[0];
const p1 = section.children[0];
const p2 = section.children[1];
console.log(
  "First and second paragraphes are siblings: ",
  p1.nextElementSibling === p2
);

// Twist
console.log("Unexpected text nodes: ");
body.childNodes.forEach((node, index) => {
  if (node.nodeType === 3 && node.textContent.trim() !== "") {
    console.log(`Text node at index ${index}: "${node.textContent}"`);
  }
});

// --------------------
// --------------------
// --------------------
// Task 2
// Task 2.1
const div = document.createElement("div");
div.className = "card";
div.dataset.role = "admin";
const h2 = document.createElement("h2");
h2.textContent = "Access Panel";
const p = document.createElement("p");
p.textContent = "Authenticated";
div.appendChild(h2);
div.appendChild(p);
document.body.appendChild(div);

// Task 2.2
// Task 2.2.1
console.log("data-role property:", div.dataset.role);
// Task 2.2.2
p.textContent = "Welcome back, Admin";
// Task 2.2.3
div.classList.add("authenticated", "highlight");
// Task 2.2.Challenge
if (div.classList.contains("card")) {
  div.classList.remove("card");
}
