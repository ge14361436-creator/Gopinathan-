document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  // Simulate sending
  document.getElementById("response").textContent = `Thank you for your message! I will reply to ${email} soon.`;

  // Reset form
  this.reset();
});