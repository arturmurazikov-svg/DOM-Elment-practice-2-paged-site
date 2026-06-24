
const btn = document.getElementById('btn');
const body = document.body;

btn.onclick = function(){
    if (body.style.backgroundColor === 'white') {
        body.style.background = 'black';
        body.style.color = 'white';
        btn.textContent = '🌖'
    } else {
        body.style.background = 'white';
        body.style.color = 'black';
        btn.textContent = '☀️'
    }
}


const joke = document.getElementById('joke');

function guilt(){
    joke.innerText = 'I screawed u over LOL'
    joke.style.width = '150px'
    joke.style.height = '45px'
    joke.style.marginTop = '53px'
    joke.style.marginLeft = '550px'
    joke.style.color = 'red'
    joke.style.background = 'yellow'
}

joke.onclick = guilt;


const surpriseBtn = document.getElementById('surprise-btn');
const secretText = document.getElementById('secret-text');

function showSurprise() {
    secretText.style.display = 'block'; 
}

surpriseBtn.onclick = showSurprise;


const kruug = document.getElementById('kruug');
const lamp = document.getElementById('lamp');

function color(){
    lamp.style.background = 'green';
}

kruug.onclick = color;

