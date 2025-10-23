let currentDate = new Date();
let viewMode = 'monthly';
let events = {};
let selectedDate = null;

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

function renderCalendar() {
    if (viewMode === 'monthly') {
        renderMonthlyView();
    } else {
        renderWeeklyView();
    }
}

function renderMonthlyView() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    document.getElementById('currentMonth').textContent =
        `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const prevLastDay = new Date(year, month, 0);

    const firstDayWeek = firstDay.getDay();
    const lastDate = lastDay.getDate();
    const prevLastDate = prevLastDay.getDate();

    let html = '<div class="calendar-grid">';

    daysOfWeek.forEach(day => {
        html += `<div class="day-header">${day}</div>`;
    });

    for (let i = firstDayWeek - 1; i >= 0; i--) {
        const date = prevLastDate - i;
        html += `<div class="calendar-cell other-month">
                    <div class="cell-date">${date}</div>
                </div>`;
    }

    const today = new Date();
    for (let date = 1; date <= lastDate; date++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;
        const isToday = today.getDate() === date &&
            today.getMonth() === month &&
            today.getFullYear() === year;

        let cellClass = 'calendar-cell';
        if (isToday) cellClass += ' today';

        html += `<div class="${cellClass}" onclick="openModal('${dateStr}')">
                    <div class="cell-date">${date}</div>`;

        if (events[dateStr]) {
            events[dateStr].forEach(event => {
                html += `<div class="event">${event}</div>`;
            });
        }

        html += '</div>';
    }

    const remainingCells = 42 - (firstDayWeek + lastDate);
    for (let i = 1; i <= remainingCells; i++) {
        html += `<div class="calendar-cell other-month">
                    <div class="cell-date">${i}</div>
                </div>`;
    }

    html += '</div>';
    document.getElementById('calendarContent').innerHTML = html;
}

function renderWeeklyView() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const date = currentDate.getDate();

    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(date - currentDate.getDay());

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);

    document.getElementById('currentMonth').textContent =
        `Week of ${monthNames[startOfWeek.getMonth()]} ${startOfWeek.getDate()}, ${year}`;

    let html = '<div class="week-grid">';

    daysOfWeek.forEach(day => {
        html += `<div class="day-header">${day}</div>`;
    });

    const today = new Date();
    for (let i = 0; i < 7; i++) {
        const currentDay = new Date(startOfWeek);
        currentDay.setDate(startOfWeek.getDate() + i);

        const dayYear = currentDay.getFullYear();
        const dayMonth = currentDay.getMonth();
        const dayDate = currentDay.getDate();

        const dateStr = `${dayYear}-${String(dayMonth + 1).padStart(2, '0')}-${String(dayDate).padStart(2, '0')}`;

        const isToday = today.getDate() === dayDate &&
            today.getMonth() === dayMonth &&
            today.getFullYear() === dayYear;

        let cellClass = 'week-cell';
        if (isToday) cellClass += ' today';

        html += `<div class="${cellClass}" onclick="openModal('${dateStr}')">
                    <div class="cell-date">${dayDate}</div>`;

        if (events[dateStr]) {
            events[dateStr].forEach(event => {
                html += `<div class="event">${event}</div>`;
            });
        }

        html += '</div>';
    }

    html += '</div>';
    document.getElementById('calendarContent').innerHTML = html;
}

function toggleView() {
    const toggleBtn = document.querySelector('.view-toggle');
    if (viewMode === 'monthly') {
        viewMode = 'weekly';
        toggleBtn.textContent = 'Monthly View';
    } else {
        viewMode = 'monthly';
        toggleBtn.textContent = 'Weekly View';
    }
    renderCalendar();
}

function previousPeriod() {
    if (viewMode === 'monthly') {
        currentDate.setMonth(currentDate.getMonth() - 1);
    } else {
        currentDate.setDate(currentDate.getDate() - 7);
    }
    renderCalendar();
}

function nextPeriod() {
    if (viewMode === 'monthly') {
        currentDate.setMonth(currentDate.getMonth() + 1);
    } else {
        currentDate.setDate(currentDate.getDate() + 7);
    }
    renderCalendar();
}

function goToToday() {
    currentDate = new Date();
    renderCalendar();
}

function openModal(dateStr) {
    selectedDate = dateStr;
    document.getElementById('eventModal').classList.add('active');
    document.getElementById('eventName').value = '';
    document.getElementById('eventName').focus();
}

function closeModal() {
    document.getElementById('eventModal').classList.remove('active');
    selectedDate = null;
}

function saveEvent() {
    const eventName = document.getElementById('eventName').value.trim();

    if (!eventName) {
        alert('Please enter an event name');
        return;
    }

    if (!events[selectedDate]) {
        events[selectedDate] = [];
    }

    events[selectedDate].push(eventName);
    closeModal();
    renderCalendar();
}

document.getElementById('eventName').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        saveEvent();
    }
});

renderCalendar();