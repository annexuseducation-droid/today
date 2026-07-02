const search = document.getElementById("search");

const cards = document.querySelectorAll(".card");

search.addEventListener("keyup", function () {

    let value = search.value.toLowerCase();

    cards.forEach(card => {

        let name = card.querySelector("h3").innerText.toLowerCase();

        if (name.includes(value)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});

document.querySelectorAll(".cart").forEach(button=>{

button.addEventListener("click",()=>{

alert("Item added to cart!");

});

});

document.querySelectorAll(".wish").forEach(button=>{

button.addEventListener("click",()=>{

button.classList.toggle("active");

if(button.classList.contains("active")){

button.style.background="#ff4d6d";
button.style.color="white";

}else{

button.style.background="#ffd6de";
button.style.color="#ff4d6d";

}

});

});

window.addEventListener("scroll",()=>{

document.querySelectorAll(".card").forEach(card=>{

const position=card.getBoundingClientRect().top;

if(position<window.innerHeight-100){

card.style.opacity="1";
card.style.transform="translateY(0px)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(50px)";
card.style.transition="0.7s";

});