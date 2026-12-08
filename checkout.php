<?php
header('Content-Type: application/json');
require 'db.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!$data) {
    echo json_encode(['status' => 'error', 'message' => 'No order data received']);
    exit;
}

$customerName = trim($data['customer_name'] ?? 'Guest');
$studentId    = trim($data['student_id'] ?? ''); // 存訪客電話或會員聯絡資訊
$dormRoom     = trim($data['dorm_room'] ?? '');
$itemsSummary = trim($data['items_summary'] ?? '');
$totalPrice   = (float)($data['total_price'] ?? 0);

$stmt = $conn->prepare("INSERT INTO orders (customer_name, student_id, dorm_room, items_summary, total_price) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("ssssd", $customerName, $studentId, $dormRoom, $itemsSummary, $totalPrice);

if ($stmt->execute()) {
    echo json_encode(['status' => 'success', 'order_id' => $stmt->insert_id]);
} else {
    echo json_encode(['status' => 'error', 'message' => $stmt->error]);
}
?>
