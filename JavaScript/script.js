//this is the JavaScript file for the project. You can add any interactivity or dynamic behavior here. For example, you can add event listeners to buttons, manipulate the DOM, or fetch data from an API.

function showMessage(){
    alert("Welcome to our website L&T Edutech!!!");
}

function learnMore(){
    alert("Explore our programs and services!!");
}


function subcribe(){
    alert("Thank you for subcribing!!.")
}

document.querySelector("form").onsubmit= function(event){
    let name = document.querySelector("input[type='text']").value;
    let email = document.querySelector("input[type='email']").value;
    let message = document.querySelector("textarea").value;

    if(name === "" || email === "" || message === ""){
        alert("Please fill in all fields before submitting.");
    } else {
        alert("Thank you for contacting us, " + name + "! We will get back to you soon.");
        document.querySelector("form").reset();
    }
}

function searchSection(){
    let input= document.getElementById("searchInput").value.toLowerCase();
    if(input.includes("home")){
        document.getElementById("banner").scrollIntoView({
            behavior:"smooth"
        });
    }
    else if(input.includes("about")){
    document.getElementById("about").scrollIntoView({
        behavior:"smooth"
    });
    }
    else if(input.includes("services")){
        document.getElementById("services").scrollIntoView({
            behavior:"smooth"
        });
    }
    else if(input.includes("contact")){
        document.getElementById("contact").scrollIntoView({
            behavior:"smooth"
        });
    }

    else{
        alert("Section not found!!!");
    }
}

document.getElementById("searchInput").addEventListener("keypress", function(event){
    if(event.key==="Enter"){
        searchSection();
    }
});