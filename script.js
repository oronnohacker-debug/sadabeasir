function enableSound() {
  var song = document.getElementById("bgMusic");
  song.muted = false;
  song.play();
}

var images = ["img1.jpg", "img2.jpg", "img3.jpg"];
var index = 0;

setInterval(function () {
  index++;
  if (index >= images.length) {
    index = 0;
  }
  document.getElementById("slider").src = images[index];
}, 3000); // 3 second por por change
var images = ["img1.jpg", "img2.jpg", "img3.jpg"];
var index = 0;
var slider = document.getElementById("slider");

setInterval(function () {
  index++;

  if (index >= images.length) {
    index = 0;
  }

  slider.style.opacity = 0;

  setTimeout(function () {
    slider.src = images[index];
    slider.style.opacity = 1;
  }, 500);

}, 3000); // 3 second por por change


// ===== Photo Slider =====
var images = ["img1.jpg","img2.jpg","img3.jpg"];
var index = 0;
var slider = document.getElementById("slider");

function showImage(i){
  slider.style.opacity = 0;
  setTimeout(function(){
    slider.src = images[i];
    slider.style.opacity = 1;
  }, 500);
}

function nextImage(){
  index++;
  if(index >= images.length) index = 0;
  showImage(index);
}

function prevImage(){
  index--;
  if(index < 0) index = images.length - 1;
  showImage(index);
}

setInterval(nextImage, 3000);

// ===== Music =====
function enableSound(){
  var song = document.getElementById("bgMusic");
  song.muted = false;
  song.play();
}

// ===== Theme Toggle =====
document.getElementById("themeToggle").addEventListener("click", function(){
  document.body.classList.toggle("light-mode");
});

// ===== Contact Form =====
function submitForm(){
  var name = document.getElementById("nameInput").value;
  var email = document.getElementById("emailInput").value;
  var message = document.getElementById("messageInput").value;

  if(!name || !email || !message){
    document.getElementById("messageDisplay").style.color = "red";
    document.getElementById("messageDisplay").innerText = "Fill all fields!";
    return;
  }

  document.getElementById("messageDisplay").style.color = "green";
  document.getElementById("messageDisplay").innerHTML = 
    "Thanks, " + name + "! Your message has been sent.";
  document.getElementById("contactForm").reset();
}

