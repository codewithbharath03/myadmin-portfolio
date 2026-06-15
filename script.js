// Navbar scroll effect

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){
        navbar.style.background = "rgba(3,8,23,.98)";
        navbar.style.boxShadow =
        "0 10px 30px rgba(0,0,0,.25)";
    }else{
        navbar.style.background =
        "rgba(3,8,23,.90)";
        navbar.style.boxShadow = "none";
    }

});

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-links");
const icon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("show");

    if(navMenu.classList.contains("show")){
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    }else{
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }

});

document.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});

// Floating Tech Cards

const techCards = document.querySelectorAll(".tech");

techCards.forEach((card,index)=>{

    let offset = index * 1000;

    setInterval(()=>{

        let y =
        Math.sin((Date.now()+offset)/1000)*10;

        card.style.transform =
        `translateY(${y}px)`;

    },20);

});


const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;

        if(window.scrollY >= sectionTop){
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }
    });

});

// Fade In Animation

const observer =
new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";

            entry.target.style.transform =
            "translateY(0px)";

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll(
".stat-card,.service-card,.project-card"
).forEach(el=>{

    el.style.opacity = "0";
    el.style.transform =
    "translateY(50px)";
    el.style.transition =
    "all .8s ease";

    observer.observe(el);

});

function updateClock(){

    const now = new Date();

    const time = now.toLocaleTimeString(
        'en-IN',
        {
            hour:'2-digit',
            minute:'2-digit',
            second:'2-digit'
        }
    );

    document.getElementById('clock').innerText = time;
}

updateClock();

setInterval(updateClock,1000);

const counters = document.querySelectorAll('.stat-card h2');

counters.forEach(counter => {

    const target =
    parseInt(counter.innerText);

    let count = 0;

    const update = () => {

        count += Math.ceil(target / 50);

        if(count >= target){
            counter.innerText =
            target + "+";
        }else{
            counter.innerText =
            count + "+";
            requestAnimationFrame(update);
        }
    };

    update();
});

window.addEventListener("load", () => {

    document.querySelectorAll(".progress-bar")
    .forEach(bar => {

        let width = bar.style.width;

        bar.style.width = "0";

        setTimeout(() => {
            bar.style.width = width;
        }, 500);

    });

});

const words = [
    "Web Developer",
    "PHP Developer",
    "Frontend Developer",
    "UI Designer",
    "MySQL Developer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement =
document.getElementById("typing");

function typeEffect(){

    let currentWord =
    words[wordIndex];

    if(!isDeleting){

        typingElement.textContent =
        currentWord.substring(0,charIndex+1);

        charIndex++;

        if(charIndex === currentWord.length){

            isDeleting = true;

            setTimeout(typeEffect,1500);
            return;
        }

    }else{

        typingElement.textContent =
        currentWord.substring(0,charIndex-1);

        charIndex--;

        if(charIndex === 0){

            isDeleting = false;

            wordIndex++;

            if(wordIndex >= words.length){
                wordIndex = 0;
            }
        }
    }

    setTimeout(typeEffect,
    isDeleting ? 50 : 100);
}

typeEffect();

window.addEventListener("scroll", () => {

    const winScroll = document.documentElement.scrollTop;

    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const scrolled = (winScroll / height) * 100;

    document.getElementById("progress-bar").style.width = scrolled + "%";

});

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {

    for(let i = 0; i < reveals.length; i++){

        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;

        if(elementTop < windowHeight - 100){
            reveals[i].classList.add("active");
        }
    }

});

