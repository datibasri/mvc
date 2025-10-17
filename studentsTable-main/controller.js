import { studentArray, createStudent } from "./model.js";
import { renderTable } from "./view.js";

let editIndex = null;

function studentsWarning(input, limit, paragraf){
    if(input.value.length >= limit || input.value.length === 0){
        input.style.border = "2px solid red";
        paragraf.className = 'pClass';
        return false;
    } else {
        input.style.border = "2px solid green";
        paragraf.className = 'pNone';
        return true;
    }
}

function getInputs() {
    return {
        name: document.getElementById('studentName'),
        lastname: document.getElementById('studentLastName'),
        age: document.getElementById('studentAge'),
        faculty: document.getElementById('studentFaculty'),
        GPA: document.getElementById('studentGPA'),
        pName: document.getElementById('pName'),
        pLastName: document.getElementById('pLastName'),
        pAge: document.getElementById('pAge'),
        pFacult: document.getElementById('pFacult'),
        pGpa: document.getElementById('pGpa')
    };
}

function getEditInputs() {
    return {
        name: document.getElementById('studentNameEdit'),
        lastname: document.getElementById('studentLastNameEdit'),
        age: document.getElementById('studentAgeEdit'),
        faculty: document.getElementById('studentFacultyEdit'),
        GPA: document.getElementById('studentGPAEdit'),
        pName: document.getElementById('pNameEdit'),
        pLastName: document.getElementById('pLastNameEdit'),
        pAge: document.getElementById('pAgeEdit'),
        pFacult: document.getElementById('pFacultEdit'),
        pGpa: document.getElementById('pGpaEdit')
    };
}


document.getElementById('button').onclick = () => document.getElementById('div3').className='class';
document.getElementById('h1X').onclick = () => document.getElementById('div3').className='divNone';
document.getElementById('divStudentsH1X').onclick = () => document.getElementById('divStudents').className='divNone';


document.getElementById('buttonAdd').onclick = () => {
    const inputs = getInputs();
    let valid = [
        studentsWarning(inputs.name, 7, inputs.pName),
        studentsWarning(inputs.lastname, 11, inputs.pLastName),
        studentsWarning(inputs.age, 3, inputs.pAge),
        studentsWarning(inputs.faculty, 7, inputs.pFacult),
        studentsWarning(inputs.GPA, 3, inputs.pGpa)
    ];
    if(valid.every(v => v)) {
        studentArray.push(createStudent(
            inputs.name.value,
            inputs.lastname.value,
            inputs.age.value,
            inputs.faculty.value,
            inputs.GPA.value
        ));
        renderTable(studentArray);
        document.getElementById('div3').className='divNone';
        inputs.name.value = inputs.lastname.value = inputs.age.value = inputs.faculty.value = inputs.GPA.value = '';
        attachRowListeners();
    }
};

function attachRowListeners() {
    studentArray.forEach((student, index) => {
        student._icons.trash.onclick = () => {
            studentArray.splice(index,1);
            renderTable(studentArray);
            attachRowListeners();
        };
        student._icons.edit.onclick = () => {
            editIndex = index;
            const inputs = getEditInputs();
            inputs.name.value = student.name;
            inputs.lastname.value = student.lastname;
            inputs.age.value = student.age;
            inputs.faculty.value = student.faculty;
            inputs.GPA.value = student.GPA;
            document.getElementById('divStudents').className='class';
        };
    });
}


document.getElementById('buttonAddEdit').onclick = () => {
    if(editIndex === null) return;
    const inputs = getEditInputs();
    let valid = [
        studentsWarning(inputs.name, 7, inputs.pName),
        studentsWarning(inputs.lastname, 11, inputs.pLastName),
        studentsWarning(inputs.age, 3, inputs.pAge),
        studentsWarning(inputs.faculty, 7, inputs.pFacult),
        studentsWarning(inputs.GPA, 3, inputs.pGpa)
    ];
    if(valid.every(v => v)) {
        studentArray[editIndex] = createStudent(
            inputs.name.value,
            inputs.lastname.value,
            inputs.age.value,
            inputs.faculty.value,
            inputs.GPA.value
        );
        renderTable(studentArray);
        attachRowListeners();
        document.getElementById('divStudents').className='divNone';
        editIndex = null;
    }
};


