const form = document.getElementById('regForm');
const success = document.querySelector('.success');
const cancelBtn = document.querySelector('.btn-cancel');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    success.style.display = 'block';
});

cancelBtn.addEventListener('click', function() {
    form.reset();
    success.style.display = 'none';
});