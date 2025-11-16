"use strict";

const myCheckBox = document.querySelector(".myCheckBox");
const visaBtn = document.querySelector(".visaBtn");
const rupayBtn = document.querySelector(".rupayBtn");
const masterBtn = document.querySelector(".masterBtn");
const paypalBtn = document.querySelector(".paypalBtn");
const submitBtn = document.querySelector(".submitBtn");
const resultCheckBox = document.querySelector(".resultCheckBox");
const resultRadioBtn = document.querySelector(".resultRadioBtn");

submitBtn.onclick = () => {
  // ! Check Box Condition
  if (myCheckBox.checked) {
    resultCheckBox.textContent = "You are Subscribed";
  } else {
    resultCheckBox.textContent = "You are NOT Subscribed";
  }

  // ! Radio Button Condition
  if (visaBtn.checked) {
    resultRadioBtn.textContent = "You are paying through Visa credit card";
  } else if (rupayBtn.checked) {
    resultRadioBtn.textContent = "You are paying through Rupay credit card";
  } else if (masterBtn.checked) {
    resultRadioBtn.textContent = "Ypu are paying through Master credit card";
  } else if (paypalBtn.checked) {
    resultRadioBtn.textContent = "You are paying through Paypal gateway";
  } else {
    resultRadioBtn.textContent = "Select any of the payment gateway";
  }
};
