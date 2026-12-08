<?php
session_start();
require 'db.php';

// 如果已經登入，直接進後台
if (isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true) {
    header("Location: admin.php");
    exit;
}

// 若 admins 資料表是空的，自動建立預設管理員 (帳號: admin / 密碼: seabed2026)
$checkEmpty = $conn->query("SELECT COUNT(*) AS total FROM admins");
if ($checkEmpty && $checkEmpty->fetch_assoc()['total'] == 0) {
    $defaultUser = 'admin';
    $defaultHash = password_hash('seabed2026', PASSWORD_DEFAULT);
    $stmtInit = $conn->prepare("INSERT INTO admins (username, password) VALUES (?, ?)");
    $stmtInit->bind_param("ss", $defaultUser, $defaultHash);
    $stmtInit->execute();
}

$error = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $username = trim($_POST["username"] ?? "");
    $password = $_POST["password"] ?? "";

    if ($username !== "" && $password !== "") {
        $stmt = $conn->prepare("SELECT id, username, password FROM admins WHERE username = ?");
        $stmt->bind_param("s", $username);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($row = $result->fetch_assoc()) {
            // 支援 password_hash 加密驗證，也相容手動輸入的明文密碼
            if (password_verify($password, $row["password"]) || $password === $row["password"]) {
                $_SESSION["admin_logged_in"] = true;
                $_SESSION["admin_username"] = $row["username"];
                header("Location: admin.php");
                exit;
            }
        }
        $error = "Invalid username or password.";
    } else {
        $error = "Please enter both username and password.";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Admin Login | Seabed cafe</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="https://www.w3schools.com/w3css/4/w3.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
  <style>
    body {
      background: linear-gradient(135deg, #03045e 0%, #0077b6 65%, #0096c7 100%);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Segoe UI', sans-serif;
      margin: 0;
      padding: 16px;
    }
    .login-card {
      background: #ffffff;
      border-radius: 18px;
      padding: 36px 28px;
      width: 100%;
      max-width: 400px;
      box-shadow: 0 16px 40px rgba(3, 4, 94, 0.35);
    }
    .login-title {
      color: #03045e;
      font-weight: 800;
      margin: 0 0 6px 0;
      text-align: center;
    }
    .login-sub {
      color: #64748b;
      font-size: 13px;
      text-align: center;
      margin-bottom: 24px;
    }
    .btn-ocean {
      background: linear-gradient(135deg, #0077b6, #0096c7);
      color: #fff;
      font-weight: 700;
      border-radius: 30px;
      padding: 12px;
      width: 100%;
      border: none;
      cursor: pointer;
      margin-top: 10px;
    }
    .btn-ocean:hover {
      background: linear-gradient(135deg, #023e8a, #0077b6);
    }
  </style>
</head>
<body>
  <div class="login-card">
    <h2 class="login-title"><i class="fa fa-lock"></i> Seabed cafe Admin</h2>
    <p class="login-sub">Sign in to manage menu items</p>

    <?php if ($error !== ""): ?>
      <div class="w3-panel w3-pale-red w3-border w3-round-large w3-padding-small" style="font-size:13px;color:#b91c1c;">
        <i class="fa fa-exclamation-circle"></i> <?= htmlspecialchars($error) ?>
      </div>
    <?php endif; ?>

    <form method="POST" action="login.php">
      <div class="w3-section">
        <label style="font-size:13px;font-weight:600;color:#03045e;">Username</label>
        <input class="w3-input w3-border w3-round-large" type="text" name="username" required placeholder="Enter Username">
      </div>
      <div class="w3-section">
        <label style="font-size:13px;font-weight:600;color:#03045e;">Password</label>
        <input class="w3-input w3-border w3-round-large" type="password" name="password" required placeholder="Enter password">
      </div>
      <button type="submit" class="btn-ocean">Sign In</button>
    </form>

    <div class="w3-center" style="margin-top:18px;font-size:13px;">
      <a href="index.html" style="color:#0077b6;text-decoration:none;"><i class="fa fa-arrow-left"></i> Back to Storefront</a>
    </div>
  </div>
</body>
</html>
