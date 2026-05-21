// LOADING SCREEN

window.onload = () => {

  setTimeout(() => {

    document.getElementById("loadingScreen")
    .style.display = "none";

  }, 2500);

};

// PAGE FUNCTIONS

function hideAllPages(){

  document.querySelectorAll(".page")
  .forEach(page => {

    page.classList.remove("active");

  });

}

function openGift(){

  hideAllPages();

  document.getElementById("scrapbookPage")
  .classList.add("active");

  confetti({
    particleCount:200,
    spread:120
  });

}

function showNoPage(){

  hideAllPages();

  document.getElementById("noPage")
  .classList.add("active");

}

function backHome(){

  hideAllPages();

  document.getElementById("page1")
  .classList.add("active");

}

function openNote(number){

  hideAllPages();

  document.getElementById("note" + number)
  .classList.add("active");

}

function goBack(){

  hideAllPages();

  document.getElementById("scrapbookPage")
  .classList.add("active");

}