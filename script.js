import { adjustColors, randomColor } from "./helper.js";

const sectionButtonsColor = document.querySelectorAll(".set-color__button");

const colorSections = document.querySelectorAll(".color-section");

const body = document.querySelector("body");

const colorInput = document.querySelector(".color-input");

const setColorButtom = document.querySelector(".set-color-btn");

const setFontColorButtom = document.querySelector(".set-fontcolor-btn");

const alert = document.querySelector(".alert");

const sectionButtomHandler = (event) => {
  const section = event.target.closest(".color-section");
  const color = section.querySelector(".color").innerText;
  body.style.background = color;
  adjustColors(colorInput, color);
  adjustColors(setColorButtom, color);
  adjustColors(setFontColorButtom, color);
  localStorage.setItem("sectionButtomColor", color);
};

const changeSectionColorHandler = (event) => {
  const tagName = event.target.tagName;
  if (tagName !== "DIV") return;
  const result = randomColor();
  const section = event.currentTarget;
  section.style.background = result;
  section.querySelector(".color").innerText = result;
  adjustColors(section, result);
  const btn = section.querySelector("button");
  if (btn) adjustColors(btn, result);
  localStorage.setItem(section.dataset.id, result);
};

const showAlert = (message) => {
  const alertMessage = document.createElement("p");
  alertMessage.innerText = message;
  alertMessage.style.color = "red";
  alert.innerHTML = "";
  alert.append(alertMessage);
  setTimeout(() => {
    alert.innerHTML = "";
  }, 2000);
};

const inputBtnHandler = () => {
  if (!colorInput.value) return;
  const inputColor = colorInput.value;
  const isValidColor = /^#[0-9a-fA-F]{6}$/i.test(inputColor);
  !isValidColor
    ? showAlert("enter a valid color")
    : showAlert("your color is set successfully");
  body.style.background = inputColor;
  colorInput.value = "";
  adjustColors(colorInput, inputColor);
  adjustColors(setColorButtom, inputColor);
  adjustColors(setFontColorButtom, inputColor);
  localStorage.setItem("inputBackground", inputColor);
  localStorage.removeItem("sectionButtomColor");
};

const fontColorBtnHandler = () => {
  if (!colorInput.value) return;
  const inputColor = colorInput.value;
  const isValidColor = /^#[0-9a-fA-F]{6}$/i.test(inputColor);
  !isValidColor
    ? showAlert("enter a valid color")
    : showAlert("your color is set successfully");
  body.style.color = inputColor;
  colorInput.value = "";
  localStorage.setItem("fontColor", inputColor);
};

const displayLoad = () => {
  colorSections.forEach((section) => {
    const savedColor = localStorage.getItem(section.dataset.id);
    if (savedColor) {
      section.style.background = savedColor;
      section.querySelector(".color").innerText = savedColor;
      adjustColors(section, savedColor);
      const btn = section.querySelector("button");
      if (btn) adjustColors(btn, savedColor);
    }
  });
  const savedfontcolor = localStorage.getItem("fontColor");
  if (savedfontcolor) {
    body.style.color = savedfontcolor;
  }
  const savedInputColor = localStorage.getItem("inputBackground");
  if (savedInputColor) {
    body.style.background = savedInputColor;
    adjustColors(colorInput, savedInputColor);
    adjustColors(setColorButtom, savedInputColor);
    adjustColors(setFontColorButtom, savedInputColor);
  }
  const sectionBtnColor = localStorage.getItem("sectionButtomColor");
  if (sectionBtnColor) {
    body.style.background = sectionBtnColor;
    adjustColors(colorInput, sectionBtnColor);
    adjustColors(setColorButtom, sectionBtnColor);
    adjustColors(setFontColorButtom, sectionBtnColor);
  }
};

// <==============addEventListener=============>

sectionButtonsColor.forEach((button) =>
  button.addEventListener("click", sectionButtomHandler)
);

colorSections.forEach((section) => {
  section.addEventListener("click", changeSectionColorHandler);
});

setColorButtom.addEventListener("click", inputBtnHandler);
setFontColorButtom.addEventListener("click", fontColorBtnHandler);

window.addEventListener("load", displayLoad());
