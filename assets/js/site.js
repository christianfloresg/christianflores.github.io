(() => {
	const progress = document.querySelector(".scroll-progress span");
	const navLinks = Array.from(document.querySelectorAll(".site-nav nav a[href^='#']"));
	const sections = navLinks
		.map((link) => document.querySelector(link.getAttribute("href")))
		.filter(Boolean);

	const setProgress = () => {
		if (!progress) return;
		const max = document.documentElement.scrollHeight - window.innerHeight;
		const value = max > 0 ? (window.scrollY / max) * 100 : 0;
		progress.style.width = `${Math.min(100, Math.max(0, value))}%`;
	};

	const setActiveNav = () => {
		const offset = window.innerHeight * 0.35;
		let current = null;

		for (const section of sections) {
			if (section.getBoundingClientRect().top <= offset) {
				current = section;
			}
		}

		navLinks.forEach((link) => {
			link.classList.toggle("active", current && link.getAttribute("href") === `#${current.id}`);
		});
	};

	const revealElements = document.querySelectorAll(".reveal");

	if ("IntersectionObserver" in window) {
		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("is-visible");
					observer.unobserve(entry.target);
				}
			});
		}, { threshold: 0.12 });

		revealElements.forEach((element) => observer.observe(element));
	} else {
		revealElements.forEach((element) => element.classList.add("is-visible"));
	}

	window.addEventListener("scroll", () => {
		setProgress();
		setActiveNav();
	}, { passive: true });

	window.addEventListener("resize", setProgress);
	setProgress();
	setActiveNav();
})();
