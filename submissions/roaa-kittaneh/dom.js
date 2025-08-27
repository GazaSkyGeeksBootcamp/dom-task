//task 1

//1
console.log(document.body.lastElementChild.tagName);
console.log("//////////////////////////////////")
//2
 console.log( document.body.children.length);
 
 console.log("//////////////////////////////////")

 
 //3
 console.log(document.body.childNodes.length)
   console.log(document.body.children.length)
   console.log(document.body.childNodes.length - document.body.children.length)
   
   // Explain why they differ

//childNodes:بتشمل كل اشي من عناصر وعقد نصية وكومنتس
//اما التانية بتشمل فقط العناصر وبتتجاهل الباقي زي العقد النصية

   console.log("//////////////////////////////////")

//4
console.log(document.body.childNodes[0].nodeType)
console.log(document.body.childNodes[0].nodeName)

console.log("//////////////////////////////////")

//Is the first paragraph a sibling of the second, or a descendant?

//اخوة لانه لهم نفس الاب الفقرتين جوا السيكشن وليس بداخل بعض لذلك يعتبرو اخوة

const p1=document.querySelector('#p1');


console.log(p1.parentElement === p1.nextElementSibling.parentElement);

//Can you find any unexpected text nodes in the DOM structure? Log them and explain their origin
   
//yes , example: between main and script and it is come from  line breaks



console.log( document.body.lastElementChild.previousSibling);


document.body.childNodes.forEach(node => {
  console.log("Node:", node.nodeName, " Value:", JSON.stringify(node.nodeValue));
});



console.log("////////////////////////////////// task 2")





//task 2
//1
const div =document.createElement('div');

const head =document.createElement('h2');
const para =document.createElement('p');


div.className='card';              
div.dataset.role ='admin';          
head.textContent ='Access Panel';
para.textContent ='Authenticated';
//2
div.appendChild(head);
div.appendChild(para);


document.body.appendChild(div);
//3
console.log(div.dataset.role);
//4 
para.textContent='welcome back,Admin';
//5
div.classList.add('authenticated', 'highlight');
//6

if (div.classList.contains('card')) {
  div.classList.remove('card');
}


console.log(div.classList.value); 