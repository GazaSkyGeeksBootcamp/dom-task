// =========================
// ✅ Task 1: DOM Archaeologist
// =========================

// 1.1 — Get the tag name of the LAST element child of <main>
const main = document.body.children[1]; // <main>
const lastChild = main.lastElementChild; // <aside>
console.log("1.1 Last element child of <main>:", lastChild.tagName);

// 1.2 — Number of ELEMENT children in <section>
const section = main.firstElementChild; // <section>
console.log(
  "1.2 Number of element children in <section>:",
  section.children.length
);

// 1.3 — Difference between childNodes and children
const totalNodes = section.childNodes.length;
const elementNodes = section.children.length;
console.log("1.3 Difference:", totalNodes - elementNodes);
// childNodes = includes all nodes (text, comment, elements)
// children = only element nodes
// => difference = usually from text nodes (indentation/line breaks)

// 2.1 — nodeType and nodeName of first node in body.childNodes
const firstNode = document.body.childNodes[0];
console.log("2.1 nodeType:", firstNode.nodeType); // 3 = Text Node
console.log("2.1 nodeName:", firstNode.nodeName); // "#text"

// 2.2 — First paragraph is a sibling of the second?
const firstP = section.children[0];
const secondP = section.children[1];
console.log("2.2 Is sibling?", firstP.nextElementSibling === secondP);

// Twist — Unexpected text nodes (usually spaces/indentation)
section.childNodes.forEach((node, i) => {
  if (node.nodeType === 3 && node.textContent.trim() === "") {
    console.log(`Twist: Empty text node at index ${i}`);
  }
});

// =========================
// ✅ Task 2: Synthetic DOM Injection
// =========================

// Step 1 — Create elements
const cardDiv = document.createElement("div");
cardDiv.className = "card";
cardDiv.dataset.role = "admin"; // data-role="admin"

const h2 = document.createElement("h2");
h2.textContent = "Access Panel";

const p = document.createElement("p");
p.textContent = "Authenticated";

// Step 2 — Build and append
cardDiv.appendChild(h2);
cardDiv.appendChild(p);
document.body.appendChild(cardDiv);

// Step 3 — Log data-role (as JS property)
console.log("2.3 data-role:", cardDiv.dataset.role);

// Step 4 — Change paragraph text (via property)
p.textContent = "Welcome back, Admin";

// Step 5 — Add classes
cardDiv.classList.add("authenticated", "highlight");

// Step 6 — Verify and remove "card" class
if (cardDiv.classList.contains("card")) {
  cardDiv.classList.remove("card");
}
console.log("2.4 Final class list:", cardDiv.className);
