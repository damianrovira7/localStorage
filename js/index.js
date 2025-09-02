document.getElementById('buttonText').addEventListener('click', function() {
    const localValue = document.getElementById('inputText').value;
    localStorage.setItem('savedInformation', localValue);
})