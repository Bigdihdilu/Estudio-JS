function valor(x) {
    document.getElementById('display').value += x;
}

function borrardisplay(y) {
    document.getElementById('display').value = y;
}

function cal_resultado() {
    var result = eval(document.getElementById('display').value);
    document.getElementById('display').value = result;
}

document.addEventListener('keydown', function(event) {
    let tecla = event.key;
    if ("0123456789.+-*/".includes(tecla)) {
        valor(tecla);
    } else if (tecla === "Enter") {
        cal_resultado();
    } else if (tecla === "Backspace") {
        borrardisplay(document.getElementById('display').value.slice(0, -1));
    } else if (tecla === "Escape") {
        borrardisplay('');
    }
});