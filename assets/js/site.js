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

		if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
			current = sections.at(-1);
		}

		navLinks.forEach((link) => {
			const active = !!current && link.hash === `#${current.id}`;
			link.classList.toggle("active", active);
			if (active) link.setAttribute("aria-current", "location");
			else link.removeAttribute("aria-current");
		});
	};

	const update = () => {
		setProgress();
		setActiveNav();
	};

	window.addEventListener("scroll", update, { passive: true });
	window.addEventListener("resize", update);
	window.addEventListener("load", update);
	update();
})();
