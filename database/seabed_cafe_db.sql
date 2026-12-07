-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- 主機： 127.0.0.1
-- 產生時間： 2026-12-07 09:08:42
-- 伺服器版本： 10.11.19-MariaDB
-- PHP 版本： 8.5.13

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- 資料庫： `seabed_cafe_db`
--

-- --------------------------------------------------------

--
-- 資料表結構 `admins`
--

CREATE TABLE `admins` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- 資料表結構 `foods`
--

CREATE TABLE `foods` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `category` varchar(100) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `description` text NOT NULL,
  `image` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- 傾印資料表的資料 `foods`
--

INSERT INTO `foods` (`id`, `name`, `category`, `price`, `description`, `image`, `created_at`) VALUES
(1, 'Midnight Tide Chocolate Cake', 'cake', 180.00, 'A rich chocolate cake draped in soft cream, dusted with cocoa, and finished with a sprig of rosemary.', 'images/cake1.jpg', '2026-12-07 07:16:06'),
(2, 'Deep Blue Matcha Cheesecake', 'cake', 190.00, 'Rich Japanese matcha cheesecake infused with a hint of sea salt cream.', 'images/cake2.jpg', '2026-12-07 07:16:06'),
(3, 'Ocean Pearl Tiramisu', 'cake', 185.00, 'Classic espresso-soaked ladyfingers topped with velvety mascarpone foam.', 'images/cake3.jpg', '2026-12-07 07:16:06'),
(4, 'Seafoam Lemon Tart', 'cake', 160.00, 'Zesty lemon curd in a crisp butter shell crowned with toasted meringue.', 'images/cake4.jpg', '2026-12-07 07:16:06'),
(5, 'Tidepool Chocolate Lava Cake', 'cake', 200.00, 'Warm dark chocolate cake with a molten fudge center, perfect for late-night study.', 'images/cake5.jpg', '2026-12-07 07:16:06'),
(6, 'Starfish Caramel Mille-Crepe', 'cake', 210.00, 'Twenty delicate handmade crepes layered with light vanilla bean pastry cream.', 'images/cake6.jpg', '2026-12-07 07:16:06'),
(7, 'Mermaid Blue Lagoon Soda', 'drink', 120.00, 'Refreshing sparkling citrus soda with blue curacao syrup and mint leaves.', 'images/drink1.jpg', '2026-12-07 07:16:06'),
(8, 'Seabed Iced Caramel Latte', 'drink', 135.00, 'Double-shot espresso poured over chilled milk and sea-salt caramel drizzle.', 'images/drink2.jpg', '2026-12-07 07:16:06'),
(9, 'Wave Butterfly Pea Milk Tea', 'drink', 140.00, 'Layered purple-blue butterfly pea flower tea with creamy oat milk and boba.', 'images/drink3.jpg', '2026-12-07 07:16:06'),
(10, 'Coral Sunset Berry Fizz', 'drink', 130.00, 'Sparkling ocean berry refresher with crushed strawberries and fresh lime.', 'images/drink4.jpg', '2026-12-07 07:16:06'),
(11, 'Arctic Sea-Salt Shaved Ice', 'ice', 150.00, 'Fluffy snow shaved ice topped with sea-salt cream and sweet ocean jelly.', 'images/ice1.jpg', '2026-12-07 07:16:06'),
(12, 'Oceanic Creamy Garlic Pasta', 'pasta', 220.00, 'Al dente spaghetti tossed in rich garlic cream sauce with coastal herbs.', 'images/pasta1.jpg', '2026-12-07 07:16:06'),
(13, 'Tidepool Spicy Tomato Pasta', 'pasta', 210.00, 'Classic arrabbiata pasta simmered with roasted cherry tomatoes and basil.', 'images/pasta2.jpg', '2026-12-07 07:16:06'),
(14, 'Deep-Sea Pesto Seafood Pasta', 'pasta', 240.00, 'Vibrant basil pesto pasta topped with parmesan and toasted pine nuts.', 'images/pasta3.jpg', '2026-12-07 07:16:06'),
(15, 'Abyssal Tonkotsu Ramen', 'ramen', 230.00, 'Slow-simmered pork bone broth with chashu, soft-boiled egg, and scallions.', 'images/ramen1.jpg', '2026-12-07 07:16:06'),
(16, 'Sea-Breeze Shoyu Ramen', 'ramen', 210.00, 'Clear savory soy sauce broth served with bamboo shoots and nori seaweed.', 'images/ramen2.jpg', '2026-12-07 07:16:06'),
(17, 'Coral Spicy Miso Ramen', 'ramen', 235.00, 'Rich red miso broth with a kick of chili oil, sweet corn, and tender pork.', 'images/ramen3.jpg', '2026-12-07 07:16:06'),
(18, 'Kelp Forest Shio Ramen', 'ramen', 205.00, 'Light and refreshing sea-salt broth with delicate noodles and ajitama egg.', 'images/ramen4.jpg', '2026-12-07 07:16:06'),
(19, 'Midnight Black Garlic Ramen', 'ramen', 245.00, 'Bold roasted black garlic oil ramen topped with crispy shallots and chashu.', 'images/ramen5.jpg', '2026-12-07 07:16:06'),
(20, 'Harbor Curry Cheese Ramen', 'ramen', 250.00, 'Warm Japanese curry broth finished with melted cheese for late-night study.', 'images/ramen6.jpg', '2026-12-07 07:16:06');

-- --------------------------------------------------------

--
-- 資料表結構 `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `customer_name` varchar(100) NOT NULL,
  `student_id` varchar(50) NOT NULL,
  `dorm_room` varchar(100) NOT NULL,
  `items_summary` text NOT NULL,
  `total_price` decimal(10,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- 已傾印資料表的索引
--

--
-- 資料表索引 `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id`);

--
-- 資料表索引 `foods`
--
ALTER TABLE `foods`
  ADD PRIMARY KEY (`id`);

--
-- 資料表索引 `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`);

--
-- 在傾印的資料表使用自動遞增(AUTO_INCREMENT)
--

--
-- 使用資料表自動遞增(AUTO_INCREMENT) `admins`
--
ALTER TABLE `admins`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- 使用資料表自動遞增(AUTO_INCREMENT) `foods`
--
ALTER TABLE `foods`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- 使用資料表自動遞增(AUTO_INCREMENT) `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
