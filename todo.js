 let toDoList = ["Reading", "Do some sports", "Watch a Movie", "Buy a book"];
        
        document.addEventListener('DOMContentLoaded', function() { 
            loadTasksFromStorage();
            displayTasks();
            
            const form = document.getElementById("form");
            form.addEventListener('submit', function(event) {
                event.preventDefault();
                addNewTask();
            });
        });
        
        function saveTasksToStorage() {
            localStorage.setItem('todoList', JSON.stringify(toDoList));
        }
        
        function loadTasksFromStorage() {
            const savedTasks = localStorage.getItem('todoList');
            if (savedTasks) {
                toDoList = JSON.parse(savedTasks);
            }
        }
        
        function displayTasks() {
            const toDoHtml = document.getElementById("todo");
            toDoHtml.innerHTML = "";
            
            toDoList.forEach(function(task, index) {
                const li = document.createElement("li");
                li.innerHTML = `
                    <span>${task}</span>
                    <button class="delete-btn" onclick="deleteTask(${index})">
                        Sil
                    </button>
                `;
                toDoHtml.appendChild(li);
            });
        }
        
        function addNewTask() {
            const input = document.getElementById("item");
            const taskText = input.value.trim();
            
            if (taskText === "") {
                alert("Lütfen bir görev yazın!");
                return;
            }
            
            toDoList.push(taskText);
            saveTasksToStorage();
            displayTasks();
            input.value = "";
        }
        
        function deleteTask(index) {
            if (confirm("Bu görevi silmek istediğinize emin misiniz?")) {
                toDoList.splice(index, 1);
                saveTasksToStorage();
                displayTasks();
            }
        }
        
        function clearAllTasks() {
            if (toDoList.length === 0) {
                alert("Silinecek görev bulunmuyor!");
                return;
            }
            
            if (confirm("TÜM görevleri silmek istediğinize emin misiniz?")) {
                toDoList = [];
                localStorage.removeItem('todoList');
                displayTasks();
            }
        }