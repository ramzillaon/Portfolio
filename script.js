const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

});

document.querySelectorAll(".hidden").forEach(element => {
    observer.observe(element);
});

document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background = `
            radial-gradient(
                circle at ${x}px ${y}px,
                rgba(255,60,60,.25),
                #1a0d0d 50%
            )
        `;
    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "#1a0d0d";

    });

});