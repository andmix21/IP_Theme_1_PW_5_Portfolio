function tic() {
    // 1. Поиск элемента в DOM
    const timerElement = document.getElementById('countdown');
    
    // Если элемент не найден, выполнение прерывается
    if (!timerElement) return;

    // 2. Получение текущего времени
    const now = new Date();

    // 3. Создание объекта "Конец сегодняшнего дня" (23:59:59)
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    // 4. Вычисление разницы в миллисекундах
    const diff = endOfDay - now;

    // 5. Перевод миллисекунд в часы, минуты и секунды
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    // 6. Форматирование значения: добавление ведущего нуля, если число < 10
    const format = (num) => String(num).padStart(2, '0');

    // 7. Вывод результата в DOM - внутрь тега <samp>
    timerElement.textContent = `${format(hours)} : ${format(minutes)} : ${format(seconds)}`;
}

// Функция запускается сразу после загрузки страницы
tic();

// Вызов функции каждые 1000 миллисекунд (1 секунду)
setInterval(tic, 1000);