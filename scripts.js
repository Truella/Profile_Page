document.addEventListener("DOMContentLoaded", () => {
	const timeElement = document.querySelector('[data-testid="test-user-time"]');

	function updateTime() {
		timeElement.textContent = Date.now();
	}

	updateTime(); // show immediately
	setInterval(updateTime, 5000); // update every 5 second

    //Keyboard Navigation
    document.addEventListener("keydown", (event) => {
			const links = document.querySelectorAll(".socials_link");
			const active = document.activeElement;
			let index = Array.from(links).indexOf(active);

			if (event.key === "ArrowRight") {
				event.preventDefault();
				const next = links[(index + 1) % links.length];
				next.focus();
			}
			if (event.key === "ArrowLeft") {
				event.preventDefault();
				const prev = links[(index - 1 + links.length) % links.length];
				prev.focus();
			}
		});

});
