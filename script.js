// Data Storage using localStorage
class SchoolData {
  constructor() {
    this.students = JSON.parse(localStorage.getItem("students")) || [];
    this.teachers = JSON.parse(localStorage.getItem("teachers")) || [];
    this.classes = JSON.parse(localStorage.getItem("classes")) || [];
    this.attendance = JSON.parse(localStorage.getItem("attendance")) || [];
    this.grades = JSON.parse(localStorage.getItem("grades")) || [];
    this.schedules = JSON.parse(localStorage.getItem("schedule")) || [];
    this.announcements =
      JSON.parse(localStorage.getItem("announcements")) || [];
  }

  save() {
    localStorage.setItem("students", JSON.stringify(this.students));
    localStorage.setItem("teachers", JSON.stringify(this.teachers));
    localStorage.setItem("classes", JSON.stringify(this.classes));
    localStorage.setItem("attendance", JSON.stringify(this.attendance));
    localStorage.setItem("grades", JSON.stringify(this.grades));
    localStorage.setItem("schedule", JSON.stringify(this.schedules));
    localStorage.setItem("announcements", JSON.stringify(this.announcements));
  }
}

let schoolData = new SchoolData();

// Initialize the app
document.addEventListener("DOMContentLoaded", () => {
  initializeApp();
});

function initializeApp() {
  // Set current date
  const today = new Date();
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  document.getElementById("currentDate").textContent = today.toLocaleDateString(
    "en-US",
    options,
  );

  // Setup event listeners
  setupNavigation();
  setupForms();
  updateDashboard();
}

// Navigation Setup
function setupNavigation() {
  const navButtons = document.querySelectorAll(".nav-btn");
  navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const section = button.getAttribute("data-section");
      switchSection(section);
    });
  });
}

function switchSection(sectionName) {
  // Hide all sections
  const sections = document.querySelectorAll(".section");
  sections.forEach((section) => section.classList.remove("active"));

  // Remove active class from nav buttons
  document
    .querySelectorAll(".nav-btn")
    .forEach((btn) => btn.classList.remove("active"));

  // Show selected section
  document.getElementById(sectionName).classList.add("active");

  // Add active class to corresponding nav button
  document
    .querySelector(`[data-section="${sectionName}"]`)
    .classList.add("active");

  // Load data for the section
  if (sectionName === "students") loadStudentsList();
  else if (sectionName === "teachers") loadTeachersList();
  else if (sectionName === "classes") loadClassesList();
  else if (sectionName === "grades") {
    loadGradesList();
    populateStudentSelect();
  } else if (sectionName === "schedule") loadScheduleList();
  else if (sectionName === "announcements") loadAnnouncementsList();
}

// Form Setup
function setupForms() {
  document.getElementById("studentForm").addEventListener("submit", addStudent);
  document.getElementById("teacherForm").addEventListener("submit", addTeacher);
  document.getElementById("classForm").addEventListener("submit", addClass);
  document.getElementById("gradesForm").addEventListener("submit", addGrade);
  document
    .getElementById("scheduleForm")
    .addEventListener("submit", addSchedule);
  document
    .getElementById("announcementForm")
    .addEventListener("submit", addAnnouncement);
}

// Student Management
function addStudent(e) {
  e.preventDefault();

  const student = {
    id: Date.now(),
    name: document.getElementById("studentName").value,
    email: document.getElementById("studentEmail").value,
    roll: document.getElementById("studentRoll").value,
    class: document.getElementById("studentClass").value,
    parent: document.getElementById("studentParent").value,
    phone: document.getElementById("studentPhone").value,
    date: new Date().toLocaleDateString(),
  };

  schoolData.students.push(student);
  schoolData.save();

  document.getElementById("studentForm").reset();
  loadStudentsList();
  updateDashboard();

  showNotification("Student added successfully!");
}

function loadStudentsList() {
  const list = document.getElementById("studentsList");

  if (schoolData.students.length === 0) {
    list.innerHTML =
      '<div class="empty-state"><p>No students added yet.</p></div>';
    return;
  }

  list.innerHTML = schoolData.students
    .map(
      (student) => `
        <div class="data-item">
            <div class="item-info">
                <h4>${student.name}</h4>
                <p>Roll: ${student.roll} | Class: ${student.class} | Email: ${student.email}</p>
                <p>Parent: ${student.parent} | Phone: ${student.phone}</p>
            </div>
            <div class="item-actions">
                <button class="btn-small" onclick="editStudent(${student.id})">Edit</button>
                <button class="btn-small btn-delete" onclick="deleteStudent(${student.id})">Delete</button>
            </div>
        </div>
    `,
    )
    .join("");
}

