const cards = document.getElementsByClassName("project_image_container");

const THRESHOLD = 5;

// The perspective lives on the container and only the rotation is set (and eased) on
// the tilt element. Easing a transform that contains perspective() itself makes Chrome
// leave the cover drawn heavily skewed once the pointer stops moving.

function handleHover(e, card) {
    const { clientX, clientY, currentTarget } = e;
    // Position of the pointer within the image, 0..1 on each axis.
    const rect = currentTarget.getBoundingClientRect();

    const horizontal = (clientX - rect.left) / rect.width;
    const vertical = (clientY - rect.top) / rect.height;

    let rotateX = (THRESHOLD / 2 - horizontal * THRESHOLD).toFixed(2);
    let rotateY = (vertical * THRESHOLD - THRESHOLD / 2).toFixed(2);

    rotateX = -rotateX;
    rotateY = -rotateY;

    card.style.perspective = `${currentTarget.clientWidth}px`;
    card.querySelector(".project_image_tilt").style.transform = `rotateX(${rotateY}deg) rotateY(${rotateX}deg)`;
}

function resetStyles(e, card) {
    card.querySelector(".project_image_tilt").style.transform = "rotateX(0deg) rotateY(0deg)";
}


for (let i = 0; i < cards.length; i++) {
    let card = cards[i];
    // Start from a neutral rotation so the first hover eases between matching values.
    resetStyles(null, card);
    card.addEventListener("mousemove", (event) => { handleHover(event, card) });
    card.addEventListener("mouseleave", (event) => { resetStyles(event, card) });
}
