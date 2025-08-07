// Task 1: DOM Archaeologist
  
// The tag name of the last element child  <main>
const main = document.body.children[1]

console.log(main.lastElementChild.tagName)

// The number of element children in <section>
console.log(main.firstElementChild.children.length) // 2


// The difference in length between childNodes and children of  <section>

const childNodeCount = main.firstElementChild.childNodes.length 
const childrenCount = main.firstElementChild.children.length

console.log(childNodeCount - childrenCount )  // 3
    //  ==> its 3 because childNodeCount counts the texts like new line , comments , not only the elements like "childrenCount"



// What is the nodeType and nodeName of the first node in document.body.childNodes?

const firstNode = document.body.childNodes[0]

console.log(firstNode.nodeName) // text ==> text node
console.log(firstNode.nodeType) // 3 ==> after searching , 3 means its a new line or space


//  Is the first paragraph a sibling of the second, or a descendant?

// ==> of course , because they have the same parent <section>


// #### Twist:

// Can you find any unexpected text nodes in the DOM structure? Log them and explain their origin.

// ==> YES , the new line and the spaces between elements consider as a text node like between the main and header


// -----------------------------------------------------------------------------
// -----------------------------------------------------------------------------


//  Task 2: Synthetic DOM Injection

// Using only DOM methods, construct this structure in memory, then attach it to the page

const cardDiv = document.createElement("div")
cardDiv.classList.add("card")
cardDiv.dataset.role = "admin"


const heading2 = document.createElement("h2")
heading2.textContent = "Access Panel"

const paragraph = document.createElement("p")
paragraph.textContent = "Authenticated"


cardDiv.appendChild(heading2)
cardDiv.appendChild(paragraph)

document.body.appendChild(cardDiv)



// Log the value of the data-role as a JS property, not via .getAttribute.

console.log(cardDiv.dataset.role)


// Change the paragraph text to "Welcome back, Admin" using a property, not a method.
paragraph.textContent = "Welcome back, Admin"

// Add two classes to the div: "authenticated" and "highlight" using classList.

cardDiv.classList.add("authenticated" , "highlight")


// Challenge:
// Use classList.contains() to verify that "card" still exists, and remove it while keeping the others.

if (cardDiv.classList.contains("card")) {
  cardDiv.classList.remove("card")
}


