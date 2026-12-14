// Select slideshow elements

const slides = document.querySelectorAll(".slide");

const nextButton = document.querySelector(".next");
const prevButton = document.querySelector(".prev");

const indicators = document.querySelectorAll(".indicator");


// Keep track of the current slide

let currentSlide = 0;


// Display a particular slide

function showSlide(index) {

    // Remove active class from all slides

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    // Remove active class from all indicators

    indicators.forEach(indicator => {
        indicator.classList.remove("active");
    });


    // Update current slide

    currentSlide = (index + slides.length) % slides.length;


    // Activate selected slide

    slides[currentSlide].classList.add("active");

    indicators[currentSlide].classList.add("active");

}


// Move to next slide

function nextSlide() {

    showSlide(currentSlide + 1);

}


// Move to previous slide

function prevSlide() {

    showSlide(currentSlide - 1);

}


// Navigation button events

nextButton.addEventListener("click", nextSlide);

prevButton.addEventListener("click", prevSlide);


// Indicator events

indicators.forEach((indicator, index) => {

    indicator.addEventListener("click", () => {

        showSlide(index);

    });

});


// Automatic slideshow

let slideInterval = setInterval(nextSlide, 5000);