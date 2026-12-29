
var heading = document.getElementById("hero-title");

var typewriter = new Typewriter(heading, {
  loop: true,
  delay: 80

});

typewriter
  .typeString("Welcome to RGUKT Canteen")
  .pauseFor(1500)
  .deleteAll()
  .start();

const list = ["Freshly Cooked","Very Tasty"]
var caption = document.getElementById("Subtitle") 
var captions = new Typewriter(caption,{
    strings: list,
    autoStart: true,
    loop:true,
    delay: 80,
    deleteSpeed: 30,
    pauseFor: 2000
});

// Particles.js background in the Hero section
particlesJS("particles-js", {
  particles: {
    number: { value: 60 },
    color: { value: "#1B3B36" },
    size: { value: 3 },
    line_linked: {
      enable: true,
      color: "#E05A2B",
      opacity: 0.4
    },
    move: {
      enable: true,
      speed: 2
    }
  },
  interactivity: {
    events: {
      onhover: { enable: true, mode: "repulse" }
    }
  }
});

// 3D mouse-follow tilt on the image inside each food card
var imageBoxes = document.querySelectorAll(".card-img-wrap");

imageBoxes.forEach(function (box) {
  var img = box.querySelector("img");

  box.addEventListener("mousemove", function (event) {
    var rect = box.getBoundingClientRect();
    var x = event.clientX - rect.left; // mouse X inside image
    var y = event.clientY - rect.top;  // mouse Y inside image

    // Tilt between -12deg and +12deg based on mouse position
    var rotateY = ((x / rect.width) - 0.5) * 24;
    var rotateX = ((y / rect.height) - 0.5) * -24;

    img.style.transition = "transform 0.1s ease-out";
    img.style.transform = "rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) scale(1.12)";
  });

  box.addEventListener("mouseleave", function () {
    img.style.transition = "transform 0.3s ease";
    img.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  });
});

// AOS (Animate On Scroll)
AOS.init({
  duration: 700,
  once: true
});
