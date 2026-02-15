<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "fervel_fest";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$result = $conn->query("SELECT * FROM registrations ORDER BY created_at DESC");

$registrations = [];
while ($row = $result->fetch_assoc()) {
    $registrations[] = $row;
}

echo json_encode($registrations);

$conn->close();
?>
