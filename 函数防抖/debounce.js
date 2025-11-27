var inp = document.getElementById('input');
inp.addEventListener('input', debounce(input.value, 1000));

function debounce(func, delay) {
    console.log('debounce');
    let timeout;
    return function() {
        clearTimeout(timeout);
        timeout = setTimeout(func, delay);
    }
}