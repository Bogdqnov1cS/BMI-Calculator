function bmi(h, m) {
    h /= 100;
    return (m / h**2).toFixed(2);
}

function displayBMI() {
    var h = document.getElementById('heightInput').value;
    var m = document.getElementById('weightInput').value;
    var displayEl = document.getElementById('bmi_value');
    
    displayEl.innerHTML += bmi(h,m);
}
