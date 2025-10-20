document.addEventListener("DOMContentLoaded", () => {
	const form = document.getElementById("contactForm");
	const fullName = document.getElementById("fullName");
	const email = document.getElementById("email");
	const subject = document.getElementById("msgSubject");
	const message = document.getElementById("message");
	const successMsg = document.getElementById("successMsg");
	const line = document.querySelector(".line");

	function showError(input, messageTxt, testId) {
		const errorElement = document.querySelector(
			`[data-testid="test-contact-error-${testId}"]`
		);
		errorElement.textContent = messageTxt;
		errorElement.classList.add("show");
		input.setAttribute("aria-invalid", "true");
		setTimeout(() => {
			clearError(input, testId)
		}, 5000);
	}

	function clearError(input, testId) {
		const errorElement = document.querySelector(
			`[data-testid="test-contact-error-${testId}"]`
		);
		errorElement.textContent = "";
		input.removeAttribute("aria-invalid");
	}

	form.addEventListener("submit", (e) => {
		e.preventDefault();
		let valid = true;

		// Hide any previous success
		successMsg.hidden = true;
		line.hidden = true;

		// Validate Full Name
		if (fullName.value.trim() === "") {
			showError(fullName, "Full name is required.", "name");
			valid = false;
		} else {
			clearError(fullName, "name");
		}

		// Validate Email
		const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (email.value.trim() === "") {
			showError(email, "Email is required.", "email");
			valid = false;
		} else if (!emailPattern.test(email.value.trim())) {
			showError(email, "Enter a valid email address.", "email");
			valid = false;
		} else {
			clearError(email, "email");
		}

		// Validate Subject
		if (subject.value.trim() === "") {
			showError(subject, "Subject is required.", "subject");
			valid = false;
		} else {
			clearError(subject, "subject");
		}

		// Validate Message
		if (message.value.trim() === "") {
			showError(message, "Message is required.", "message");
			valid = false;
		} else if (message.value.trim().length < 10) {
			showError(message, "Message must be at least 10 characters.", "message");
			valid = false;
		} else {
			clearError(message, "message");
		}

		if (valid) {
			form.reset();

			// Show success message
			successMsg.hidden = false;
			line.hidden = false;

			// Restart line animation
			line.style.animation = "none";
			line.offsetHeight; // reflow
			line.style.animation = "shrinkLine 5s linear forwards";

			// After 5 seconds, fade out success message
			setTimeout(() => {
				successMsg.classList.add("fade-out");
				setTimeout(() => {
					successMsg.hidden = true;
					successMsg.classList.remove("fade-out");
				}, 500);
			}, 5000);
		}
	});
});
