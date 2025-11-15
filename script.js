function addTodo() {
    const input = document.getElementById("todoInput");
    const text = input.value.trim();

    if (!text) {
        alert("Iltimos, biror narsa yozing!");
        return;
    }

    const list = document.getElementById("todoList");

    const li = document.createElement("li");
    li.className = "list-group-item d-flex align-items-center justify-content-between";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input me-2";
    checkbox.onchange = () => li.classList.toggle("done");

    const span = document.createElement("span");
    span.textContent = text;

     const btnGroup = document.createElement("div");
    btnGroup.className = "btn-group";


    const editBtn = document.createElement("button");
    editBtn.className = "btn btn-warning btn-sm";
    editBtn.textContent = "✎";
    editBtn.onclick = () => editTodo(span);


    const delBtn = document.createElement("button");
    delBtn.className = "btn btn-danger btn-sm";
    delBtn.textContent = "X";
    delBtn.onclick = () => li.remove();

    btnGroup.append(editBtn, delBtn);

    li.append(checkbox, span, btnGroup);
    list.appendChild(li);

    input.value = "";
}

function pressEnter(event) {
    if (event.key === "Enter") addTodo();
}

function editTodo(span) {
    const oldText = span.textContent;
    const newText = prompt("Yangi matn kiriting:", oldText);

    if (newText !== null && newText.trim() !== "") {
        span.textContent = newText.trim();
    }
}
