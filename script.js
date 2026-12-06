"use strict";

const form = document.querySelector(".form");
const callsign = document.querySelector(".callsign");
const email = document.querySelector("#femail");
const passWord = document.querySelector("#fpass");
const conPass = document.querySelector("#conpass");
const callsignDone = document.querySelector(".callsign-done");
const emailDone = document.querySelector(".email-done");
const passDone = document.querySelector(".pass-done");
const conDone = document.querySelector(".confirm-done");
const hintName = document.querySelector(".formname-hint");
const passEye = document.querySelector(".pass-eye");
const conEye = document.querySelector(".con-eye");
const check = document.querySelector(".checkbox");
const newCheck = document.querySelector(".newcheck");
const submit = document.querySelector(".submit");
const form2 = document.querySelector(".form2");
const finalName = document.querySelector(".finalName");
const formBody = document.querySelector(".formbody");
const formTitle = document.querySelector(".ftitle");
const s0 = document.querySelector(".s0");
const s1 = document.querySelector(".s1");
const s2 = document.querySelector(".s2");
const s3 = document.querySelector(".s3");
const regExpName = /^[a-zA-Z0-9\_\-]{3,20}$/;
const regExpEmail = /^[a-zA-Z0-9\.\_\%\+\-]+@[a-zA-Z0-9\.\-]+\.[a-zA-Z]{2,}$/;

let callsignValid = false;
let emailValid = false;
let passwordValid = false;
let conPassValid = false;
let checkValid = false;

const fields = [
  [callsign, () => callsignValid],
  [email, () => emailValid],
  [passWord, () => passwordValid],
  [conPass, () => conPassValid],
  [newCheck, () => checkValid],
];

callsign.addEventListener("input", function () {
  if (regExpName.test(callsign.value)) {
    hintName.style.removeProperty("color");
    callsignDone.style.display = "block";
    callsignValid = true;
  } else {
    hintName.style.color = "hsl(4 100% 74%)";
    callsignDone.style.removeProperty("display");
    callsignValid = false;
  }
});
email.addEventListener("input", function () {
  if (regExpEmail.test(email.value)) {
    emailDone.style.display = "block";
    emailValid = true;
  } else {
    emailDone.style.removeProperty("display");
    emailValid = false;
  }
});
passWord.addEventListener("input", function () {
  // Reset all indicators
  s0.style.removeProperty("background-color");
  s1.style.removeProperty("background-color");
  s2.style.removeProperty("background-color");
  s3.style.removeProperty("background-color");
  passDone.style.display = "none";
  passwordValid = false;
  if (passWord.value.length >= 18) {
    s3.style.backgroundColor = "hsl(77 90% 59%)";
    s2.style.backgroundColor = "hsl(77 90% 59%)";
    s1.style.backgroundColor = "hsl(77 90% 59%)";
    s0.style.backgroundColor = "hsl(77 90% 59%)";
  } else if (passWord.value.length >= 15) {
    s2.style.backgroundColor = "hsl(77 90% 59%)";
    s1.style.backgroundColor = "hsl(77 90% 59%)";
    s0.style.backgroundColor = "hsl(77 90% 59%)";
  } else if (passWord.value.length >= 12) {
    s1.style.backgroundColor = "hsl(40, 100%, 65%)";
    s0.style.backgroundColor = "hsl(40, 100%, 65%)";
  } else if (passWord.value.length > 8) {
    s0.style.backgroundColor = "hsl(4 100% 74%)";
  }

  if (passWord.value.length > 8) {
    passDone.style.display = "block";
    passwordValid = true;
  }
  console.log(passWord.value);
  console.log(passWord.value.length);
  console.log(passWord.value);
  console.log(passWord.value.length);
});
conPass.addEventListener("input", function () {
  if (conPass.value !== "" && conPass.value === passWord.value) {
    conDone.style.display = "block";
    conPassValid = true;
  } else {
    conDone.style.display = "none";
    conPassValid = false;
  }
});
passEye.addEventListener("click", function () {
  if (passWord.type === "password") {
    passWord.type = "text";
    passEye.src = "assets/images/icon-eye-off.svg";
  } else {
    passWord.type = "password";
    passEye.src = "assets/images/icon-eye.svg";
  }
});
conEye.addEventListener("click", function () {
  if (conPass.type === "password") {
    conPass.type = "text";
    conEye.src = "assets/images/icon-eye-off.svg";
  } else {
    conPass.type = "password";
    conEye.src = "assets/images/icon-eye.svg";
  }
});
newCheck.addEventListener("click", function () {
  if (getComputedStyle(check).display === "none") {
    check.style.display = "block";
    checkValid = true;
  } else {
    check.style.display = "none";
    checkValid = false;
  }
});
form.addEventListener("submit", function (event) {
  event.preventDefault();

  fields.forEach(([field, isValid]) => {
    field.style.border = isValid()
      ? "2px solid hsl(77 67% 39%)"
      : "2px solid hsl(4 100% 74%)";
  });

  if (fields.every(([field, isValid]) => isValid())) {
    form2.style.display = "flex";
    formBody.style.display = "none";
    formTitle.style.display = "none";
    finalName.textContent = callsign.value;
  }
});

/**/