function deleteStudent(id) {
  if (confirm("Are you sure you want to delete this student?")) {
    schoolData.students = schoolData.students.filter((s) => s.id !== id);
    schoolData.save();
    loadStudentsList();
    updateDashboard();
  }
}

// Teacher Management
function addTeacher(e) {
  e.preventDefault();

  const teacher = {
    id: Date.now(),
    name: document.getElementById("teacherName").value,
    email: document.getElementById("teacherEmail").value,
    dept: document.getElementById("teacherDept").value,
    qual: document.getElementById("teacherQual").value,
    phone: document.getElementById("teacherPhone").value,
    date: new Date().toLocaleDateString(),
  };

  schoolData.teachers.push(teacher);
  schoolData.save();

  document.getElementById("teacherForm").reset();
  loadTeachersList();
  updateDashboard();

  showNotification("Teacher added successfully!");
}

function loadTeachersList() {
  const list = document.getElementById("teachersList");

  if (schoolData.teachers.length === 0) {
    list.innerHTML =
      '<div class="empty-state"><p>No teachers added yet.</p></div>';
    return;
  }

  list.innerHTML = schoolData.teachers
    .map(
      (teacher) => `
        <div class="data-item">
            <div class="item-info">
                <h4>${teacher.name}</h4>
                <p>Subject/Dept: ${teacher.dept} | Email: ${teacher.email}</p>
                <p>Qualification: ${teacher.qual} | Phone: ${teacher.phone}</p>
            </div>
            <div class="item-actions">
                <button class="btn-small" onclick="editTeacher(${teacher.id})">Edit</button>
                <button class="btn-small btn-delete" onclick="deleteTeacher(${teacher.id})">Delete</button>
            </div>
        </div>
    `,
    )
    .join("");
}

function deleteTeacher(id) {
  if (confirm("Are you sure you want to delete this teacher?")) {
    schoolData.teachers = schoolData.teachers.filter((t) => t.id !== id);
    schoolData.save();
    loadTeachersList();
    updateDashboard();
  }
}

// Class Management
function addClass(e) {
  e.preventDefault();

  const classData = {
    id: Date.now(),
    name: document.getElementById("className").value,
    teacher: document.getElementById("classTeacher").value,
    strength: document.getElementById("classStrength").value,
    room: document.getElementById("classRoom").value,
    date: new Date().toLocaleDateString(),
  };

  schoolData.classes.push(classData);
  schoolData.save();

  document.getElementById("classForm").reset();
  loadClassesList();
  updateDashboard();

  showNotification("Class added successfully!");
}

function loadClassesList() {
  const list = document.getElementById("classesList");

  if (schoolData.classes.length === 0) {
    list.innerHTML =
      '<div class="empty-state"><p>No classes added yet.</p></div>';
    return;
  }

  list.innerHTML = schoolData.classes
    .map(
      (classItem) => `
        <div class="data-item">
            <div class="item-info">
                <h4>${classItem.name}</h4>
                <p>Class Teacher: ${classItem.teacher} | Room: ${classItem.room}</p>
                <p>Total Students: ${classItem.strength}</p>
            </div>
            <div class="item-actions">
                <button class="btn-small" onclick="editClass(${classItem.id})">Edit</button>
                <button class="btn-small btn-delete" onclick="deleteClass(${classItem.id})">Delete</button>
            </div>
        </div>
    `,
    )
    .join("");
}

function deleteClass(id) {
  if (confirm("Are you sure you want to delete this class?")) {
    schoolData.classes = schoolData.classes.filter((c) => c.id !== id);
    schoolData.save();
    loadClassesList();
    updateDashboard();
  }
}

