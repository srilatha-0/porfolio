const texts = [
    "AI & ML Engineer",
    "Full Stack Developer",
    "AWS Cloud Enthusiast"
];

let textIndex = 0;
let charIndex = 0;

const typing = document.getElementById("typing");

function type() {

    if (charIndex < texts[textIndex].length) {

        typing.textContent += texts[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(type, 80);

    }

    else {

        setTimeout(erase, 1200);

    }

}

function erase() {

    if (charIndex > 0) {

        typing.textContent =
            texts[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(erase, 40);

    }

    else {

        textIndex++;

        if (textIndex >= texts.length)
            textIndex = 0;

        setTimeout(type, 300);

    }

}

type();