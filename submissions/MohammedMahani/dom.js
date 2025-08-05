const body = document.body;

console.log(body.lastElementChild);
console.log(body.children.length);
console.log(body.childNodes.length);

console.log(body.childNodes.length - body.children.length);

console.log("type ", body.childNodes[0].nodeType);
console.log("name ", body.childNodes[0].nodeName);

// second paragraph and first paragraph are sibling
const main = body.children[1];
const section = main.children[0];
const firstPara = section.children[0];
const secondPara = section.children[1];

if (firstPara.nextElementSibling === secondPara) {
  console.log("Both paragraphs are sibling!!");
} else "not sibling";


//i tried to answer the twist, but tbh i saw the answer from chatgpt and i still didnt understand XD


// Task 2

const newDiv = document.createElement("div");
newDiv.classList.add("card");
newDiv.setAttribute("data-role", "admin");

const newTitle = document.createElement("h2");
newTitle.textContent = "Access Panel";
newDiv.append(newTitle);

const newParaghraph = document.createElement("p");
newParaghraph.textContent = "Authenticated";
newDiv.append(newParaghraph);

newParaghraph.textContent = "Welcome back, Admin";

newDiv.classList.add("authenticated");
newDiv.classList.add("highlight");

newDiv.classList.contains("card");
newDiv.classList.remove("card");

document.body.prepend(newDiv);

console.log(newDiv.dataset.role);

