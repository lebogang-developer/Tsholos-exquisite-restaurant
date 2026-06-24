
const hamburger = document.querySelector(".hamburger");

const navbar = document.querySelector(".navbar");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");

  navbar.classList.toggle("active");
});

// Close Mobile Menu After Clicking a Link

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");

    navbar.classList.remove("active");
  });
});

// image slider logic

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide) => {
    slide.classList.remove("active");
  });

  slides[index].classList.add("active");
}

function nextSlide() {
  currentSlide++;

  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }

  showSlide(currentSlide);
}

setInterval(nextSlide, 3000);

// Menu filtering logic
const filterBtns =
document.querySelectorAll(".filter-btn");

const products =
document.querySelectorAll(".product-card");

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        document
        .querySelector(".filter-btn.active")
        .classList.remove("active");

        btn.classList.add("active");

        const filter =
        btn.dataset.filter;

        products.forEach(product => {

            if(
                filter === "all" ||
                product.classList.contains(filter)
            ){
                product.style.display="block";
            }else{
                product.style.display="none";
            }

        });

    });

});
