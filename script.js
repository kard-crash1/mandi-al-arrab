const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    formFeedback.textContent = "تم إرسال الطلب";
    formFeedback.className = "form-feedback success-message";

    contactForm.reset();

    setTimeout(function () {
      formFeedback.textContent = "";
      formFeedback.className = "form-feedback";
    }, 4000);
  });
}