document.addEventListener("DOMContentLoaded", function() {

    // ==== 1. ANIMASI FADE-IN SAAT SCROLL (Intersection Observer) ====
    
    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                // Opsional: berhenti mengamati setelah animasi berjalan
                // revealObserver.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1 // Muncul saat 10% elemen terlihat
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    
    // ==== 2. NAVIGASI MOBILE AKTIF SAAT SCROLL (Scroll Spy) ====
    
    const sections = document.querySelectorAll("section[id]"); // Ambil semua <section> yang punya ID
    const navLinks = document.querySelectorAll(".nav-mobile .nav-link");
    const navHeight = 70; // Perkiraan tinggi header/offset

    function changeNavActive() {
        let currentSection = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - navHeight) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            // Cek jika href link (misal: '#home') cocok dengan ID section saat ini ('home')
            if (link.getAttribute("href").substring(1) === currentSection) {
                link.classList.add("active");
            }
        });

        // Kasus khusus untuk #home saat di paling atas
        if (window.scrollY < sections[0].offsetTop - navHeight) {
            navLinks.forEach(link => link.classList.remove("active"));
            document.querySelector(".nav-mobile .nav-link[href='#home']").classList.add("active");
        }
    }

    // Panggil fungsi saat scroll dan saat load
    window.addEventListener("scroll", changeNavActive);
    changeNavActive(); // Panggil sekali saat load untuk set state awal

});