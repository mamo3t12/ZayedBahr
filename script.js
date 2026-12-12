
const mobileMenu = document.getElementById("mobileMenu");
const navLinks = document.querySelector(".nav-links");

// فتح وإغلاق قائمة الموبايل
mobileMenu.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    mobileMenu.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// إغلاق القائمة عند اختيار أي رابط
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        mobileMenu.textContent = "☰";
    });
});

// حركة السمكة عند تمرير الصفحة
const fish = document.querySelectorAll(".floating-fish");

window.addEventListener("scroll", () => {
    const scrollPosition = window.scrollY;

    fish.forEach((item, index) => {
        item.style.marginTop =
            `${Math.sin(scrollPosition / 100 + index) * 8}px`;
    });
});
