<?php
include "db.php";

$user_id = $_GET['user_id'];

$stmt = $conn->prepare("SELECT * FROM workouts WHERE user_id = ?");
$stmt->bind_param("i", $user_id);
$stmt->execute();

$result = $stmt->get_result();

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
?>