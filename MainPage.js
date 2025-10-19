document.getElementById('subscriptionForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Предотвращаем отправку формы

    // Сбрасываем предыдущие ошибки
    document.getElementById('nameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('successMessage').textContent = '';

    // Получаем значения полей
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    let valid = true;

    // Валидация имени
    if (name === '') {
        document.getElementById('nameError').textContent = 'Пожалуйста, введите ваше имя.';
        valid = false;
    }

    // Валидация электронной почты
    if (email === '') {
        document.getElementById('emailError').textContent = 'Пожалуйста, введите ваш E-mail.';
        valid = false;
    } else if (!validateEmail(email)) {
        document.getElementById('emailError').textContent = 'Пожалуйста, введите корректный E-mail.';
        valid = false;
    }

    // Если форма валидна, отображаем сообщение об успехе
    if (valid) {
        document.getElementById('successMessage').textContent = 'Спасибо за подписку!';
        // Здесь вы могли бы отправить данные на сервер, если это необходимо
        document.getElementById('subscriptionForm').reset(); // Очищаем форму
    }
});

// Функция для проверки формата электронной почты
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}
