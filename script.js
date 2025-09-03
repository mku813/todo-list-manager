class TodoManager {
    constructor() {
        this.todos = this.loadTodos();
        this.currentFilter = 'all';
        this.editingId = null;
        
        this.initializeElements();
        this.bindEvents();
        this.render();
    }

    initializeElements() {
        this.todoInput = document.getElementById('todoInput');
        this.addBtn = document.getElementById('addBtn');
        this.todoList = document.getElementById('todoList');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.totalCount = document.getElementById('totalCount');
        this.pendingCount = document.getElementById('pendingCount');
        this.completedCount = document.getElementById('completedCount');
    }

    bindEvents() {
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });

        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });
    }

    addTodo() {
        const text = this.todoInput.value.trim();
        if (!text) return;

        const todo = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.todos.push(todo);
        this.todoInput.value = '';
        this.saveTodos();
        this.render();
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.saveTodos();
        this.render();
    }

    toggleTodo(id) {
        const todo = this.todos.find(todo => todo.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveTodos();
            this.render();
        }
    }

    editTodo(id) {
        this.editingId = id;
        this.render();
    }

    saveEdit(id, newText) {
        const todo = this.todos.find(todo => todo.id === id);
        if (todo && newText.trim()) {
            todo.text = newText.trim();
            this.editingId = null;
            this.saveTodos();
            this.render();
        }
    }

    cancelEdit() {
        this.editingId = null;
        this.render();
    }

    setFilter(filter) {
        this.currentFilter = filter;
        
        this.filterBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === filter) {
                btn.classList.add('active');
            }
        });
        
        this.render();
    }

    getFilteredTodos() {
        switch (this.currentFilter) {
            case 'completed':
                return this.todos.filter(todo => todo.completed);
            case 'pending':
                return this.todos.filter(todo => !todo.completed);
            default:
                return this.todos;
        }
    }

    render() {
        const filteredTodos = this.getFilteredTodos();
        
        if (filteredTodos.length === 0) {
            this.todoList.innerHTML = `
                <div class="empty-state">
                    <div style="font-size: 48px; margin-bottom: 15px;">📝</div>
                    <p>${this.getEmptyMessage()}</p>
                </div>
            `;
        } else {
            this.todoList.innerHTML = filteredTodos.map(todo => 
                this.createTodoHTML(todo)
            ).join('');
        }

        this.updateStats();
        this.bindTodoEvents();
    }

    getEmptyMessage() {
        switch (this.currentFilter) {
            case 'completed':
                return '완료된 할일이 없습니다.';
            case 'pending':
                return '미완료 할일이 없습니다.';
            default:
                return '할일을 추가해보세요!';
        }
    }

    createTodoHTML(todo) {
        if (this.editingId === todo.id) {
            return `
                <li class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
                    <input type="checkbox" class="todo-checkbox" 
                           ${todo.completed ? 'checked' : ''} 
                           onchange="todoManager.toggleTodo(${todo.id})">
                    <input type="text" class="todo-edit-input" 
                           value="${todo.text}" 
                           onkeypress="if(event.key==='Enter') todoManager.saveEdit(${todo.id}, this.value)"
                           id="edit-input-${todo.id}">
                    <div class="todo-actions">
                        <button class="save-btn" onclick="todoManager.saveEdit(${todo.id}, document.getElementById('edit-input-${todo.id}').value)">저장</button>
                        <button class="cancel-btn" onclick="todoManager.cancelEdit()">취소</button>
                    </div>
                </li>
            `;
        }

        return `
            <li class="todo-item ${todo.completed ? 'completed' : ''}">
                <input type="checkbox" class="todo-checkbox" 
                       ${todo.completed ? 'checked' : ''} 
                       onchange="todoManager.toggleTodo(${todo.id})">
                <span class="todo-text">${todo.text}</span>
                <div class="todo-actions">
                    <button class="edit-btn" onclick="todoManager.editTodo(${todo.id})">수정</button>
                    <button class="delete-btn" onclick="todoManager.deleteTodo(${todo.id})">삭제</button>
                </div>
            </li>
        `;
    }

    bindTodoEvents() {
        const editInputs = document.querySelectorAll('.todo-edit-input');
        editInputs.forEach(input => {
            input.focus();
            input.select();
        });
    }

    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(todo => todo.completed).length;
        const pending = total - completed;

        this.totalCount.textContent = `총 ${total}개`;
        this.pendingCount.textContent = `미완료 ${pending}개`;
        this.completedCount.textContent = `완료 ${completed}개`;
    }

    saveTodos() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    loadTodos() {
        const saved = localStorage.getItem('todos');
        return saved ? JSON.parse(saved) : [];
    }
}

const todoManager = new TodoManager();