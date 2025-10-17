function trStudent(content ,row , contents) {      
    let td = document.createElement("td");
    if (content instanceof HTMLElement) {
        td.appendChild(content);
        if(contents) td.appendChild(contents);
    } else {
        td.textContent = content;
    }
    row.appendChild(td);
}

function renderTable(students) {
    let tbody = document.getElementById("body");
    tbody.innerHTML = "";
    students.forEach((student, i) => {
        let tr = document.createElement("tr");
        let iconTrash = document.createElement("i");
        iconTrash.classList.add("fa-solid", "fa-trash");

        let iconPen = document.createElement("i");
        iconPen.classList.add("fa-solid", "fa-pen");
        iconPen.style.marginLeft = "30px";

        trStudent(i + 1, tr);
        trStudent(student.name, tr);
        trStudent(student.lastname, tr);
        trStudent(student.age, tr);
        trStudent(student.faculty, tr);
        trStudent(student.GPA, tr);
        trStudent(iconTrash, tr, iconPen);

        tbody.appendChild(tr);

        student._icons = { trash: iconTrash, edit: iconPen };
    });
}

export { renderTable };

