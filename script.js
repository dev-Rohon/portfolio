/*=========================================================
                LOADER
=========================================================*/

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    setTimeout(() => {

        loader.classList.add("hidden");

    }, 800);

});


/*=========================================================
                MOBILE MENU
=========================================================*/

const menuBtn = document.querySelector(".menu-btn");

const navbar = document.querySelector("#navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

    menuBtn.querySelector("i").classList.toggle("fa-bars");

    menuBtn.querySelector("i").classList.toggle("fa-xmark");

});


document.querySelectorAll("#navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        menuBtn.querySelector("i").classList.remove("fa-xmark");

        menuBtn.querySelector("i").classList.add("fa-bars");

    });

});


/*=========================================================
            BACK TO TOP BUTTON
=========================================================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/*=========================================================
                STICKY HEADER
=========================================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.style.background = "rgba(5,8,22,.92)";

        header.style.boxShadow = "0 8px 30px rgba(0,0,0,.35)";

    }

    else{

        header.style.background = "rgba(5,8,22,.55)";

        header.style.boxShadow = "none";

    }

});


/*=========================================================
            SCROLL REVEAL
=========================================================*/

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.2
});

hiddenElements.forEach(el=>{

    observer.observe(el);

});


/*=========================================================
            ACTIVE NAVIGATION
=========================================================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 140;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});


/*=========================================================
            SMOOTH SCROLL
=========================================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});





/*=========================================================
                TYPING ANIMATION
=========================================================*/

const typingElement = document.querySelector(".typing");

const words = [
    "Frontend Web Developer",
    "JavaScript Developer",
    "Responsive Web Designer",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1800);

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 60 : 120);

}

typeEffect();


/*=========================================================
                COUNTER ANIMATION
=========================================================*/

const counters = document.querySelectorAll(".stat-card h2");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const text = counter.textContent;

        let target = parseInt(text);

        if (isNaN(target)) return;

        let current = 0;

        const increment = Math.ceil(target / 40);

        const update = () => {

            current += increment;

            if (current >= target) {

                counter.textContent = text;

            } else {

                counter.textContent = current + "+";

                requestAnimationFrame(update);

            }

        };

        update();

        counterObserver.unobserve(counter);

    });

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});


/*=========================================================
                SKILL BAR ANIMATION
=========================================================*/

const skillCards = document.querySelectorAll(".skill-card");

const skillObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const progress = entry.target.querySelector(".progress");

            progress.style.opacity = "1";

            skillObserver.unobserve(entry.target);

        }

    });

},{
    threshold:.3
});

skillCards.forEach(card=>{

    skillObserver.observe(card);

});


/*=========================================================
                HERO IMAGE PARALLAX
=========================================================*/

const heroImage = document.querySelector(".hero-image img");

window.addEventListener("mousemove",(e)=>{

    if(!heroImage) return;

    const x = (window.innerWidth / 2 - e.pageX) / 40;

    const y = (window.innerHeight / 2 - e.pageY) / 40;

    heroImage.style.transform =
        `translate(${x}px, ${y}px)`;

});


/*=========================================================
                PROJECT CARD EFFECT
=========================================================*/

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateY = (x - rect.width/2)/18;

        const rotateX = -(y - rect.height/2)/18;

        card.style.transform =
        `perspective(900px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-8px)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform =
        "perspective(900px) rotateX(0) rotateY(0)";

    });

});


/*=========================================================
                CONTACT FORM
=========================================================*/

const form = document.querySelector(".contact-form");

if(form){

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("Thank you! Your message has been received.");

    form.reset();

});

}


/*=========================================================
                CURRENT YEAR
=========================================================*/

const copyright = document.querySelector(".copyright");

if(copyright){

    const year = new Date().getFullYear();

    copyright.innerHTML =
    `© ${year} Rohan Sekh. All Rights Reserved.`;

}


/*=========================================================
                CONSOLE MESSAGE
=========================================================*/

console.log(
"%cPortfolio Developed by Rohan Sekh 🚀",
"color:#38bdf8;font-size:18px;font-weight:bold;"
);