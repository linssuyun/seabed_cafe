<?php
require 'db.php';
$foodsResult = $conn->query("SELECT * FROM foods ORDER BY id ASC");
?>
