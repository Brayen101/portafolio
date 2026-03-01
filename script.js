const texts = ["Backend Developer", "Web Developer", "Apasionado por la Tecnología"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {
    if (count === texts.length) {
        count = 0;
    }

    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    document.querySelector(".typing").textContent = letter;

    if (letter.length === currentText.length) {
        count++;
        index = 0;
        setTimeout(type, 1500);
    } else {
        setTimeout(type, 100);
    }
})();

gsap.to(".about", {opacity:1, y:0, duration:1});
gsap.to(".skills", {opacity:1, y:0, duration:1, delay:0.3});
gsap.to(".projects", {opacity:1, y:0, duration:1, delay:0.6});
gsap.to(".contact", {opacity:1, y:0, duration:1, delay:0.9});