const form = document.getElementById('game');
let choiceCount = 1;
let randomNumber = 0;
let result = "";
let replay = false;
let range = "";
let game = false;
let random = false;
let finish = false;

form.addEventListener('submit', function (event) {
    // Запрет на отправку формы
    event.preventDefault();

    // Функция генерации случайного числа
    function getRandomInt(min, max) {
        min = Math.ceil(min);
        max = Math.floor(max);
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // Получаем число из формы
    const quantity = parseInt(document.getElementById('quantity').value);
    // Очищаем форму
    document.getElementById('quantity').value = "";

    const selectedRadio = document.querySelector('input[name="range"]:checked');

    if (selectedRadio.value == "range_1" && quantity > 10) {
        return;
    } else if (selectedRadio.value == "range_2" && quantity > 20) {
        return;
    } else if (selectedRadio.value == "range_3" && quantity > 30) {
        return;
    } else if (selectedRadio.value == "range_4" && quantity > 40) {
        return;
    } else if (selectedRadio.value == "range_5" && quantity > 50) {
        return;
    } else if (quantity == 0) {
        return;
    }

    // Получаем значение выбраной радиокнопки 
    if (range == "") {
        range = selectedRadio.value;
        game = true;
    }
    
    // Получаем элемент p с id="text" 
    const elText = document.getElementById('text');

    const reload = document.getElementById('reload');

    // Устанавливаем диапазон чисел
    switch (range) {
        case "range_1":
            if (!random) {
                randomNumber = getRandomInt(1, 10);   
            }
            random = true;
            if (quantity <= 10) {
                if (quantity == randomNumber) {
                    elText.style.color = 'rgb(12, 92, 3)';
                    result = "Ура!!! Вы угадали с " + choiceCount + "-й попытки!";
                    replay = true;
                    finish = true;
                    choiceCount = 1;
                } else {
                    elText.style.color = 'rgb(135, 4, 4)';
                    result = quantity + " - неправильно! Введите другое число или начните новую игру, чтобы компьютер загадал новое число.";
                    replay = true;
                    choiceCount++;
                }
            }
            break;
        case "range_2":
            if (!random) {
                randomNumber = getRandomInt(1, 20);   
            }
            random = true;
            if (quantity <= 20) {
                if (quantity == randomNumber) {
                    elText.style.color = 'rgb(12, 92, 3)';
                    result = "Ура!!! Вы угадали с " + choiceCount + "-й попытки!";
                    replay = true;
                    finish = true;
                    choiceCount = 1;
                } else {
                    elText.style.color = 'rgb(135, 4, 4)';
                    result = quantity + " - неправильно! Введите другое число или начните новую игру, чтобы компьютер загадал новое число.";
                    replay = true;
                    choiceCount++;
                }
            }
            break;
        case "range_3":
            if (!random) {
                randomNumber = getRandomInt(1, 30);   
            }
            random = true;
            if (quantity <= 30) {
                if (quantity == randomNumber) {
                    elText.style.color = 'rgb(12, 92, 3)';
                    result = "Ура!!! Вы угадали с " + choiceCount + "-й попытки!";
                    replay = true;
                    finish = true;
                    choiceCount = 1;
                } else {
                    elText.style.color = 'rgb(135, 4, 4)';
                    result = quantity + " - неправильно! Введите другое число или начните новую игру, чтобы компьютер загадал новое число.";
                    replay = true;
                    choiceCount++;
                }
            }
            break;
        case "range_4":
            if (!random) {
                randomNumber = getRandomInt(1, 40);   
            }
            random = true;
            if (quantity <= 40) {
                if (quantity == randomNumber) {
                    elText.style.color = 'rgb(12, 92, 3)';
                    result = "Ура!!! Вы угадали с " + choiceCount + "-й попытки!";
                    replay = true;
                    finish = true;
                    choiceCount = 1;
                } else {
                    elText.style.color = 'rgb(135, 4, 4)';
                    result = quantity + " - неправильно! Введите другое число или начните новую игру, чтобы компьютер загадал новое число.";
                    replay = true;
                    choiceCount++;
                }
            }
            break;
        case "range_5":
            if (!random) {
                randomNumber = getRandomInt(1, 50);   
            }
            random = true;
            if (quantity <= 50) {
                if (quantity == randomNumber) {
                    elText.style.color = 'rgb(12, 92, 3)';
                    result = "Ура!!! Вы угадали с " + choiceCount + "-й попытки!";
                    replay = true;
                    finish = true;
                    choiceCount = 1;
                } else {
                    elText.style.color = 'rgb(135, 4, 4)';
                    result = quantity + " - неправильно! Введите другое число или начните новую игру, чтобы компьютер загадал новое число.";
                    replay = true;
                    choiceCount++;
                }
            }
            break;
    }

    elText.innerText = result;
    if (game) {
        const elementsRadio = document.querySelectorAll('.range');
        elementsRadio.forEach(el => el.setAttribute('disabled', ''));
    }
    if (finish) {
        const button = document.getElementById('button');
        button.setAttribute('disabled', '');
        const number = document.getElementById('quantity');
        number.setAttribute('disabled', '');
    }
    if (replay) {
        reload.innerHTML = '<button type="button" onclick="window.location.reload()">Начать новую игру</button>';
    }
    console.log(selectedRadio.value);
});