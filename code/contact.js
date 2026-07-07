//////////  global js in this file .......

// ---- All html element injack ---- //

const inputName = document.getElementById("name");
const inputEmail = document.getElementById("email");
const inputSubject = document.getElementById("subject");
const inputMessage = document.getElementById("message");
const contactBtn = document.getElementById("contactBtn");

// ----- All validation ---- //

const namePattern = /^[A-Za-z ]{3,}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// --- check validation funtion ------- //

function checkRegex(testit, filled, ifpara, elsepara) {
  if (!testit.test(filled.value.trim())) {
    if (inputName.value === "") {
      alert(ifpara);
    } else {
      alert(elsepara);
    }
  }
}

function validname() {
  checkRegex(namePattern, inputName, "Name is requied", "invalid name");
}
function vaildemail() {
  checkRegex(emailPattern, inputEmail, "Email is requied", "invalid email");
}
//////////// start contact page........

// -----contact send email from auther and validation call ------- //
// onclick send btn
contactBtn.addEventListener("click", (e) => {
  e.preventDefault();

  // for name and email
  validname();
  vaildemail();

  // for subject , message
  if (inputSubject.value.length >= 10) {
    alert("your subject is long");
  }
  if (inputMessage.value.length >= 500) {
    alert("your messsage is long");
  }
  // for emailjs sending
  if (
    emailPattern.test(inputEmail.value.trim()) &&
    namePattern.test(inputName.value.trim()) &&
    !inputSubject.value.length >= 10 &&
    !inputMessage.value.length >= 500
  ) {
    emailjs
      .send("service_r6hs0to", "template_vdlyk2q", {
        // emailjs obj

        name: inputName.value,
        email: inputEmail.value,
        subject: inputSubject.value,
        message: inputMessage.value,
      })
      .then(() => {
        alert("Email Sent Successfully!");
      })
      .catch((error) => {
        console.error(error);
        alert("Failed to Send Email");
      });
  }
});
////////////// sign in ........
