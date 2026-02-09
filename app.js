// Get DOM elements from html
const addStudentBtn = document.getElementById('addStudentBtn');
const studentModal = document.getElementById('studentModal');
const closeModal = document.getElementById('closeModal');
const studentForm = document.getElementById('studentForm');
const formTitle = document.getElementById('formTitle');
const tbody = document.getElementById('tbody');

// Form inputs
const studentName = document.getElementById('studentName');
const studentRoll = document.getElementById('studentRoll');
const studentCourse = document.getElementById('studentCourse');
const studentGrade = document.getElementById('studentGrade');

// Track current work mode editing row/add student
let currentEditingRow = null;

// Open Modal for Adding New Student
addStudentBtn.addEventListener('click', function() {
    studentModal.classList.add('show');
    formTitle.textContent = 'Add New Student';
    studentForm.reset();
    currentEditingRow = null;
});

// Close Modal
closeModal.addEventListener('click', function() {
    studentModal.classList.remove('show');
    studentForm.reset();
    currentEditingRow = null;
});

// Close modal when clicking outside the modal content
studentModal.addEventListener('click', function(e) {
    if (e.target === studentModal) {
        studentModal.classList.remove('show');
        studentForm.reset();
        currentEditingRow = null;
    }
});

// Handle Form Submit (Add or Edit Student)
studentForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const name = studentName.value.trim();
    const roll = studentRoll.value.trim();
    const course = studentCourse.value.trim();
    const grade = studentGrade.value;

    if (currentEditingRow) {
        currentEditingRow.cells[0].textContent = name;
        currentEditingRow.cells[1].textContent = roll;
        currentEditingRow.cells[2].textContent = course;
        currentEditingRow.cells[3].textContent = grade;
    } else {
        addNewStudent(name, roll, course, grade);
    }

    // Close modal and reset form
    studentModal.classList.remove('show');
    studentForm.reset();
    currentEditingRow = null;
});

// Function to add new student row
function addNewStudent(name, roll, course, grade) {
    const newRow = document.createElement('tr');

    // Create table cells
    newRow.innerHTML = `
        <td>${name}</td>
        <td>${roll}</td>
        <td>${course}</td>
        <td>${grade}</td>
        <td>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </td>
    `;
    tbody.appendChild(newRow);
    attachRowEvents(newRow);
}

// Function to attach Edit and Delete events to a row
function attachRowEvents(row) {
    const editBtn = row.querySelector('.edit-btn');
    const deleteBtn = row.querySelector('.delete-btn');

    // Edit button event
    editBtn.addEventListener('click', function() {
        currentEditingRow = row;
        
        // Fill form with current data
        studentName.value = row.cells[0].textContent;
        studentRoll.value = row.cells[1].textContent;
        studentCourse.value = row.cells[2].textContent;
        studentGrade.value = row.cells[3].textContent;

        // Change modal title
        formTitle.textContent = 'Edit Student';
        studentModal.classList.add('show');
    });

    // Delete button event
    deleteBtn.addEventListener('click', function() {
        const confirmDelete = confirm('Are you sure you want to delete this student?');
        if (confirmDelete) {
            row.remove(); 
        }
    });
}

// Attach events to existing rows on page load
document.addEventListener('DOMContentLoaded', function() {
    const existingRows = tbody.querySelectorAll('tr');
    existingRows.forEach(row => {
        attachRowEvents(row);
    });
});