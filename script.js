//NEXORA WEBSITE
console.log("NEXORA website loaded successfully.");
//NEXORA SCROLL REVEAL
const revealElements= document.querySelectorAll(
    "about-content, .services-content, .contact-content"
);
const revealObserver= new IntersectionObserver((entries)=> {
    entries.forEach((entry)=> {
    if (entry.isIntersecting) {
        entry.target.classList.add("show");
    }
    });
}, {
    threshold:0.15
});
revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});