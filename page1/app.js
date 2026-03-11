const pullPortal = document.querySelector('.portalbtn');
const getItem3 = document.querySelector('.item3');
const getItem4 = document.querySelector('.item4');

pullPortal.addEventListener('click', function(e) {
  getItem3.classList.add("change");
  getItem4.classList.remove("change");
});
