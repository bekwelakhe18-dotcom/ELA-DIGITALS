function showWork(category, button) {
    const sections = document.querySelectorAll(".work-content");
    const buttons = document.querySelectorAll(".tab-btn");

    sections.forEach(function(section) {
        section.classList.remove("active");
    });

    buttons.forEach(function(btn) {
        btn.classList.remove("active");
    });

    const selectedSection = document.getElementById(category);

    if (selectedSection) {
        selectedSection.classList.add("active");
        button.classList.add("active");
    }
}