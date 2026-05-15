document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addBtn = document.getElementById('add-btn');
    const taskList = document.getElementById('task-list');
    const taskCount = document.getElementById('task-count');

    // Tareas iniciales para que no se vea vacío al cargar
    const initialTasks = [
        { text: "Desplegar mi frontend en Vercel", completed: true },
        { text: "Aprender sobre git push y repos", completed: false },
        { text: "Celebrar mi primer despliegue", completed: false }
    ];

    function updateCounter() {
        const total = taskList.children.length;
        const pending = Array.from(taskList.children).filter(li => !li.classList.contains('completed')).length;
        
        if (total === 0) {
            taskCount.textContent = "¡NO HAY TAREAS! DISFRUTA TU DÍA 🎉";
        } else {
            taskCount.textContent = `${pending} TAREAS PENDIENTES. ¡VAMOS!`;
        }
    }

    function createTaskElement(text, completed = false) {
        const li = document.createElement('li');
        if (completed) li.classList.add('completed');

        // Checkbox
        const checkbox = document.createElement('div');
        checkbox.className = 'custom-checkbox';
        checkbox.onclick = () => {
            li.classList.toggle('completed');
            updateCounter();
        };

        // Texto de la tarea
        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = text;

        // Botón editar (estético)
        const editBtn = document.createElement('button');
        editBtn.className = 'action-btn';
        editBtn.innerHTML = '✏️';

        // Botón eliminar
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'action-btn delete-icon';
        deleteBtn.innerHTML = '🗑️';
        deleteBtn.onclick = () => {
            li.style.opacity = '0';
            li.style.transform = 'scale(0.9)';
            setTimeout(() => {
                taskList.removeChild(li);
                updateCounter();
            }, 200);
        };

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        return li;
    }

    function addTask() {
        const text = taskInput.value.trim();
        if (text === '') return;

        const li = createTaskElement(text);
        taskList.appendChild(li);
        taskInput.value = '';
        updateCounter();
    }

    // Cargar tareas por defecto
    initialTasks.forEach(task => {
        const li = createTaskElement(task.text, task.completed);
        taskList.appendChild(li);
    });
    updateCounter();

    // Eventos
    addBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });
});