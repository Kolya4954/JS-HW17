// 1
const buttonRef = document.querySelector(".button");
console.log(buttonRef);

const inputRef = document.querySelector("[type='text']");
console.log(inputRef);
inputRef.value = "hello";

//2
const imageRef = document.querySelector(".image");
console.log(imageRef);
imageRef.src = "https://images.pexels.com/photos/1557652/pexels-photo-1557652.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500";

// 3
const linkRef = document.querySelector("a");
linkRef.href = "https://www.instagram.com/";
console.log(linkRef);


const imageEl = document.querySelector(".image2");
imageEl.alt = "giraffe"
console.log(imageEl);

// 4 

const listRef = document.querySelector(".list")
listRef.firstElementChild.textContent = "hello world";