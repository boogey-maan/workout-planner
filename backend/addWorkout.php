<?php
include "db.php";

$user_id = $_POST['user_id'];
$exercise = $_POST['exercise'];
$sets = $_POST['sets'];
$reps = $_POST['reps'];

$stmt = $conn->prepare("INSERT INTO workouts (user_id, exercise_name, sets, reps) VALUES (?, ?, ?, ?)");
$stmt->bind_param("isii", $user_id, $exercise, $sets, $reps);

if ($stmt->execute()) {
    echo "success";
} else {
    echo "error";
}
?>
