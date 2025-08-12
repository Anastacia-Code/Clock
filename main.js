var time = 25 * 60;
var timerInterval;
var currentMode = "pomodoro";
var MODES = {
    pomodoro : 25,
    short : 5,
    long : 15,
}
const DEFAULT_MODES = {
    pomodoro: 25,
    short: 5,
    long: 15,
}
 var totalBreaks = 0;
 const alarmSound = new Audio('alarm.wav');

document.querySelectorAll("#modes button")
    .forEach(button => {
        button.addEventListener('click', handleModeButtons)

    }); 

    document.querySelectorAll("#duration-control input")
    .forEach(function(input) {
        input.addEventListener('change', durationControlHandler);
        input.value ='';
    })

    function durationControlHandler(event){
        var value = event.target.value.trim();
        var durationId = event.target.dataset.durationId;

        if(value != '' && !isNaN(value) && Number.isIntegar(parseFloat(value)) && parseInt(value) !=0){
            MODES[durationId] = parseInt(value);
        }
         else{
            MODES[durationId] = DEFAULT_MODES(durationId);
         }
         resetTimer();
    }


    function handleModeButtons(event){
        switchMode(event.target.dataset.modeId);
    }
    
    function updateControlButtons(isrunning){
        var start_button = document.querySelector(".timer-control.start");
        var pause_button = document.querySelector(".timer-control.pause");

        if(isrunning){
            start_button.disabled = true;
            pause_button.disabled = false;

        }

        else{
              start_button.disabled = false;
              pause_button.disabled = true;

        }
    }

      function switchMode(mode){
         
        currentMode = mode;
        document.documentElement.style.backgroundColor = "var (--" + mode + ")";

        document.querySelectorAll("#modes button")
        .forEach(elem => {
            elem.classList.remove("active")
        });

        document.querySelector(`button[data-mode-id="${mode}"]`).classList.add('active')
        resetTimer();
      }

function startTimer(){
    timerInterval = setInterval(updateTimer, 1000);
    updateControlButtons(true);
}

function pauseTimer (){
    clearInterval(timerInterval);
    updateControlButtons(false);
}

function skipTimer (){}

function updateTimer(){
    
    var minutes = Math.floor(time / 60); // 2
    var seconds = time % 60; // 5

    minutes = minutes < 10 ? "0" + minutes : minutes; // 02
    seconds = seconds < 10 ? "0" + seconds : seconds; // 05

    document.getElementById("timer").textContent = minutes + ":"  + seconds;
    if(time <= 0){
        pauseTimer();
        alarmSound.play();
        alert("Time's Up!");
        alarmSound.pause();
        alarmSound.currentTime = 0;
        nextMode();
        resetTimer();
    }
    time -= 1;
}

 function nextMode() {
    if(currentMode == "pomodoro"){
        totalBreaks += 1;
        if(totalBreaks % 4 == 0){
            switchMode("long");

        }
        else {
            switchMode ("short");
        }
     } else {
            switchMode("pomodoro");
        }
    }
    
function resetTimer(){
    time = MODES[currentMode] * 60;
    clearInterval(timerInterval);
    updateTimer();
    updateControlButtons(false);
}

