const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const projectCount = document.getElementById("projectCount");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        let visibleProjects = 0;

        projectCards.forEach(card => {

            const category =
                card.getAttribute("data-category");

            if (
                filter === "all" ||
                category.includes(filter)
            ) {

                card.style.display = "block";
                visibleProjects++;

            } else {

                card.style.display = "none";

            }

        });

        projectCount.textContent = visibleProjects;
    });
});