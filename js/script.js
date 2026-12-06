
/* =================================
   NULLTRACE TARGET CURSOR
================================= */

const targetCursor = document.querySelector(".target-cursor");

if (targetCursor && window.matchMedia("(pointer: fine)").matches) {

    let mouseX = 0;
    let mouseY = 0;

    let framePending = false;

    window.addEventListener("mousemove", (event) => {

        mouseX = event.clientX;
        mouseY = event.clientY;

        if (!framePending) {

            framePending = true;

            requestAnimationFrame(() => {

                targetCursor.style.left = mouseX + "px";
                targetCursor.style.top = mouseY + "px";

                framePending = false;

            });
        }

    });

    // Enlarge target when hovering over clickable elements

    const interactiveElements = document.querySelectorAll(
        "a, button, input, textarea"
    );

    interactiveElements.forEach((element) => {

        element.addEventListener("mouseenter", () => {
            targetCursor.classList.add("is-hover");
        });

        element.addEventListener("mouseleave", () => {
            targetCursor.classList.remove("is-hover");
        });

    });

}
