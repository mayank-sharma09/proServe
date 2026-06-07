// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if(menuBtn){
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// Contact Form Validation

const form = document.getElementById("contactForm");

if(form){

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const name =
        document.getElementById("name").value.trim();

        const email =
        document.getElementById("email").value.trim();

        const phone =
        document.getElementById("phone").value.trim();

        const message =
        document.getElementById("message").value.trim();

        const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(name === ""){
            alert("Please enter your name");
            return;
        }

        if(!emailPattern.test(email)){
            alert("Please enter a valid email");
            return;
        }

        if(phone.length < 10){
            alert("Please enter a valid phone number");
            return;
        }

        if(message.length < 10){
            alert("Message should be at least 10 characters");
            return;
        }

        alert("Message sent successfully!");

        form.reset();

    });

}

// Smooth Scroll

document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(
            this.getAttribute("href")
        ).scrollIntoView({
            behavior:"smooth"
        });

    });

});