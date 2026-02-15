<?php
include 'db.php';

$data = json_decode(file_get_contents("php://input"), true);

$name = $data['name'];
$email = $data['email'];
$phone = $data['phone'];
$interest = $data['interest'];

$sql = "INSERT INTO registrations (name, email, phone, interest) 
        VALUES ('$name', '$email', '$phone', '$interest')";

if ($conn->query($sql) === TRUE) {
    echo json_encode(["status" => "success", "message" => "Registration saved!"]);
} else {
    echo json_encode(["status" => "error", "message" => $conn->error]);
}
?>
