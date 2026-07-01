const greeting = document.getElementById("greeting");
const input = document.getElementById("name");
const button = document.getElementById("btn");

button.addEventListener("click", () => {

    let userName = input.value.trim();

    if(userName === ""){
        greeting.textContent = "Hello";
    }else{
        greeting.textContent = `Hello, ${userName}`;
    }

});

const boxes = document.querySelectorAll(".box");

boxes.forEach(box => {

    box.addEventListener("click", () => {

        box.style.backgroundColor = box.id;
        box.style.color = "white";

        if(box.id === "yellow"){
            box.style.color = "black";
        }

    });

});