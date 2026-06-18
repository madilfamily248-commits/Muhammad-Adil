// Reveal Animation

const reveals = document.querySelectorAll(".reveal");

function revealElements() {
    reveals.forEach(item => {
        const windowHeight = window.innerHeight;
        const top = item.getBoundingClientRect().top;

        if(top < windowHeight - 100){
            item.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealElements);
revealElements();


// CTA Button

const ctaButton = document.querySelector(".cta-btn");

ctaButton.addEventListener("click", () => {
    alert("Thank you for your interest in our marketing strategies!");
});