// Attendance Management
function loadStudentsForAttendance() {
  const selectedClass = document.getElementById("attClass").value;
  const selectedDate = document.getElementById("attDate").value;

  if (!selectedClass || !selectedDate) {
    showNotification("Please select both class and date!");
    return;
  }

  const classStudents = schoolData.students.filter(
    (s) => s.class === selectedClass,
  );
  const list = document.getElementById("attendanceList");

  if (classStudents.length === 0) {
    list.innerHTML =
      '<div class="empty-state"><p>No students found for this class.</p></div>';
    return;
  }

  list.innerHTML = classStudents
    .map(
      (student) => `
        <div class="attendance-item">
            <label>
                <input type="checkbox" data-student-id="${student.id}" class="att-checkbox">
                ${student.name} (${student.roll})
            </label>
        </div>
    `,
    )
    .join("");
}

function saveAttendance() {
  const selectedClass = document.getElementById("attClass").value;
  const selectedDate = document.getElementById("attDate").value;

  if (!selectedClass || !selectedDate) {
    showNotification("Please select both class and date!");
    return;
  }

  const checkboxes = document.querySelectorAll(".att-checkbox");
  const presentStudents = [];

  checkboxes.forEach((checkbox) => {
    if (checkbox.checked) {
      presentStudents.push(parseInt(checkbox.getAttribute("data-student-id")));
    }
  });

  const attendanceRecord = {
    id: Date.now(),
    class: selectedClass,
    date: selectedDate,
    presentStudents: presentStudents,
    totalStudents: checkboxes.length,
    percentage: Math.round((presentStudents.length / checkboxes.length) * 100),
  };

  schoolData.attendance.push(attendanceRecord);
  schoolData.save();

  showNotification(
    `Attendance saved! ${presentStudents.length}/${checkboxes.length} students present.`,
  );
  document.getElementById("attendanceForm").reset();
  document.getElementById("attendanceList").innerHTML = "";
  updateDashboard();
}

// Grades Management
function addGrade(e) {
  e.preventDefault();

  const grade = {
    id: Date.now(),
    studentId: document.getElementById("gradeStudent").value,
    subject: document.getElementById("gradeSubject").value,
    marks: document.getElementById("gradeMarks").value,
    percentage: Math.round(
      (document.getElementById("gradeMarks").value / 100) * 100,
    ),
    date: new Date().toLocaleDateString(),
  };

  schoolData.grades.push(grade);
  schoolData.save();

  document.getElementById("gradesForm").reset();
  loadGradesList();

  showNotification("Grade added successfully!");
}

function populateStudentSelect() {
  const select = document.getElementById("gradeStudent");
  select.innerHTML = '<option value="">Select Student</option>';

  schoolData.students.forEach((student) => {
    const option = document.createElement("option");
    option.value = student.id;
    option.textContent = student.name;
    select.appendChild(option);
  });
}

function loadGradesList() {
  const list = document.getElementById("gradesList");

  if (schoolData.grades.length === 0) {
    list.innerHTML =
      '<div class="empty-state"><p>No grades added yet.</p></div>';
    return;
  }

  list.innerHTML = schoolData.grades
    .map((grade) => {
      const student = schoolData.students.find((s) => s.id == grade.studentId);
      return `
            <div class="data-item">
                <div class="item-info">
                    <h4>${student ? student.name : "Unknown Student"}</h4>
                    <p>Subject: ${grade.subject} | Marks: ${grade.marks}/100 | ${grade.percentage}%</p>
                    <p>Date: ${grade.date}</p>
                </div>
                <div class="item-actions">
                    <button class="btn-small btn-delete" onclick="deleteGrade(${grade.id})">Delete</button>
                </div>
            </div>
        `;
    })
    .join("");
}

function deleteGrade(id) {
  if (confirm("Delete this grade record?")) {
    schoolData.grades = schoolData.grades.filter((g) => g.id !== id);
    schoolData.save();
    loadGradesList();
  }
}

// Schedule Management
function addSchedule(e) {
  e.preventDefault();

  const schedule = {
    id: Date.now(),
    class: document.getElementById("scheduleClass").value,
    day: document.getElementById("scheduleDay").value,
    subject: document.getElementById("scheduleSubject").value,
    time: document.getElementById("scheduleTime").value,
  };

  schoolData.schedules.push(schedule);
  schoolData.save();

  document.getElementById("scheduleForm").reset();
  loadScheduleList();

  showNotification("Schedule added successfully!");
}

