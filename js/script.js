// Navbar : fond plein au scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Apparition douce au scroll (respecte prefers-reduced-motion via CSS)
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach((el) => observer.observe(el));/*=================================================
    PREMIUM LIGHTBOX
==================================================*/

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-image");
const closeBtn = document.querySelector(".close-lightbox");

const galleryImages = document.querySelectorAll(".case-image");

galleryImages.forEach(image => {

    image.style.cursor = "zoom-in";

    image.addEventListener("click", () => {

        lightbox.classList.add("active");

        lightboxImg.src = image.src;

        lightboxImg.alt = image.alt;

        document.body.style.overflow = "hidden";

    });

});

closeBtn.addEventListener("click", () => {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

});

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.classList.remove("active");

        document.body.style.overflow="";

    }

});

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        lightbox.classList.remove("active");

        document.body.style.overflow="";

    }

});
/*======================================
    EFFET 3D SUR LES CARTES
======================================*/

const cards = document.querySelectorAll(".case-card");

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;
        card.style.setProperty("--x", x + "px");
card.style.setProperty("--y", y + "px");

        const centerX = rect.width / 2;

        const centerY = rect.height / 2;

        const rotateX = -(y - centerY) / 18;

        const rotateY = (x - centerX) / 18;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

    });

});