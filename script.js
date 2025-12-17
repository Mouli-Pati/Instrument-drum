const audioLinks = {
  w: "https://files.codingninjas.in/tom-1-28537.mp3",
  a: "https://files.codingninjas.in/tom-2-28541.mp3",
  s: "https://files.codingninjas.in/tom-3-28542.mp3",
  d: "https://files.codingninjas.in/tom-4-28543.mp3",
  j: "https://files.codingninjas.in/snare-28545.mp3",
  k: "https://files.codingninjas.in/crash-28546.mp3",
  l: "https://files.codingninjas.in/kick-bass-28547.mp3",
};

let drums = document.querySelectorAll(".drum");
drums.forEach((drum) => {
  drum.addEventListener("click", () => {
    const text = drum.textContent;
    makeSound(text);
  });
});
document.addEventListener("keypress", (event) => {
  const text = event.key;
  makeSound(text);
});
function makeSound(text) {
  const audioSrc = audioLinks[text];
  if (audioSrc) {
    const audio = new Audio(audioSrc);
    audio.play();
  } else {
    console.log("invalidKey ", text);
  }
}