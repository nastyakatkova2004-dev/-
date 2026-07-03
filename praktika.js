// Функция для определения дня недели
function getWeekday(day, month, year) {
    const date = new Date(year, month - 1, day);
    const weekdays = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
    return weekdays[date.getDay()];
}

// Функция для проверки високосного года
function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

// Функция для вычисления возраста
function calculateAge(day, month, year) {
    const birthDate = new Date(year, month - 1, day);
    const today = new Date();
    
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    return age;
}

// Функция для отображения цифр в стиле электронного табло
function getLedDigit(digit) {
    const digits = {
        '0': [' *** ', '*   *', '*   *', '*   *', ' *** '],
        '1': ['  *  ', ' **  ', '  *  ', '  *  ', ' *** '],
        '2': [' *** ', '   * ', ' *** ', '*    ', ' *** '],
        '3': [' *** ', '   * ', ' *** ', '   * ', ' *** '],
        '4': ['*   *', '*   *', ' *** ', '   * ', '   * '],
        '5': [' *** ', '*    ', ' *** ', '   * ', ' *** '],
        '6': [' *** ', '*    ', ' *** ', '*   *', ' *** '],
        '7': [' *** ', '   * ', '  *  ', '  *  ', '  *  '],
        '8': [' *** ', '*   *', ' *** ', '*   *', ' *** '],
        '9': [' *** ', '*   *', ' *** ', '   * ', ' *** '],
        ' ': ['     ', '     ', '     ', '     ', '     ']
    };
    return digits[digit] || digits[' '];
}

function printLedNumber(numberStr) {
    // Создаём массив для 5 строк
    const lines = ['', '', '', '', ''];
    
    // Обрабатываем каждый символ
    for (const char of numberStr) {
        const digitLines = getLedDigit(char);
        for (let i = 0; i < 5; i++) {
            lines[i] += digitLines[i] + '  '; // Пробел между цифрами
        }
    }
    
    // Выводим результат
    console.log('\n' + '='.repeat(50));
    console.log('Ваша дата рождения на электронном табло:');
    console.log('='.repeat(50) + '\n');
    
    for (const line of lines) {
        console.log(line);
    }
}

// Функция для валидации даты
function isValidDate(day, month, year) {
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && 
           date.getMonth() === month - 1 && 
           date.getDate() === day;
}

// Основная функция (для Node.js с readline)
function main() {
    const readline = require('readline');
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    
    console.log('=== Калькулятор даты рождения ===\n');
    
    rl.question('Введите день рождения (1-31): ', (dayInput) => {
        rl.question('Введите месяц рождения (1-12): ', (monthInput) => {
            rl.question('Введите год рождения: ', (yearInput) => {
                const day = parseInt(dayInput);
                const month = parseInt(monthInput);
                const year = parseInt(yearInput);
                
                if (isNaN(day) || isNaN(month) || isNaN(year)) {
                    console.log('Ошибка: Введите корректные числовые значения!');
                    rl.close();
                    return;
                }
                
                if (!isValidDate(day, month, year)) {
                    console.log('Ошибка: Введена некорректная дата!');
                    rl.close();
                    return;
                }
                
                // Определяем день недели
                const weekday = getWeekday(day, month, year);
                console.log(`\n📅 День недели: ${weekday}`);
                
                // Проверяем високосность
                if (isLeapYear(year)) {
                    console.log(`📆 ${year} год был високосным`);
                } else {
                    console.log(`📆 ${year} год не был високосным`);
                }
                
                // Вычисляем возраст
                const age = calculateAge(day, month, year);
                console.log(`🎂 Вам сейчас ${age} ${getAgeWord(age)}`);
                
                // Выводим дату в LED-стиле
                const dateStr = `${String(day).padStart(2, '0')} ${String(month).padStart(2, '0')} ${year}`;
                printLedNumber(dateStr);
                
                rl.close();
            });
        });
    });
}

// Склонение слова "год"
function getAgeWord(age) {
    const lastDigit = age % 10;
    const lastTwoDigits = age % 100;
    
    if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
        return 'лет';
    }
    
    switch (lastDigit) {
        case 1: return 'год';
        case 2:
        case 3:
        case 4: return 'года';
        default: return 'лет';
    }
}

// Альтернативная версия для браузера (с prompt)
function browserVersion() {
    const day = parseInt(prompt('Введите день рождения (1-31):'));
    const month = parseInt(prompt('Введите месяц рождения (1-12):'));
    const year = parseInt(prompt('Введите год рождения:'));
    
    if (isNaN(day) || isNaN(month) || isNaN(year)) {
        console.log('Ошибка: Введите корректные числовые значения!');
        return;
    }
    
    if (!isValidDate(day, month, year)) {
        console.log('Ошибка: Введена некорректная дата!');
        return;
    }
    
    // Определяем день недели
    const weekday = getWeekday(day, month, year);
    console.log(`\n📅 День недели: ${weekday}`);
    
    // Проверяем високосность
    if (isLeapYear(year)) {
        console.log(`📆 ${year} год был високосным`);
    } else {
        console.log(`📆 ${year} год не был високосным`);
    }
    
    // Вычисляем возраст
    const age = calculateAge(day, month, year);
    console.log(`🎂 Вам сейчас ${age} ${getAgeWord(age)}`);
    
    // Выводим дату в LED-стиле
    const dateStr = `${String(day).padStart(2, '0')} ${String(month).padStart(2, '0')} ${year}`;
    printLedNumber(dateStr);
}

// Запуск программы
if (typeof require !== 'undefined' && require.main === module) {
    main(); // Для Node.js
}

// Экспортируем функции для использования в других модулях
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getWeekday,
        isLeapYear,
        calculateAge,
        printLedNumber,
        isValidDate
    };
}