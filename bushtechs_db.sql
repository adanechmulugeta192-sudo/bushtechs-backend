-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Feb 02, 2026 at 12:01 PM
-- Server version: 8.2.0
-- PHP Version: 8.2.13

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `bushtechs_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `about_info`
--

DROP TABLE IF EXISTS `about_info`;
CREATE TABLE IF NOT EXISTS `about_info` (
  `id` int NOT NULL AUTO_INCREMENT,
  `section_tag` varchar(100) DEFAULT 'Who We Are',
  `title` varchar(255) DEFAULT 'About BushTechs Solutions',
  `sub_headline` varchar(255) DEFAULT 'Safe, comprehensive, and fast platform.',
  `description` text,
  `hero_image` varchar(255) DEFAULT NULL,
  `stat_engineers` varchar(50) DEFAULT '5+',
  `stat_customers` varchar(50) DEFAULT '15+',
  `stat_projects` varchar(50) DEFAULT '15+',
  `stat_year` varchar(50) DEFAULT '2025',
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `about_info`
--

INSERT INTO `about_info` (`id`, `section_tag`, `title`, `sub_headline`, `description`, `hero_image`, `stat_engineers`, `stat_customers`, `stat_projects`, `stat_year`) VALUES
(1, 'Who We Are', 'About BushTechs Solutions', 'Safe, comprehensive, and fast platform.', 'BushTechs builds modern, secure, and scalable digital products that empower businesses to move faster. We blend enterprise-grade engineering with creative innovation.', NULL, '5+', '15+', '15+', '2025');

-- --------------------------------------------------------

--
-- Table structure for table `contact_submissions`
--

DROP TABLE IF EXISTS `contact_submissions`;
CREATE TABLE IF NOT EXISTS `contact_submissions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `service` varchar(100) DEFAULT NULL,
  `message` text NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `contact_submissions`
--

INSERT INTO `contact_submissions` (`id`, `name`, `email`, `phone`, `service`, `message`, `created_at`) VALUES
(9, 'Chimdesa Gedefa', 'bushsore@gmail.com', '+211910132555', 'Web Development', 'Test1', '2025-11-24 06:49:50'),
(12, 'Hope Energy', 'info@hopeenergy-emw.com', '+211910132555', 'General', 'Dear', '2025-11-24 07:29:21'),
(13, 'Shiferaw Sileshi', 'bushsore@gmail.com', '+211910132555', 'Mobile App Development', 'test', '2025-11-25 06:16:52');

-- --------------------------------------------------------

--
-- Table structure for table `mission_vision`
--

