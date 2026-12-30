function isValidName(name) {
  return name.trim().length >= 2;
}

console.assert(isValidName("กอ") === true);
console.assert(isValidName("ก") === false);
console.assert(isValidName("  ก ") === false);

const contactForm = document.getElementById("contact-form");
const nameError = document.getElementById("name-error");

contactForm.addEventListener("submit", (event) => {
  const name = document.getElementById("name").value;

  if (!isValidName(name)) {
    event.preventDefault();
    nameError.textContent = "กรุณากรอกชื่ออย่างน้อย 2 ตัวอักษร";
  } else {
    nameError.textContent = "";
  }
});
