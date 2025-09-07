let ellipsis = document.querySelector("#elipsis");
let ellipsisOptions = document.querySelector("#menu");
let body = document.querySelector("body"); // Fixed: use "body" not "#body
let addtask=document.querySelector("#addtask");
let container=document.querySelector("#container");
let idnum=0;

ellipsis.addEventListener("click", (e) => {
    e.stopPropagation(); // Prevent this click from triggering body click
    let currentVisibility = getComputedStyle(ellipsisOptions).visibility;
    if (currentVisibility === "hidden") {
        ellipsisOptions.style.visibility = "visible";
    } else {
        ellipsisOptions.style.visibility = "hidden";
    }
});

body.addEventListener("click", () => {
    ellipsisOptions.style.visibility = "hidden";
});

addtask.addEventListener("click", ()=>{
    let tasktoadd = prompt("Enter The Task:");
    let taskitem=document.createElement("div");
    taskitem.id=`taskitem-${idnum}`;
    taskitem.classList.add("taskitem");

    const taskelement=document.createElement("div");
    taskelement.textContent= tasktoadd;
    taskelement.classList.add("taskadd");
    taskitem.appendChild(taskelement);

    const innerdiv=document.createElement("input");
    innerdiv.type="checkbox";
    innerdiv.classList.add("inputbox");
    taskitem.appendChild(innerdiv);

    const icon = document.createElement("i");
    icon.classList.add("fa-solid", "fa-pen-to-square"); // Add Font Awesome classes
    icon.style.color = "#ffffff"; // Add white color style
    icon.style.cursor = "pointer"; // Make it look clickable

    taskitem.appendChild(icon);

    const icon1 = document.createElement("i");
    icon1.classList.add("fa-solid","fa-xmark");
    icon1.style.color = "#ffffff"; // Add white color style
    icon1.style.cursor = "pointer"; // Make it look clickable
    taskitem.appendChild(icon1);

    container.appendChild(taskitem);
    idnum++;

} );





