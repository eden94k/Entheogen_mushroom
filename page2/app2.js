// Decision tree logic
const transitions = {
  'q1-yes': 'q2-exp',
  'q1-no': 'q2-new',
  'q2-new-yes': 'q3-new-med',
  'q2-new-no': 'q3-new-clear',
  'q2-exp-yes': 'q3-exp-good',
  'q2-exp-no': 'q3-exp-bad',
  'q3-new-med-yes': 'q3-new-clear',
  'q3-new-clear-yes': 'result-low',
  'q3-new-clear-no': 'result-wait',
  'q3-exp-good-yes': 'q4-intensity',
  'q3-exp-good-no': 'result-moderate',
  'q3-exp-bad-yes': 'result-micro',
  'q3-exp-bad-no': 'result-not-ready',
  'q4-intensity-yes': 'result-heroic',
  'q4-intensity-no': 'result-moderate'
};

document.getElementById('decision-tree').addEventListener('click', function(e) {
  var btn = e.target.closest('[data-question]');
  if (!btn) return;

  var questionId = btn.getAttribute('data-question');
  var answer = btn.getAttribute('data-answer');
  var key = questionId + '-' + answer;
  var nextId = transitions[key];

  if (!nextId) return;

  var current = document.getElementById(questionId);
  var next = document.getElementById(nextId);

  if (current && next) {
    current.classList.add('hidden');
    next.classList.remove('hidden');
  }
});

function restartTree() {
  var allCards = document.querySelectorAll('.question-card, .result-card');
  allCards.forEach(function(card) {
    card.classList.add('hidden');
  });
  document.getElementById('q1').classList.remove('hidden');
}

// Weather API
var nyWeatherApi = "https://api.openweathermap.org/data/2.5/onecall?lat=40.71455&lon=-74.00712&exclude=alerts,hourly,minutely,daily&units=imperial&appid=7443632bda804a9449c52da809595abc";

async function nyWeather() {
  try {
    var response = await fetch(nyWeatherApi);
    var data = await response.json();
    document.getElementById('nyc').textContent = Math.round(data.current.temp) + '\u00B0F';
  } catch (err) {
    document.getElementById('nyc').textContent = 'unavailable';
  }
}

nyWeather();
