let currentDate = new Date();
let selectedDate = "";

// ✅ CORRECCIÓN CRÍTICA: Esperar a que el HTML y CSS carguen por completo antes de ejecutar el calendario
window.onload = function() {
    renderCalendar();
};

function renderCalendar(){
    const calendar = document.getElementById("calendar");
    
    // Si por alguna razón el HTML aún no está listo, evitar que se rompa el código
    if (!calendar) return; 
    
    calendar.innerHTML = "";

    let year = currentDate.getFullYear();
    let month = currentDate.getMonth();

    document.getElementById("monthYear").innerText = currentDate.toLocaleString("default", {
        month: "long",
        year: "numeric"
    });

    let tasks = JSON.parse(localStorage.getItem("tasks")) || {};
    let daysInMonth = new Date(year, month + 1, 0).getDate();

    for(let day = 1; day <= daysInMonth; day++){
        let div = document.createElement("div");
        div.className = "day";
        div.innerText = day;

        // Formato unificado YYYY-MM-DD
        let monthStr = String(month + 1).padStart(2, '0');
        let dayStr = String(day).padStart(2, '0');
        let dateKey = `${year}-${monthStr}-${dayStr}`;

        if (selectedDate === dateKey) {
            div.classList.add("selected");
        }

        // Si el día tiene tareas, añade la barrita azul
        if (tasks[dateKey] && tasks[dateKey].length > 0) {
            let bar = document.createElement("div");
            bar.className = "task-indicator-bar";
            div.appendChild(bar);
        }

        div.onclick = () => selectDay(year, month, day, div);
        calendar.appendChild(div);
    }
}

function changeMonth(direction){
    currentDate.setMonth(currentDate.getMonth() + direction);
    renderCalendar();
}

function selectDay(year, month, day, element){
    document.querySelectorAll(".day").forEach(d => d.classList.remove("selected"));
    element.classList.add("selected");

    let monthStr = String(month + 1).padStart(2, '0');
    let dayStr = String(day).padStart(2, '0');
    selectedDate = `${year}-${monthStr}-${dayStr}`;

    document.getElementById("selectedDate").innerText = `Tasks for ${day}/${month + 1}/${year}`;

    showTasks();
}

function addTask(){
    if(selectedDate === ""){
        alert("Select a day first");
        return;
    }

    let subject = document.getElementById("subject").value.trim();
    let task = document.getElementById("taskText").value.trim();

    if(task === "") {
        alert("Please enter a task description");
        return;
    }
    if(subject === "") subject = "General";

    let tasks = JSON.parse(localStorage.getItem("tasks")) || {};

    if(!tasks[selectedDate]) tasks[selectedDate] = [];

    tasks[selectedDate].push({ subject, task });
    localStorage.setItem("tasks", JSON.stringify(tasks));

    document.getElementById("subject").value = "";
    document.getElementById("taskText").value = "";

    renderCalendar();
    showTasks();
}

function showTasks(){
    let tasks = JSON.parse(localStorage.getItem("tasks")) || {};
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    if(!tasks[selectedDate] || tasks[selectedDate].length === 0) return;

    tasks[selectedDate].forEach((item, index) => {
        let li = document.createElement("li");
        
        li.innerHTML = `
            <div>
                <b>${item.subject}</b><br>${item.task}
            </div>
            <button class="delete-btn" onclick="deleteTask(${index})">Eliminar</button>
        `;
        list.appendChild(li);
    });
}

function deleteTask(index) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || {};

    if (tasks[selectedDate]) {
        tasks[selectedDate].splice(index, 1);

        if (tasks[selectedDate].length === 0) {
            delete tasks[selectedDate];
        }

        localStorage.setItem("tasks", JSON.stringify(tasks));
        
        renderCalendar();
        showTasks();
    }
}
