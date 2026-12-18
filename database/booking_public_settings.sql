-- Public booking controls (admin → Book an appointment page). Run once if the table is missing.

USE `bansal_immigration_node`;

CREATE TABLE IF NOT EXISTS `booking_public_settings` (
  `id` tinyint unsigned NOT NULL DEFAULT 1,
  `disable_paid_online` tinyint(1) NOT NULL DEFAULT 0,
  `pause_online_booking` tinyint(1) NOT NULL DEFAULT 0,
  `pause_from_date` date DEFAULT NULL,
  `pause_until_date` date DEFAULT NULL,
  `block_online_from_date` date DEFAULT NULL,
  `block_online_until_date` date DEFAULT NULL,
  `public_notice` text,
  `date_selection_message` text,
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `booking_public_settings` (`id`, `disable_paid_online`, `pause_online_booking`)
VALUES (1, 0, 0)
ON DUPLICATE KEY UPDATE `id` = `id`;