// Smooth scroll for navbar links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Enrollment form submission
const enrollForm = document.getElementById('enrollForm');
if (enrollForm) {
    enrollForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert("Successfully Enrolled!");
        window.location.href = 'payment.html';
    });
}

// Payment form submission
const paymentForm = document.getElementById('paymentForm');
if(paymentForm){
    paymentForm.addEventListener('submit', function(e){
        e.preventDefault();
        alert("Payment Successful!");
        window.location.href = 'index.html';
    });
}

// Load course info dynamically on course.html
if (window.location.pathname.endsWith('course.html')) {
    const params = new URLSearchParams(window.location.search);
    const course = params.get('course');

    const courseData = {
        sainik: {
            title: "Sainik School Exam",
            purpose: "Prepare students for defense services.",
            eligibility: "Boys & girls aged 10-12 for class 6 / 13-15 for class 9.",
            components: "Written test, Medical, Interview.",
            frequency: "Once a year",
            how: "We provide structured classes, mock tests, and personal mentorship to prepare students for every stage.",
            fee: "Course Fee: ₹50,000 per year"
        },
        navodaya: {
            title: "Navodaya Vidyalaya Exam",
            purpose: "Admission to Jawahar Navodaya Schools.",
            eligibility: "Class 6 / Class 9 students (age criteria applies).",
            components: "Mental ability, Arithmetic, Language test.",
            frequency: "Once a year",
            how: "We focus on conceptual clarity, timed practice, and previous year question discussions.",
            fee: "Course Fee: ₹40,000 per year"
        },
        rimc: {
            title: "RIMC Class 8 Exam",
            purpose: "Admission to Rashtriya Indian Military College for class 8.",
            eligibility: "Boys aged 11-13.",
            components: "Written test (English, Maths, GK), Interview, Medical.",
            frequency: "Once a year",
            how: "Specialized coaching, regular assessments, and interview training to ensure readiness.",
            fee: "Course Fee: ₹60,000 per year"
        }
    };

    if(courseData[course]){
        document.getElementById('course-title').innerText = courseData[course].title;
        document.getElementById('purpose').innerText = courseData[course].purpose;
        document.getElementById('eligibility').innerText = courseData[course].eligibility;
        document.getElementById('components').innerText = courseData[course].components;
        document.getElementById('frequency').innerText = courseData[course].frequency;
        document.getElementById('how-we-work-text').innerText = courseData[course].how;
        document.getElementById('fee-text').innerText = courseData[course].fee;

        // Pass course name to enrollment page
        document.getElementById('enroll-btn').href = `enrollment.html?course=${course}`;
    } else {
        document.getElementById('course-title').innerText = "Course not found";
        document.getElementById('enroll-btn').style.display = "none";
    }
}

// Pre-fill course in enrollment form
if (window.location.pathname.endsWith('enrollment.html')) {
    const params = new URLSearchParams(window.location.search);
    const course = params.get('course');
    if(course && document.getElementById('course')){
        const select = document.getElementById('course');
        select.value = course;
    }
}
