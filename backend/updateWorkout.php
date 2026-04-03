<?php
include "db.php";

$id = $_POST['id'];
$exercise = $_POST['exercise'];
$sets = $_POST['sets'];
$reps = $_POST['reps'];

$stmt = $conn->prepare("UPDATE workouts SET exercise_name=?, sets=?, reps=? WHERE id=?");
$stmt->bind_param("siii", $exercise, $sets, $reps, $id);

echo $stmt->execute() ? "success" : "error";
?>