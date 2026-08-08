// ==============================
// MOBILE MENU
// ==============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });
}


// ==============================
// BOOK BUTTONS
// ==============================

const readButtons = document.querySelectorAll(".read-btn");

readButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        alert("Book details will be available soon!");

    });

});

// ==============================
// SERVICES CATEGORY
// ==============================

function showCategory(category) {

    alert(
        category +
        " books selected!\n\n" +
        "Our complete collection will be available soon."
    );

}


// ==============================
// BOOK DETAILS
// ==============================

function showMessage(bookName) {

    alert(
        bookName +
        "\n\nBook details and purchase options will be available soon!"
    );

}


// ==============================
// FAQ ACCORDION
// ==============================

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {

    question.addEventListener("click", function () {

        const currentItem = this.parentElement;
        const currentAnswer = currentItem.querySelector(".faq-answer");

        // Close other FAQ items
        document.querySelectorAll(".faq-item").forEach(function (item) {

            if (item !== currentItem) {

                item.classList.remove("active");

                const answer = item.querySelector(".faq-answer");

                answer.style.maxHeight = null;

            }

        });


        // Toggle current FAQ

        currentItem.classList.toggle("active");

        if (currentItem.classList.contains("active")) {

            currentAnswer.style.maxHeight =
                currentAnswer.scrollHeight + "px";

        } else {

            currentAnswer.style.maxHeight = null;

        }

    });

});


// ==============================
// CONTACT FORM VALIDATION
// ==============================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();


        // Get values

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();


        // Error elements

        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const subjectError = document.getElementById("subjectError");
        const messageError = document.getElementById("messageError");

        const successMessage =
            document.getElementById("successMessage");


        // Clear previous errors

        nameError.textContent = "";
        emailError.textContent = "";
        subjectError.textContent = "";
        messageError.textContent = "";

        successMessage.classList.remove("show");


        let isValid = true;


        // Name validation

        if (name === "") {

            nameError.textContent =
                "Please enter your name.";

            isValid = false;

        }


        // Email validation

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {

            emailError.textContent =
                "Please enter your email.";

            isValid = false;

        } else if (!emailPattern.test(email)) {

            emailError.textContent =
                "Please enter a valid email.";

            isValid = false;

        }


        // Subject validation

        if (subject === "") {

            subjectError.textContent =
                "Please enter a subject.";

            isValid = false;

        }


        // Message validation

        if (message === "") {

            messageError.textContent =
                "Please enter your message.";

            isValid = false;

        } else if (message.length < 10) {

            messageError.textContent =
                "Message must contain at least 10 characters.";

            isValid = false;

        }


        // Submit

        if (isValid) {

            successMessage.classList.add("show");

            contactForm.reset();

        }

    });

}