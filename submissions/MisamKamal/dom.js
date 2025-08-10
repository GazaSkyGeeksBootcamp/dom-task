// Task 1:
// 1. Starting from document.body, write code that logs (in order):

// - The tag name of the last element child of <main>, using only navigation properties (no query selectors).
let lastElementMain = document.body.children[1].lastElementChild.tagName;
console.log(lastElementMain);
// - The number of element children in <section> (not text nodes).
let numElementSection = document.body.children[1].children[0].children.length;
console.log(numElementSection);
// - The difference in length between childNodes and children of <section>. Explain why they differ.
let childNodesLength = document.body.childNodes.length;
console.log(`The # of elements using childNodes ${childNodesLength}`);
let childrenLength = document.body.children.length;
console.log(`The # of elements using children ${childrenLength}`);
console.log(`The difference in length: ${childNodesLength - childrenLength}`);
// why they differ?
// `childNodes` returns elements and text nodes (like line breaks),
// while `children` returns only element nodes.

// #### Twist:
// Can you find any unexpected text nodes in the DOM structure? Log them and explain their origin.
// Yes, we can check this using nodeType. If it returns 3, it's a text node.
let nodes = document.body.childNodes;
let nodes_length = document.body.childNodes.length;
for (let i = 0; i < nodes_length; i++) {
  if (nodes[i].nodeType == 3) {
    console.log(
      `its an unexpected text node ${nodes[i]} and its in index ${i}`
    );
  } else if (nodes[i].nodeType == 1) {
    console.log(
      `its an element node ${nodes[i].tagName} and its in index ${i}`
    );
  } else {
    console.log(
      `its a comment or document node ${nodes[i]} and its in index ${i}`
    );
  }
}
// **********************************************************************************************************
// Task2:

// ```html
// <div class="card" data-role="admin">
//   <h2>Access Panel</h2>
//   <p>Authenticated</p>
// </div>
// ```

// After appending it to the document body:
let script=document.querySelector('script');
let div=document.createElement('div');
div.classList.add('card');
div.setAttribute('data-role','admin');
script.before(div);
h2=document.createElement('h2');
h2.innerText="Access Panel";
div.insertAdjacentElement('afterbegin',h2);
p=document.createElement('p');
p.innerText="Authenticated";
div.insertAdjacentElement('beforeend',p);
console.log(document.body);
// - Log the value of the data-role as a JS property, not via `.getAttribute`.
console.log(div.dataset.role);
// - Change the paragraph text to "Welcome back, Admin" using a property, not a method.
div.dataset.role="Welcome back";
console.log(div.dataset.role);
// - Add two classes to the div: "authenticated" and "highlight" using `classList`.
div.classList.add("authenticated","highlight");
// ### Challenge:
// Use `classList.contains()` to verify that "card" still exists, and remove it while keeping the others.
if(div.classList.contains("card")){
  div.classList.remove("card");
  console.log("successfully removed The card");
}



