<?php
require 'auth_check.php'; // 權限守門員：沒登入會自動踢回 login.php
require 'db.php';         // 資料庫連線

$message = "";
$editItem = null;

// 1. 處理刪除 (Delete)
if (isset($_GET['delete'])) {
    $delId = (int)$_GET['delete'];
    $stmt = $conn->prepare("DELETE FROM foods WHERE id = ?");
    $stmt->bind_param("i", $delId);
    if ($stmt->execute()) {
        $message = "Food item deleted successfully.";
    }
}

// 2. 處理進入編輯模式 (讀取該筆資料填入表單)
if (isset($_GET['edit'])) {
    $editId = (int)$_GET['edit'];
    $stmt = $conn->prepare("SELECT * FROM foods WHERE id = ?");
    $stmt->bind_param("i", $editId);
    $stmt->execute();
    $res = $stmt->get_result();
    $editItem = $res->fetch_assoc();
}

// 3. 處理新增與修改表單送出 (Create & Update)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $category = trim($_POST['category'] ?? 'cake');
    $price = (float)($_POST['price'] ?? 0);
    $description = trim($_POST['description'] ?? '');
    $existingImage = trim($_POST['existing_image'] ?? 'images/cake1.jpg');
    $imagePath = $existingImage;

    // 處理圖片上傳
    if (isset($_FILES['image_file']) && $_FILES['image_file']['error'] === UPLOAD_ERR_OK) {
        $ext = strtolower(pathinfo($_FILES['image_file']['name'], PATHINFO_EXTENSION));
        $allowed = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
        if (in_array($ext, $allowed)) {
            $newFileName = 'food_' . time() . '_' . rand(100, 999) . '.' . $ext;
            $targetPath = 'images/' . $newFileName;
            if (move_uploaded_file($_FILES['image_file']['tmp_name'], $targetPath)) {
                $imagePath = $targetPath;
            }
        }
    }

    if (isset($_POST['food_id']) && $_POST['food_id'] !== '') {
        // 修改現有餐點 (Update)
        $foodId = (int)$_POST['food_id'];
        $stmt = $conn->prepare("UPDATE foods SET name=?, category=?, price=?, description=?, image=? WHERE id=?");
        $stmt->bind_param("ssdssi", $name, $category, $price, $description, $imagePath, $foodId);
        if ($stmt->execute()) {
            $message = "Food item updated successfully!";
            $editItem = null; // 清除編輯狀態
        }
    } else {
        // 新增餐點 (Create)
        $stmt = $conn->prepare("INSERT INTO foods (name, category, price, description, image) VALUES (?, ?, ?, ?, ?)");
        $stmt->bind_param("ssdss", $name, $category, $price, $description, $imagePath);
        if ($stmt->execute()) {
            $message = "New food item added successfully!";
        }
    }
}