function loadScheduleList() {
  const list = document.getElementById("scheduleList");

  if (schoolData.schedules.length === 0) {
    list.innerHTML =
      '<div class="empty-state"><p>No schedules added yet.</p></div>';
    return;
  }

  // Sort by day
  const dayOrder = {
    Monday: 1,
    Tuesday: 2,
    Wednesday: 3,
    Thursday: 4,
    Friday: 5,
  };
  const sorted = [...schoolData.schedules].sort(
    (a, b) => dayOrder[a.day] - dayOrder[b.day],
  );

  list.innerHTML = sorted
    .map(
      (schedule) => `
        <div class="data-item">
            <div class="item-info">
                <h4>${schedule.day} - ${schedule.time}</h4>
                <p>Class: ${schedule.class} | Subject: ${schedule.subject}</p>
            </div>
            <div class="item-actions">
                <button class="btn-small btn-delete" onclick="deleteSchedule(${schedule.id})">Delete</button>
            </div>
        </div>
    `,
    )
    .join("");
}

function deleteSchedule(id) {
  if (confirm("Delete this schedule?")) {
    schoolData.schedules = schoolData.schedules.filter((s) => s.id !== id);
    schoolData.save();
    loadScheduleList();
  }
}

// Announcements Management
function addAnnouncement(e) {
  e.preventDefault();

  const announcement = {
    id: Date.now(),
    title: document.getElementById("announcementTitle").value,
    content: document.getElementById("announcementContent").value,
    date: document.getElementById("announcementDate").value,
  };

  schoolData.announcements.push(announcement);
  schoolData.save();

  document.getElementById("announcementForm").reset();
  loadAnnouncementsList();

  showNotification("Announcement posted successfully!");
}

function loadAnnouncementsList() {
  const list = document.getElementById("announcementsList");

  if (schoolData.announcements.length === 0) {
    list.innerHTML =
      '<div class="empty-state"><p>No announcements yet.</p></div>';
    return;
  }

  // Sort by date (newest first)
  const sorted = [...schoolData.announcements].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );

  list.innerHTML = sorted
    .map(
      (announcement) => `
        <div class="data-item">
            <div class="item-info">
                <h4>${announcement.title}</h4>
                <p>${announcement.content}</p>
                <p style="font-size: 12px; color: #999; margin-top: 10px;">📅 ${announcement.date}</p>
            </div>
            <div class="item-actions">
                <button class="btn-small btn-delete" onclick="deleteAnnouncement(${announcement.id})">Delete</button>
            </div>
        </div>
    `,
    )
    .join("");
}

function deleteAnnouncement(id) {
  if (confirm("Delete this announcement?")) {
    schoolData.announcements = schoolData.announcements.filter(
      (a) => a.id !== id,
    );
    schoolData.save();
    loadAnnouncementsList();
  }
}

// Dashboard Update
function updateDashboard() {
  // Update stats
  document.getElementById("totalStudents").textContent =
    schoolData.students.length;
  document.getElementById("totalTeachers").textContent =
    schoolData.teachers.length;
  document.getElementById("totalClasses").textContent =
    schoolData.classes.length;

  // Calculate attendance percentage
  const today = new Date().toISOString().split("T")[0];
  const todayAttendance = schoolData.attendance.find((a) => a.date === today);
  const attendancePercent = todayAttendance ? todayAttendance.percentage : 0;
  document.getElementById("todayAttendance").textContent =
    attendancePercent + "%";

  // Show recent students
  const recentList = document.getElementById("recentStudentsList");
  if (schoolData.students.length === 0) {
    recentList.innerHTML = '<p style="color: #999;">No students added yet</p>';
  } else {
    const recent = schoolData.students.slice(-5).reverse();
    recentList.innerHTML = recent
      .map(
        (student) => `
            <div style="padding: 10px; background: #f8f9fa; margin-bottom: 10px; border-radius: 5px; border-left: 3px solid #667eea;">
                <p style="margin: 0; font-weight: bold;">${student.name}</p>
                <p style="margin: 5px 0 0 0; font-size: 13px; color: #666;">Roll: ${student.roll} | Class: ${student.class}</p>
            </div>
        `,
      )
      .join("");
  }
}

// Notification function
function showNotification(message) {
  const notification = document.createElement("div");
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        font-weight: bold;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
  notification.textContent = message;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Animation keyframes
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
