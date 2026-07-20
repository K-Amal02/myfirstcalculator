function appendValue(value) {
    document.getElementById('screen').value += value;
}

function clearScreen() {
    document.getElementById('screen').value = '';
}

function calculate() {
    const screen = document.getElementById('screen');
    try {
        screen.value = eval(screen.value);
    } catch (error) {
        screen.value = 'Erreur';
    }
}

document.getElementById('screen').addEventListener('keyup', function(event) {
    if (event.key === 'Enter') {
        calculate();
    }
});

