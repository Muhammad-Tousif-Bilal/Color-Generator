const colorBtn = document.querySelector("#colorbtn");
const display = document.querySelector(".display");
const copyBtn = document.querySelector("#copybtn");
const recent = document.querySelectorAll(".rect");
const grdBtn = document.querySelector("#grdbtn");
const genBox = document.querySelector(".genBox");
const dwnldBtn = document.querySelector("#dwnldbtn");

let hexCode;
colorBtn.addEventListener("click", (evt) => {
  hexCode = genHEX();

  display.textContent = hexCode;
  // update bg color
  document.documentElement.style.setProperty("--bg-color", hexCode);

  colorHistory();
});

// Copy code
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(display.textContent);
    copyBtn.textContent = "✔️";

    setTimeout(() => {
      copyBtn.textContent = "Copy";
    }, 1000);
  } catch (err) {
    copyBtn.textContent = "Not Copied";
  }
});

// Recent Color
let recentColorArr = [];
function colorHistory() {
  const wraper = document.createElement("div");
  const boxes = document.querySelector(".boxes");
  const colorBox = document.createElement("div");
  const hex = document.createElement("span");

  wraper.append(colorBox, hex);
  boxes.append(wraper);

  wraper.classList.add("wraper");
  colorBox.classList.add("circle");

  colorBox.style.backgroundColor = hexCode;
  recentColorArr.unshift(hexCode);

  hex.textContent = hexCode;
  if (recentColorArr.length > 5) {
    recentColorArr.shift();
    boxes.firstChild.remove();
  }
  genBox.removeAttribute("style");
  display.style.fontSize = "3rem";
}

// Gradient Color
let grdArr = [];
grdBtn.addEventListener("click", () => {
  let hex1 = genHEX();
  let hex2 = genHEX();

  const grdWrap = document.createElement("div");
  const grdWrap2 = document.createElement("div");
  const boxCnt = document.querySelector(".grdbox");
  const grdBox1 = document.createElement("div");
  const grdBox2 = document.createElement("div");
  const grdHex = document.createElement("span");

  grdWrap.append(grdBox1, grdBox2);
  grdWrap2.append(grdWrap, grdHex);
  boxCnt.append(grdWrap2);

  grdBox1.style.backgroundColor = hex1;
  grdBox1.classList.add("square");

  grdBox2.style.backgroundColor = hex2;
  grdBox2.classList.add("square");

  let doubleHex = `${hex1}→${hex2}`;

  grdHex.textContent = doubleHex;

  grdArr.push(doubleHex);

  grdWrap2.classList.add("grdwrap2");
  grdWrap.classList.add("grdwrap");

  let gradient = `linear-gradient(to right, ${hex1}, ${hex2})`;
  genBox.style.background = gradient;

  display.style.fontSize = "1rem";
  display.textContent = gradient;

  if (grdArr.length > 1) {
    grdArr.shift();
    boxCnt.firstChild.remove();
  }
});

// Download palette
dwnldBtn.addEventListener("click", () => {
  if (recentColorArr.length === 0) {
    alert("Generate some color");
    return;
  }

  let text = recentColorArr.join("\n");
  let myBlob = new Blob([text], { type: "text/plain" });

  let url = URL.createObjectURL(myBlob);

  const a = document.createElement("a");

  a.href = url;
  a.download = "my-palette.txt";
  a.click();

  URL.revokeObjectURL(url);
});

// Two hex code
function genHEX() {
  const char = "0123456789ABCDEF";
  let randNum;
  let randSring = "";
  for (let i = 0; i < 6; i++) {
    randNum = char[Math.floor(Math.random() * 16)];

    randSring = randSring + `${randNum}`;
  }

  return "#" + randSring;
}