DROP TABLE IF EXISTS `mission_vision`;
CREATE TABLE IF NOT EXISTS `mission_vision` (
  `id` int NOT NULL AUTO_INCREMENT,
  `mission_title` varchar(255) DEFAULT NULL,
  `mission_desc` text,
  `vision_title` varchar(255) DEFAULT NULL,
  `vision_desc` text,
  `image_url` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `mission_vision`
--

INSERT INTO `mission_vision` (`id`, `mission_title`, `mission_desc`, `vision_title`, `vision_desc`, `image_url`) VALUES
(1, 'Our Mission1', 'To provide cutting-edge technology solutions that solve real-world problems in Ethiopia and beyond, focusing on quality, security, and scalability.', 'Our Vision', 'To be the leading digital transformation partner in East Africa, known for innovation and engineering excellence.\r\n', '/uploads/about/1763731052724.png');

-- --------------------------------------------------------

--
-- Table structure for table `partners`
--

DROP TABLE IF EXISTS `partners`;
CREATE TABLE IF NOT EXISTS `partners` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `logo` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `partners`
--

INSERT INTO `partners` (`id`, `name`, `logo`, `created_at`) VALUES
(2, 'Hope Energy', '/uploads/partners/1763802324355.png', '2025-11-22 09:05:24'),
(4, 'KumaCon General Construction and Water Work', '/uploads/partners/1763803991729.png', '2025-11-22 09:32:20'),
(5, 'Mamush General Supply and Materials ', '/uploads/partners/1763973712421.jpg', '2025-11-24 08:41:52');

-- --------------------------------------------------------

--
-- Table structure for table `projects`
--

DROP TABLE IF EXISTS `projects`;
CREATE TABLE IF NOT EXISTS `projects` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `category` varchar(255) DEFAULT NULL,
  `description` text,
  `location` varchar(100) DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `year` varchar(10) DEFAULT NULL,
  `link` varchar(255) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `projects`
--

INSERT INTO `projects` (`id`, `title`, `category`, `description`, `location`, `status`, `year`, `link`, `image`, `created_at`) VALUES
(1, 'Hope Energy', 'Renewable Energy', 'Pioneering renewable energy solutions to power communities across Ethiopia with sustainable innovation.', 'Addis Ababa', 'Completed', '2025', 'https://hopeenergy-emw.com/', '/uploads/projects/1764139194100-1project-1.jpg', '2025-11-21 10:52:02'),
(2, 'KumaCon Construction', 'Construction', 'A modern, scalable website showcasing construction, infrastructure development, and engineering excellence.', 'Addis Ababa', 'Ongoing', '2025', '#', '/uploads/projects/1763725105957-KumaCon_Logo_1024_1024.png', '2025-11-21 10:52:02'),
(3, 'FinFlow App', 'FinTech', 'A seamless mobile banking experience allowing users to manage finances with enterprise-grade security.', 'Global', 'Ongoing', '2026', '#', '/uploads/projects/1763725046236-favicon.png', '2025-11-21 10:52:02'),
(6, 'Mamush Gedefa General Supply Materials', 'General Supply Materials', 'Short summary about the project.', 'Addis Ababa, Ethiopia', 'Ongoing', '2025', '', '/uploads/projects/1763970654960-photo_2025-04-25_08-20-49.jpg', '2025-11-24 07:50:54');

-- --------------------------------------------------------

--
-- Table structure for table `services`
--

DROP TABLE IF EXISTS `services`;
CREATE TABLE IF NOT EXISTS `services` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `description` text,
  `image_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `services`
--

INSERT INTO `services` (`id`, `title`, `description`, `image_url`, `created_at`) VALUES
(1, 'Web Development', 'High-performance websites using React & Node.', '', '2025-11-21 11:50:21'),
(2, 'Mobile Apps', 'Android & iOS applications.', '', '2025-11-21 11:50:21'),
(3, 'Branding', 'Visual identity and logo design.', '', '2025-11-21 11:50:21');

-- --------------------------------------------------------

--
-- Table structure for table `service_icons`
--

DROP TABLE IF EXISTS `service_icons`;
CREATE TABLE IF NOT EXISTS `service_icons` (
  `id` int NOT NULL AUTO_INCREMENT,
  `service_id` varchar(50) DEFAULT NULL,
  `label` varchar(100) DEFAULT NULL,
  `icon_name` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `service_id` (`service_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `team_members`
--

DROP TABLE IF EXISTS `team_members`;
CREATE TABLE IF NOT EXISTS `team_members` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `role` varchar(100) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `linkedin_url` varchar(255) DEFAULT NULL,
  `twitter_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `team_members`
--

INSERT INTO `team_members` (`id`, `name`, `role`, `image`, `linkedin_url`, `twitter_url`, `created_at`) VALUES
(1, 'Chimdesa Gedefa', 'General Manager', '/uploads/team/1763728408983.jpg', 'https://et.linkedin.com/in/chimdesa-gedefa-917706203', 'https://www.researchgate.net/profile/Chimdesa-Gedefa', '2025-11-21 12:33:28'),
(2, 'Mamush Gedefa', 'General Adivisor', '/uploads/team/1763728804278.jpg', '', '', '2025-11-21 12:40:04'),
(3, 'Bush Sore', 'AI Modeling Expert', '/uploads/team/1769684262449.jpg', '', '', '2025-11-21 12:44:21'),
(4, 'Gutema Gedefa', 'Marketing & SMM Manager', '/uploads/team/1769685521629.png', '', '', '2025-11-21 12:45:12');

-- --------------------------------------------------------

--
-- Table structure for table `testimonials`
--

DROP TABLE IF EXISTS `testimonials`;
CREATE TABLE IF NOT EXISTS `testimonials` (
  `id` int NOT NULL AUTO_INCREMENT,
  `author` varchar(255) NOT NULL,
  `company` varchar(255) DEFAULT NULL,
  `text` text NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `testimonials`
--

INSERT INTO `testimonials` (`id`, `author`, `company`, `text`, `image`, `created_at`) VALUES
(1, 'Sagni Tilahun ', 'Hope Energy and Electromechanical work', 'we are happy working with BushTechs', '/uploads/testimonials/1763805081925.png', '2025-11-22 09:44:35'),
(2, 'Kuma Tessema', 'KumaCon General Construction and Water work ', 'Amazing Work', '/uploads/testimonials/1763973875760.jpg', '2025-11-24 08:44:35');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(20) DEFAULT 'admin',
  `image` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=MyISAM AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `role`, `image`) VALUES
(2, 'bushtechs', '$2a$10$K4Uxv9xJtcCgCHbbFylHnuy/h.0bvXdAzBAq0JDG6egQOy0kzzwJK', 'admin', '/uploads/1763970291047.jpg');
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
