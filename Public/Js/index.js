logo.addEventListener("click", () => {
    logo.classList.toggle("start");
    setTimeout(() => {
        if (logo.classList.contains("rocket")) {
            logo.classList.add("fire");
        } else {
            logo.classList.remove("fire");
        }
    }, 400);
    logo.classList.toggle("rocket");
});
