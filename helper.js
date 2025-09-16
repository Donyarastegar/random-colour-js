const hexToRgb = (hex) => {
  hex = hex.replace(/^#/, "");
  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((h) => h + h)
      .join("");
  }

  const num = parseInt(hex, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
};

const getBrightness = (hex) => {
  const { r, g, b } = hexToRgb(hex);
  return (r * 299 + g * 587 + b * 114) / 1000;
};

const adjustColors = (element, bgColor) => {
  const brightness = getBrightness(bgColor);
  const textColor = brightness > 200 ? "black" : "white";

  element.style.color = textColor;

  if (element.tagName === "BUTTON" || element.tagName === "INPUT") {
    element.style.backgroundColor = bgColor;
    element.style.border = `1px solid ${textColor}`;
  }
};

const randomColor = () => {
  let color = "#";
  const colorLetter = "0123456789ABCDEF";
  for (let i = 0; i < 6; i++) {
    color += colorLetter[Math.floor(Math.random() * 16)];
  }
  return color;
};

export { adjustColors, randomColor };