// 4. 撈出所有餐點顯示在列表 (Read)
$foods = $conn->query("SELECT * FROM foods ORDER BY id DESC");
$orders = $conn->query("SELECT * FROM orders ORDER BY id DESC");
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Admin Dashboard | Seabed cafe</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="https://www.w3schools.com/w3css/4/w3.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
  <style>
    body { background: #f1f5f9; font-family: 'Segoe UI', sans-serif; }
    .admin-header { background: linear-gradient(135deg, #03045e, #0077b6); color: #fff; padding: 16px 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
    .admin-card { background: #fff; border-radius: 14px; padding: 24px; box-shadow: 0 4px 16px rgba(3,4,94,0.08); margin-bottom: 24px; }
    .btn-ocean { background: #0077b6; color: #fff; border: none; border-radius: 8px; padding: 10px 20px; font-weight: 600; cursor: pointer; text-decoration: none; display: inline-block; }
    .btn-ocean:hover { background: #023e8a; }
    .thumb-img { width: 64px; height: 48px; object-fit: cover; border-radius: 6px; }
  </style>
</head>
<body>

  <header class="admin-header">
    <div>
      <h2 style="margin:0;font-weight:800;"><i class="fa fa-cogs"></i> Seabed cafe Admin</h2>
      <small>Logged in as: <strong><?= htmlspecialchars($_SESSION['admin_username'] ?? 'admin') ?></strong></small>
    </div>
    <div style="display:flex;gap:10px;">
      <a href="index.php" class="w3-button w3-white w3-round-large"><i class="fa fa-home"></i> Storefront</a>
      <a href="logout.php" class="w3-button w3-red w3-round-large"><i class="fa fa-sign-out"></i> Logout</a>
    </div>
  </header>

  <div class="w3-content" style="max-width:1100px;padding:24px 16px;">

    <?php if ($message !== ""): ?>
      <div class="w3-panel w3-pale-green w3-border w3-round-large w3-padding">
        <i class="fa fa-check-circle"></i> <?= htmlspecialchars($message) ?>
      </div>
    <?php endif; ?>

    <!-- 新增 / 修改餐點表單 -->
    <div class="admin-card">
      <h3 style="margin-top:0;color:#03045e;font-weight:700;">
        <?= $editItem ? '<i class="fa fa-pencil"></i> Edit Food Item' : '<i class="fa fa-plus-circle"></i> Add New Food Item' ?>
      </h3>
      <form method="POST" action="admin.php" enctype="multipart/form-data">
        <?php if ($editItem): ?>
          <input type="hidden" name="food_id" value="<?= $editItem['id'] ?>">
          <input type="hidden" name="existing_image" value="<?= htmlspecialchars($editItem['image']) ?>">
        <?php endif; ?>

        <div class="w3-row-padding" style="margin:0 -8px;">
          <div class="w3-half w3-margin-bottom">
            <label><strong>Food Name</strong></label>
            <input class="w3-input w3-border w3-round" type="text" name="name" required value="<?= htmlspecialchars($editItem['name'] ?? '') ?>">
          </div>
          <div class="w3-quarter w3-margin-bottom">
            <label><strong>Category</strong></label>
            <select class="w3-select w3-border w3-round" name="category">
              <?php
              $cats = ['cake' => 'Cake', 'drink' => 'Drink', 'ice' => 'Shaved Ice', 'pasta' => 'Pasta', 'ramen' => 'Ramen'];
              $curCat = $editItem['category'] ?? 'cake';
              foreach ($cats as $val => $label) {
                  $sel = ($curCat === $val) ? 'selected' : '';
                  echo "<option value=\"$val\" $sel>$label</option>";
              }
              ?>
            </select>
          </div>
          <div class="w3-quarter w3-margin-bottom">
            <label><strong>Price (NT$)</strong></label>
            <input class="w3-input w3-border w3-round" type="number" step="1" name="price" required value="<?= htmlspecialchars($editItem['price'] ?? '150') ?>">
          </div>
        </div>

        <div class="w3-margin-bottom">
          <label><strong>Description</strong></label>
          <textarea class="w3-input w3-border w3-round" name="description" rows="2" required><?= htmlspecialchars($editItem['description'] ?? '') ?></textarea>
        </div>

        <div class="w3-margin-bottom">
          <label><strong>Upload Food Photo</strong> <?= $editItem ? '(Leave empty to keep current photo)' : '' ?></label>
          <input class="w3-input w3-border w3-round" type="file" name="image_file" accept="image/*">
        </div>

        <button type="submit" class="btn-ocean">
          <?= $editItem ? 'Save Changes' : 'Add Food Item' ?>
        </button>
        <?php if ($editItem): ?>
          <a href="admin.php" class="w3-button w3-light-grey w3-round-large">Cancel Edit</a>
        <?php endif; ?>
      </form>
    </div>

    <!-- 餐點列表 -->
    <div class="admin-card" style="overflow-x:auto;">
      <h3 style="margin-top:0;color:#03045e;font-weight:700;"><i class="fa fa-list"></i> Menu Items (<?= $foods->num_rows ?>)</h3>
      <table class="w3-table w3-bordered w3-striped">
        <thead>
          <tr style="background:#e0f2fe;color:#03045e;">
            <th>Photo</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <?php while ($row = $foods->fetch_assoc()): ?>
            <tr>
              <td><img src="<?= htmlspecialchars($row['image']) ?>" class="thumb-img" alt=""></td>
              <td><strong><?= htmlspecialchars($row['name']) ?></strong></td>
              <td><?= htmlspecialchars(ucfirst($row['category'])) ?></td>
              <td>NT$<?= number_format($row['price'], 0) ?></td>
              <td>
                <a href="admin.php?edit=<?= $row['id'] ?>" class="w3-button w3-small w3-blue w3-round"><i class="fa fa-pencil"></i> Edit</a>
                <a href="admin.php?delete=<?= $row['id'] ?>" class="w3-button w3-small w3-red w3-round" onclick="return confirm('Delete this item?');"><i class="fa fa-trash"></i> Delete</a>
              </td>
            </tr>
          <?php endwhile; ?>
        </tbody>
      </table>
    </div>

  </div>
        <!-- 顧客訂單列表 -->
    <div class="admin-card" style="overflow-x:auto;">
      <h3 style="margin-top:0;color:#03045e;font-weight:700;"><i class="fa fa-shopping-bag"></i> Customer Orders (<?= $orders ? $orders->num_rows : 0 ?>)</h3>
      <table class="w3-table w3-bordered w3-striped">
        <thead>
          <tr style="background:#e0f2fe;color:#03045e;">
            <th>ID</th>
            <th>Customer</th>
            <th>Phone / ID</th>
            <th>Dorm Room</th>
            <th>Items & Payment</th>
            <th>Total</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          <?php if ($orders && $orders->num_rows > 0): ?>
            <?php while ($ord = $orders->fetch_assoc()): ?>
              <tr>
                <td>#<?= $ord['id'] ?></td>
                <td><strong><?= htmlspecialchars($ord['customer_name']) ?></strong></td>
                <td><?= htmlspecialchars($ord['student_id']) ?></td>
                <td><?= htmlspecialchars($ord['dorm_room']) ?></td>
                <td><?= htmlspecialchars($ord['items_summary']) ?></td>
                <td><strong>NT$<?= number_format($ord['total_price'], 0) ?></strong></td>
                <td style="font-size:12px;color:#64748b;"><?= $ord['created_at'] ?></td>
              </tr>
            <?php endwhile; ?>
          <?php else: ?>
            <tr><td colspan="7" class="w3-center" style="color:#64748b;">No orders yet.</td></tr>
          <?php endif; ?>
        </tbody>
      </table>
    </div>
</body>
</html>
