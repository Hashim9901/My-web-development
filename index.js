const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    const scrollPercentage =
        (window.scrollY /
        (document.documentElement.scrollHeight - window.innerHeight)) * 100;

    if (scrollPercentage > 15) {   // Show after scrolling 15%
        scrollTopBtn.classList.add("show");
    } else {
        scrollTopBtn.classList.remove("show");
    }

});