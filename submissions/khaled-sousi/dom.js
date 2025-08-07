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



