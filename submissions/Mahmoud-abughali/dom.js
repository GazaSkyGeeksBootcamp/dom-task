// Task 1


const lastTagName = document.body.lastElementChild.tagName;
console.log(`last tag Name is  :${lastTagName}`)

const NumberOfElements = document.body.children.length
console.log(`The Number of elemnts is : ${NumberOfElements}`)

const ChildNodesNumber = document.body.childNodes.length
const ChildNumber = document.body.children.length;
const diffBetween = ChildNodesNumber - ChildNumber
console.log(`The Diffrent Between  childNodes and children is${diffBetween}`)
/*
childNodes includes all  nodes elements and text
but children includes only elements nods
*/
console.log(`childNodes includes all  nodes elements and text
but children includes only elements nods`)

const FirstNode = document.body.childNodes[0];

console.log(`node type For the first Node ${FirstNode.nodeType}`)
console.log(`node name For the first Name ${FirstNode.nodeName}`)

const FirstP = document.querySelector('p');
const siplingp = FirstP.nextElementSibling;

console.log(`Sibings? ${FirstP.parentElement === siplingp.parentElement}`)

// The twist
document.body.childNodes.forEach((node) => {
  if (node.nodeType === 3) {
    console.log(`unexpected ${node}`)
  }
})

// Task 2

const div = document.createElement("div");
div.className = "card";
div.dataset.role = "admin";

const h2 = document.createElement("h2");
h2.textContent = "Access Panel";
div.appendChild(h2);

const p = document.createElement("p");
p.textContent = "Authenticated";
div.appendChild(p);

document.body.appendChild(div);


console.log("data-role :", div.dataset.role);

p.textContent = "Welcome back, Admin";

div.classList.add("authenticated", "highlight");


if (div.classList.contains("card")) {
  console.log(`card still exist`)
  div.classList.remove("card");
}

console.log(div.className);






