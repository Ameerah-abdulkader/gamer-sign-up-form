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
const counting = document.querySelectorAll(".counting"); //
const counter = document.querySelectorAll(".counter");
const okCall = document.querySelector(".okcall"); //
const okEmail = document.querySelector(".okemail"); //
const okPass = document.querySelector(".okpass"); //
const okConf = document.querySelector(".okconf"); //
const okTerm = document.querySelector(".okterm"); //
const state = document.querySelectorAll(".state");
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
let validCount = 0;

const fields = [
  [callsign, () => callsignValid],
  [email, () => emailValid],
  [passWord, () => passwordValid],
  [conPass, () => conPassValid],
  [newCheck, () => checkValid],
];

callsign.addEventListener("input", function () {
  const newCondIsValid = regExpName.test(callsign.value);

  if (!callsignValid && newCondIsValid) {
    validCount++;
  } else if (callsignValid && !newCondIsValid) {
    validCount--;
  }

  callsignValid = newCondIsValid;
  counting.forEach((counter) => {
    counter.textContent = validCount;
  });
  counter.forEach((item) => {
    if (validCount === 5) {
      item.style.color = "hsl(77 90% 59%)";
    } else {
      item.style.removeProperty("color");
    }
  });
  state.forEach((item) => {
    if (validCount === 5) {
      item.textContent = "assigned";
    } else {
      item.textContent = "unassigned";
    }
  });

  okCall.textContent = "bending";

  if (newCondIsValid) {
    hintName.style.removeProperty("color");
    callsignDone.style.display = "block";
    okCall.textContent = "ok";
  } else {
    hintName.style.color = "hsl(4 100% 74%)";
    callsignDone.style.removeProperty("display");
  }
});
email.addEventListener("input", function () {
  okEmail.textContent = "bending";

  const newCondIsValid = regExpEmail.test(email.value);

  if (!emailValid && newCondIsValid) {
    validCount++;
  } else if (emailValid && !newCondIsValid) {
    validCount--;
  }

  emailValid = newCondIsValid;
  counting.forEach((counter) => {
    counter.textContent = validCount;
  });
  counter.forEach((item) => {
    if (validCount === 5) {
      item.style.color = "hsl(77 90% 59%)";
    } else {
      item.style.removeProperty("color");
    }
  });
  state.forEach((item) => {
    if (validCount === 5) {
      item.textContent = "assigned";
    } else {
      item.textContent = "unassigned";
    }
  });

  if (regExpEmail.test(email.value)) {
    emailDone.style.display = "block";
    okEmail.textContent = "ok";
  } else {
    emailDone.style.removeProperty("display");
  }
});
passWord.addEventListener("input", function () {
  const newCondIsValid = passWord.value.length > 8;

  if (!passwordValid && newCondIsValid) {
    validCount++;
  } else if (passwordValid && !newCondIsValid) {
    validCount--;
  }

  passwordValid = newCondIsValid;
  counting.forEach((counter) => {
    counter.textContent = validCount;
  });
  counter.forEach((item) => {
    if (validCount === 5) {
      item.style.color = "hsl(77 90% 59%)";
    } else {
      item.style.removeProperty("color");
    }
  });
  state.forEach((item) => {
    if (validCount === 5) {
      item.textContent = "assigned";
    } else {
      item.textContent = "unassigned";
    }
  });

  // Reset all indicators
  s0.style.removeProperty("background-color");
  s1.style.removeProperty("background-color");
  s2.style.removeProperty("background-color");
  s3.style.removeProperty("background-color");
  passDone.style.display = "none";
  okPass.textContent = "bending";
  if (passWord.value.length >= 18) {
    okPass.textContent = "ok";

    s3.style.backgroundColor = "hsl(77 90% 59%)";
    s2.style.backgroundColor = "hsl(77 90% 59%)";
    s1.style.backgroundColor = "hsl(77 90% 59%)";
    s0.style.backgroundColor = "hsl(77 90% 59%)";
  } else if (passWord.value.length >= 15) {
    okPass.textContent = "ok";

    s2.style.backgroundColor = "hsl(77 90% 59%)";
    s1.style.backgroundColor = "hsl(77 90% 59%)";
    s0.style.backgroundColor = "hsl(77 90% 59%)";
  } else if (passWord.value.length >= 12) {
    okPass.textContent = "ok";

    s1.style.backgroundColor = "hsl(40, 100%, 65%)";
    s0.style.backgroundColor = "hsl(40, 100%, 65%)";
  } else if (passWord.value.length > 8) {
    okPass.textContent = "ok";

    s0.style.backgroundColor = "hsl(4 100% 74%)";
    passDone.style.display = "block";
  }
});

conPass.addEventListener("input", function () {
  okConf.textContent = "bending";

  const newCondIsValid =
    conPass.value !== "" && conPass.value === passWord.value;

  if (!conPassValid && newCondIsValid) {
    validCount++;
  } else if (conPassValid && !newCondIsValid) {
    validCount--;
  }

  conPassValid = newCondIsValid;
  counting.forEach((counter) => {
    counter.textContent = validCount;
  });
  counter.forEach((item) => {
    if (validCount === 5) {
      item.style.color = "hsl(77 90% 59%)";
    } else {
      item.style.removeProperty("color");
    }
  });
  state.forEach((item) => {
    if (validCount === 5) {
      item.textContent = "assigned";
    } else {
      item.textContent = "unassigned";
    }
  });

  if (newCondIsValid) {
    conDone.style.display = "block";
    okConf.textContent = "ok";
  } else {
    conDone.style.display = "none";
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
  const newCondIsValid = getComputedStyle(check).display === "none";

  if (!checkValid && newCondIsValid) {
    validCount++;
  } else if (checkValid && !newCondIsValid) {
    validCount--;
  }

  checkValid = newCondIsValid;
  counting.forEach((counter) => {
    counter.textContent = validCount;
  });
  counter.forEach((item) => {
    if (validCount === 5) {
      item.style.color = "hsl(77 90% 59%)";
    } else {
      item.style.removeProperty("color");
    }
  });
  state.forEach((item) => {
    if (validCount === 5) {
      item.textContent = "assigned";
    } else {
      item.textContent = "unassigned";
    }
  });

  okTerm.textContent = "required";
  if (getComputedStyle(check).display === "none") {
    check.style.display = "block";
    checkValid = true;
    okTerm.textContent = "ok";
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
