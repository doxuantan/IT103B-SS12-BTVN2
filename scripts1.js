// Mảng mặc định
const initialTodos = [
    { id: 1, task: "Mua bánh chưng", done: false },
    { id: 2, task: "Dọn nhà đón Tết", done: false },
    { id: 3, task: "Gói bánh chưng", done: false },
    { id: 4, task: "Trang trí nhà cửa bằng hoa mai, hoa đào", done: false },
    { id: 5, task: "Mua phong bao lì xì", done: false },
    { id: 6, task: "Chuẩn bị mâm ngũ quả", done: false }
];

// Lấy dữ liệu từ localStorage
function getTodos() {
    const data = localStorage.getItem("myTodos");

    if (data) {
        return JSON.parse(data);
    } else {
        localStorage.setItem("myTodos", JSON.stringify(initialTodos));
        return initialTodos;
    }
}

// Lưu lại localStorage
function saveTodos(todos) {
    localStorage.setItem("myTodos", JSON.stringify(todos));
}

// Hiển thị danh sách
function renderTodos() {
    const list = document.getElementById("todo-list");
    list.innerHTML = "";

    const todos = getTodos();

    todos.forEach(todo => {
        const li = document.createElement("li");
        li.textContent = todo.task;

        if (todo.done) {
            li.classList.add("completed");
        }

        li.addEventListener("click", () => {
            todo.done = !todo.done;   // đảo trạng thái
            saveTodos(todos);         // lưu lại
            renderTodos();            // render lại
        });

        list.appendChild(li);
    });
}

// Khi load trang
document.addEventListener("DOMContentLoaded", renderTodos);