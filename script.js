// PROFESSIONAL PORTFOLIO
// Competency Filters

const filterButtons = document.querySelectorAll(".filter-button");
const caseStudies = document.querySelectorAll(".portfolio-grid .case-study");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedCategory = button.dataset.filter;

        filterButtons.forEach(function (item) {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        caseStudies.forEach(function (study) {

            const categories = study.dataset.category.split(" ");

            if (selectedCategory === "all" ||
                categories.includes(selectedCategory)) {

                study.style.display = "";

            } else {

                study.style.display = "none";

            }

        });

    });

});