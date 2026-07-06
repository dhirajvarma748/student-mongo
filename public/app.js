const API_URL = 'http://localhost:5000/students'

// DOM Elements
const studentForm = document.getElementById('studentForm');
const studentsList = document.getElementById('studentsList');

// Fetch and display all students
const fetchStudents = async () => {
  try {
    const res = await fetch(API_URL);
    const students = await res.json();
    
    if (students.length === 0) {
      studentsList.innerHTML = '<p style="color: #7f8c8d;">No students registered yet.</p>';
      return;
    }

    studentsList.innerHTML = students.map(student => `
      <div class="student-item">
        <div class="student-info">
          <h3>${student.name}</h3>
          <p>Age: ${student.age} | Course: ${student.course}</p>
        </div>
        <button class="btn-delete" onclick="deleteStudent('${student._id}')">Delete</button>
      </div>
    `).join('');
  } catch (error) {
    console.error('Error fetching students:', error);
  }
};

// Add a new student
studentForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const age = document.getElementById('age').value;
  const course = document.getElementById('course').value;

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, age, course })
    });

    if (res.ok) {
      studentForm.reset();
      fetchStudents(); // Refresh list
    }
  } catch (error) {
    console.error('Error adding student:', error);
  }
});

// Delete a student
const deleteStudent = async (id) => {
  if (confirm('Are you sure you want to delete this student?')) {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchStudents(); // Refresh list
      }
    } catch (error) {
      console.error('Error deleting student:', error);
    }
  }
};

// Run on page load
fetchStudents();