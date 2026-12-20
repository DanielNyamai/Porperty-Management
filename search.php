<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

include 'db.php';

// Get search inputs
$city = $_GET['city'] ?? '';
$area = $_GET['area'] ?? '';
$size = $_GET['size'] ?? '';
$purpose = $_GET['type'] ?? '';

// Prepare SQL
$sql = "SELECT * FROM houses WHERE city=? AND area=? AND size=? AND purpose=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ssss", $city, $area, $size, $purpose);
$stmt->execute();
$result = $stmt->get_result();

$houses = [];
while ($row = $result->fetch_assoc()) {
    $houses[] = $row;
}

header('Content-Type: application/json');
echo json_encode($houses);
?>
