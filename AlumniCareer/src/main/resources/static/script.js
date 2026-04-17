// 🔐 CHECK LOGIN
window.onload = function () {

    let currentPage = window.location.pathname;

    // ❌ Don't redirect if already on login page
    if (currentPage.includes("login.html")) {
        return;
    }

    let user = localStorage.getItem("user");

    if (!user) {
        window.location.href = "login.html";
    } else {
        let welcomeText = document.getElementById("welcome");
        if (welcomeText) {
            welcomeText.innerHTML = "Welcome " + user + " 👋";
        }
    }
};

// 🔹 Navigation
function goToDashboard() {
    window.location.href = "dashboard.html";
}

function goToAlumni() {
    window.location.href = "alumni.html";
}

// 🔐 LOGIN
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    fetch("/students/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: user,
            password: pass
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === "success") {
            localStorage.setItem("user", user);
            window.location.href = "index.html";
        } else {
            document.getElementById("msg").innerHTML = "Invalid Login";
        }
    })
    .catch(err => console.log(err));
}

// 🔓 LOGOUT
function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}

// 📊 CAREER RECOMMENDATION + CHART
function getRecommendation() {
    let skills = document.getElementById("skills").value;

    fetch("/api/recommend?skills=" + skills)
    .then(res => res.json())
    .then(data => {

        document.getElementById("result").innerHTML =
            "Recommended: " + data.career;

        document.getElementById("path").innerHTML =
            "Student ➝ Intern ➝ " + data.career + " ➝ Senior ➝ Manager";

        // 🔥 Show Chart
        showChart(data.career);
    })
    .catch(err => console.log(err));
}

// 📊 CHART FUNCTION
let chartInstance = null;

function showChart(career) {
    let ctx = document.getElementById("careerChart");

    // Destroy previous chart (important)
    if (chartInstance) {
        chartInstance.destroy();
    }

    chartInstance = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Student", "Intern", career, "Senior", "Manager"],
            datasets: [{
                label: "Career Growth",
                data: [1, 2, 3, 4, 5]
            }]
        }
    });
}

// 🧑‍🎓 LOAD ALUMNI
function loadAlumni() {
    fetch("/students/alumni")   // ✅ correct API
    .then(res => res.json())
    .then(data => {

        let list = document.getElementById("list");
        list.innerHTML = "";

        data.forEach(a => {
            let li = document.createElement("li");
            li.innerHTML = "👤 " + a.name + " | 🏢 " + a.company;
            list.appendChild(li);
        });
    })
    .catch(err => console.log(err));
}

// BOOK SESSION
function bookSession() {
    let name = document.getElementById("name").value;
    let alumni = document.getElementById("alumni").value;
    let date = document.getElementById("date").value;

    fetch("/students/book", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            studentName: name,
            alumniName: alumni,
            date: date
        })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("msg").innerHTML = "✅ Booked!";
    });
}


function goToDashboard() {
    window.location.href = "dashboard.html";
}

function goToAlumni() {
    window.location.href = "alumni.html";
}

function goToBookings() {
    window.location.href = "bookings.html";
}

function goToViewBookings() {
    window.location.href = "view-bookings.html";
}

function logout() {
    alert("Logged out successfully!");
    window.location.href = "login.html";
}

// 🔥 BOOK SESSION API CALL
function bookSession() {
    let name = document.getElementById("name").value;
    let alumni = document.getElementById("alumni").value;
    let date = document.getElementById("date").value;

    fetch("/students/book", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            studentName: name,
            alumniName: alumni,
            date: date
        })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("msg").innerHTML = "✅ Booking Successful!";
    })
    .catch(err => {
        document.getElementById("msg").innerHTML = "❌ Error Booking";
        console.log(err);
    });
}

// 🔥 LOAD BOOKINGS
function loadBookings() {

    fetch("/booking")   // ✔ matches your controller
    .then(res => res.json())
    .then(data => {

        let list = document.getElementById("bookList");
        list.innerHTML = "";

        data.forEach(b => {
            let li = document.createElement("li");

            li.innerHTML =
                "👤 " + (b.studentName || "N/A") +
                " | 🎓 " + (b.alumniName || "N/A") +
                " | 📅 " + (b.date || "N/A") +
                " | 📌 " + (b.status || "Pending");

            list.appendChild(li);
        });
    })
    .catch(err => console.log(err));
}

function loadAlumni() {

    let alumni = [
        "👨‍💻 Arjun Reddy - Software Engineer (Google)",
        "👩‍💻 Priya Sharma - Data Scientist (Microsoft)",
        "👨‍💻 Rahul Verma - Backend Developer (Amazon)",
        "👩‍💻 Sneha Iyer - AI Engineer (Tesla)",
        "👨‍💻 Kiran Kumar - DevOps Engineer (Infosys)",
        "👩‍💻 Anjali Rao - Cybersecurity Analyst (Cisco)",
        "👨‍💻 Vikram Singh - Full Stack Developer (Flipkart)",
        "👩‍💻 Meera Nair - Product Manager (LinkedIn)",
        "👨‍💻 Suresh Babu - Cloud Engineer (IBM)",
        "👩‍💻 Divya Patel - UI/UX Designer (Adobe)"
    ];

    let list = document.getElementById("alumniList");
    list.innerHTML = "";

    alumni.forEach(a => {
        let li = document.createElement("li");
        li.innerHTML = a;
        list.appendChild(li);
    });
}