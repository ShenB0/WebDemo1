let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `${myName}！我是千早爱音`;
  }
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `${storedName}！我是千早爱音`;
}

myButton.onclick = function () {
  setUserName();
};

const myImage = document.querySelector("img");

myImage.onclick = () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/aiyin1.gif") {
    myImage.setAttribute("src", "images/nailong.gif");
    const myHeading2 = document.querySelector("h1");
    myHeading2.textContent = "骗你的我是奶龙";
  } else {
    myImage.setAttribute("src", "images/aiyin2.gif");
    const myHeading2 = document.querySelector("h1");
    myHeading2.textContent = "骗你的我是千早爱音";
  }
};
