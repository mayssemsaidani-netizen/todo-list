
// Récupération des éléments HTML
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const remaining = document.getElementById("remaining");
const filters = document.querySelectorAll(".filter");
const clearCompleted = document.getElementById("clear-completed");

// Récupération des tâches sauvegardées
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// Sauvegarder les tâches
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Afficher les tâches
function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");
        li.className = "task";

        if (task.completed) {
            li.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const span = document.createElement("span");
        span.textContent = task.text;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";
        deleteButton.className = "delete-btn";

        // Terminer une tâche
        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        // Supprimer une tâche
        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            displayTasks();
        });

        li.append(checkbox, span, deleteButton);
        taskList.appendChild(li);
    });

    // Calcul des tâches restantes
    const count = tasks.filter(function(task) {
        return !task.completed;
    }).length;

    remaining.textContent =
        count + (count > 1 ? " tâches restantes" : " tâche restante");
}

// Ajouter une tâche
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        alert("Veuillez saisir une tâche !");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    input.value = "";

    saveTasks();
    displayTasks();
});

// Filtres
filters.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filters.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        displayTasks();
    });
});

// Supprimer toutes les tâches terminées
clearCompleted.addEventListener("click", function() {

    tasks = tasks.filter(function(task) {
        return !task.completed;
    });

    saveTasks();
    displayTasks();
});

// Affichage initial
displayTasks();
