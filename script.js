const myDiv = document.getElementById("myDiv");

const header = document.createElement("h1");
myDiv.append(header);
header.innerHTML = "Welcome to DOM homework";

const paragraph = document.createElement("p");
myDiv.append(paragraph);
paragraph.innerHTML = "This is your first DOM homework assignment";

let list = document.createElement("ul");
myDiv.append(list);
const listItem1 = document.createElement('li');
listItem1.innerHTML = "Any";
const listItem2 = document.createElement('li');
listItem2.innerHTML = "Item";
const listItem3 = document.createElement('li');
listItem3.innerHTML = "Of your choosing";
list.append(listItem1, listItem2, listItem3)

header.className = "highlight"

let highlightedElements = Array.from(document.getElementsByClassName("highlight"));
highlightedElements.forEach(element => {element.style.backgroundColor = "green";});

const button = document.createElement("button");
button.textContent = "Add new list item"
document.body.appendChild(button);

let itemNumber = 1;
button.addEventListener('click', function () {
    let li = document.createElement("li");
    li.textContent = "New List Item " + itemNumber;
    li.style.color = "#" + Math.floor(Math.random()*16777215).toString(16).padStart(6,"0");
    list.append(li);

    itemNumber++;
});

myDiv.addEventListener("click", function () {
    myDiv.style.backgroundColor = "#" + Math.floor(Math.random()*16777215).toString(16).padStart(6,"0");

})