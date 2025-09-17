document.getElementById("red").textContent = "Adiós";

const blueHeaders = document.getElementsByClassName("blue");
if(blueHeaders.length > 0){
  blueHeaders[0].style.color = "orange";
}

document.getElementById("clickable").addEventListener("click", () => {
  document.getElementById("clickable").style.color = "brown";
;
});