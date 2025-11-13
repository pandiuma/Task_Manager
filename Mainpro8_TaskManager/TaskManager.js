 let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let editIndex = null;

    const titleInput = document.getElementById('taskTitle');
    const categoryInput = document.getElementById('taskCategory');
    const dateInput = document.getElementById('dueDate');
    const addBtn = document.getElementById('addBtn');
    const taskTable = document.getElementById('taskTable');

    const filterCategory = document.getElementById('filterCategory');
    const filterStatus = document.getElementById('filterStatus');
    const sortBtn = document.getElementById('sortBtn');

      function displayTasks(list = tasks) {
      taskTable.innerHTML = "";
      list.forEach((task, index) => {
        const row = document.createElement('tr');
        row.className = task.completed ? 'completed' : '';
        row.innerHTML = `
          <td>${task.title}</td>
          <td>${task.category}</td>
          <td>${task.dueDate || '-'}</td>
          <td>${task.completed ? 'Completed' : 'Pending'}</td>
          <td class="actions">
            <button class="complete" onclick="toggleComplete(${index})">${task.completed ? 'Undo' : 'Done'}</button>
            <button class="edit" onclick="editTask(${index})">Edit</button>
            <button class="delete" onclick="deleteTask(${index})">Delete</button>
          </td>
        `;
        taskTable.appendChild(row);
      });
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
     addBtn.addEventListener('click', () => {
      const title = titleInput.value.trim();
      const category = categoryInput.value;
      const dueDate = dateInput.value;

      if (!title) {
        alert("Please enter a task title!");
        return;
      }
       const newTask = { title, category, dueDate, completed: false };

      if (editIndex === null) {
        tasks.push(newTask);
      } else {
        tasks[editIndex] = newTask;
        editIndex = null;
        addBtn.textContent = "Add Task";
      }

      titleInput.value = "";
      dateInput.value = "";
      displayTasks();
    });
      function toggleComplete(index) {
      tasks[index].completed = !tasks[index].completed;
      displayTasks();
    }
 function editTask(index) {
      const task = tasks[index];
      titleInput.value = task.title;
      categoryInput.value = task.category;
      dateInput.value = task.dueDate;
      editIndex = index;
      addBtn.textContent = "Update Task";
    }
    function deleteTask(index) {
      if (confirm("Are you sure you want to delete this task?")) {
        tasks.splice(index, 1);
        displayTasks();
      }
    }
     function applyFilters() {
      let filtered = tasks;

      if (filterCategory.value !== "All") {
        filtered = filtered.filter(task => task.category === filterCategory.value);
      }

      if (filterStatus.value !== "All") {
        const isCompleted = filterStatus.value === "Completed";
        filtered = filtered.filter(task => task.completed === isCompleted);
      }

      displayTasks(filtered);
    }
    filterCategory.addEventListener('change', applyFilters);
    filterStatus.addEventListener('change', applyFilters);

    sortBtn.addEventListener('click', () => {
      tasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
      displayTasks();
    });
      displayTasks();