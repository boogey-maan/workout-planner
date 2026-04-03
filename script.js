// ================= REGISTER =================
document.getElementById("registerForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    fetch("backend/register.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
    })
    .then(res => res.text())
    .then(data => {
        if (data === "success") {
            alert("Registered successfully!");
            window.location.href = "login.html";
        } else {
            alert("Error registering user");
        }
    })
    .catch(err => alert("Error: " + err));
});


// ================= LOGIN =================
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    fetch("backend/login.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
    })
    .then(res => res.text())
    .then(data => {
        try {
            let user = JSON.parse(data);

            if (user && user.id) {
                localStorage.setItem("user_id", user.id);
                localStorage.setItem("user_name", user.name);

                alert("Login successful!");
                window.location.href = "dashboard.html";
            } else {
                alert("Invalid email or password!");
            }
        } catch {
            alert("Invalid email or password!");
        }
    })
    .catch(err => alert("Error: " + err));
});


// ================= DASHBOARD CHECK =================
if (window.location.pathname.includes("dashboard.html")) {

    if (!localStorage.getItem("user_id")) {
        window.location.href = "login.html";
    } else {
        let welcome = document.getElementById("welcome");
        if (welcome) {
            welcome.innerText = "Welcome, " + localStorage.getItem("user_name");
        }

        loadWorkouts();
    }
}


// ================= LOAD WORKOUTS =================
function loadWorkouts() {
    let user_id = localStorage.getItem("user_id");

    fetch(`backend/getWorkouts.php?user_id=${user_id}`)
    .then(res => res.json())
    .then(data => {
        let list = document.getElementById("workoutList");
        list.innerHTML = "";

        data.forEach(workout => {
            list.innerHTML += `
                <tr>
                    <td>${workout.exercise_name}</td>
                    <td>${workout.sets}</td>
                    <td>${workout.reps}</td>
                    <td>
                        <button onclick="editWorkout(${workout.id}, '${workout.exercise_name}', ${workout.sets}, ${workout.reps})">Edit</button>
                        <button onclick="deleteWorkout(${workout.id})">Delete</button>
                    </td>
                </tr>
            `;
        });
    })
    .catch(err => alert("Error loading workouts"));
}


// ================= ADD WORKOUT =================
document.getElementById("workoutForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    let user_id = localStorage.getItem("user_id");
    let exercise = document.getElementById("exercise").value;
    let sets = document.getElementById("sets").value;
    let reps = document.getElementById("reps").value;

    fetch("backend/addWorkout.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `user_id=${user_id}&exercise=${encodeURIComponent(exercise)}&sets=${sets}&reps=${reps}`
    })
    .then(res => res.text())
    .then(() => {
        document.getElementById("workoutForm").reset();
        loadWorkouts();
    })
    .catch(err => alert("Error adding workout"));
});


// ================= EDIT WORKOUT =================
function editWorkout(id, exercise, sets, reps) {

    let newExercise = prompt("Edit Exercise:", exercise);
    let newSets = prompt("Edit Sets:", sets);
    let newReps = prompt("Edit Reps:", reps);

    if (!newExercise || !newSets || !newReps) {
        alert("All fields required!");
        return;
    }

    fetch("backend/updateWorkout.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `id=${id}&exercise=${encodeURIComponent(newExercise)}&sets=${newSets}&reps=${newReps}`
    })
    .then(res => res.text())
    .then(data => {
        if (data === "success") {
            loadWorkouts();
        } else {
            alert("Update failed!");
        }
    })
    .catch(err => alert("Error updating workout"));
}


// ================= DELETE WORKOUT =================
function deleteWorkout(id) {
    fetch("backend/deleteWorkout.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `id=${id}`
    })
    .then(res => res.text())
    .then(() => loadWorkouts())
    .catch(err => alert("Error deleting workout"));
}


// ================= LOGOUT =================
function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}