const inputBox = document.querySelector("#text-box");
const listContainer = document.querySelector("#list-container");
const  addBtn = document.querySelector('button') 
addBtn.addEventListener("click",(e) => {
    if(inputBox.value === ''){
        alert("You must write something!")
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        // let span = document.createElement("span");
        // span.innerHTML = '<img src="images/remove.png" alt="delete" width="">';
        // li.appendChild(span);

        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
})

listContainer.addEventListener('click', (e) => {
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
},false )

function saveData(){
    localStorage.setItem("data" , listContainer.innerHTML);
}
function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");

}

console.log(inputBox)
