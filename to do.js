let inputBox = document.getElementById("input");
let addBtn = document.getElementById("btn");
let listContainer = document.getElementById("list");

function addItem(){
    if(inputBox.value === ""){
        return alert("Please write your task");
    }
    else{
        let li = document.createElement("li");
        li.textContent = inputBox.value;
        li.classList.add("list-item");

        let delBtn = document.createElement("button");
        delBtn.textContent = "X";
        delBtn.classList.add("del-btn");

        delBtn.addEventListener("click",() =>{
            listContainer.removeChild(li);
        });

        listContainer.appendChild(li);
        li.appendChild(delBtn);
        inputBox.value = "";
    }
}
addBtn.addEventListener("click", addItem);