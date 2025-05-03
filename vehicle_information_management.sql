/*
SQLyog Community v13.1.7 (64 bit)
MySQL - 8.0.23 : Database - vehicle_information_management
*********************************************************************
*/

/*!40101 SET NAMES utf8 */;

/*!40101 SET SQL_MODE=''*/;

/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
CREATE DATABASE /*!32312 IF NOT EXISTS*/`vehicle_information_management` /*!40100 DEFAULT CHARACTER SET utf8 */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `vehicle_information_management`;

/*Table structure for table `admin_info` */

DROP TABLE IF EXISTS `admin_info`;

CREATE TABLE `admin_info` (
  `admin_id` int NOT NULL AUTO_INCREMENT,
  `login_name` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`admin_id`),
  UNIQUE KEY `login_name` (`login_name`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8;

/*Data for the table `admin_info` */

insert  into `admin_info`(`admin_id`,`login_name`,`password`,`role`) values 
(1,'meiming','e10adc3949ba59abbe56e057f20f883e','super_admin'),
(2,'heshuqi','e10adc3949ba59abbe56e057f20f883e','admin'),
(3,'mmm','e10adc3949ba59abbe56e057f20f883e','admin'),
(4,'梅明阿','e10adc3949ba59abbe56e057f20f883e','admin');

/*Table structure for table `department_info` */

DROP TABLE IF EXISTS `department_info`;

CREATE TABLE `department_info` (
  `department_id` int NOT NULL AUTO_INCREMENT,
  `department_name` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`department_id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8;

/*Data for the table `department_info` */

insert  into `department_info`(`department_id`,`department_name`) values 
(9,'教务处'),
(10,'心理咨询室'),
(13,'教研部'),
(14,'后勤部');

/*Table structure for table `driver_info` */

DROP TABLE IF EXISTS `driver_info`;

CREATE TABLE `driver_info` (
  `driver_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(20) DEFAULT NULL,
  `gender` int DEFAULT NULL,
  `age` int DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `department_id` int DEFAULT NULL,
  `address` varchar(100) DEFAULT NULL,
  `id_number` varchar(18) NOT NULL,
  PRIMARY KEY (`driver_id`),
  UNIQUE KEY `id_number` (`id_number`),
  KEY `driver_info_ibfk_1` (`department_id`)
) ENGINE=InnoDB AUTO_INCREMENT=30 DEFAULT CHARSET=utf8;

/*Data for the table `driver_info` */

insert  into `driver_info`(`driver_id`,`name`,`gender`,`age`,`phone`,`department_id`,`address`,`id_number`) values 
(2,'苏恒',2,22,'15182091173',14,'四川省成都市','51190220020115951X'),
(25,'shuqi he',1,22,'15182091173',14,'四川省成都市','511902200201159512'),
(26,'苏涵',2,22,'15182091173',14,'四川省成都市','511902200201159513'),
(27,'苍天',1,23,'15182091173',14,'四川省成都市','511902200201159514');

/*Table structure for table `driving_cost_info` */

DROP TABLE IF EXISTS `driving_cost_info`;

CREATE TABLE `driving_cost_info` (
  `cost_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int DEFAULT NULL,
  `apply_name` varchar(255) DEFAULT NULL,
  `license_plate` varchar(255) DEFAULT NULL,
  `cost` double(10,2) DEFAULT NULL,
  `cost_type` int DEFAULT NULL,
  `apply_time` datetime DEFAULT NULL,
  PRIMARY KEY (`cost_id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8;

/*Data for the table `driving_cost_info` */

insert  into `driving_cost_info`(`cost_id`,`user_id`,`apply_name`,`license_plate`,`cost`,`cost_type`,`apply_time`) values 
(5,2,'梅明','川Y66666',300.00,1,'2025-03-01 12:38:35'),
(7,2,'梅明','1213',12.00,1,'2025-03-01 13:33:39');

/*Table structure for table `trip_info` */

DROP TABLE IF EXISTS `trip_info`;

CREATE TABLE `trip_info` (
  `trip_id` int NOT NULL AUTO_INCREMENT,
  `usage_time` datetime DEFAULT NULL,
  `vehicle_id` int DEFAULT NULL,
  `driver_id` int DEFAULT NULL,
  `user_id` int DEFAULT NULL,
  `trip_reason` text,
  `return_time` datetime DEFAULT NULL,
  `check_status` int DEFAULT '0',
  `is_processed` int DEFAULT '0',
  PRIMARY KEY (`trip_id`),
  KEY `vehicle_id` (`vehicle_id`),
  KEY `driver_id` (`driver_id`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8;

/*Data for the table `trip_info` */

insert  into `trip_info`(`trip_id`,`usage_time`,`vehicle_id`,`driver_id`,`user_id`,`trip_reason`,`return_time`,`check_status`,`is_processed`) values 
(17,'2025-03-02 15:25:06',1,2,2,'123','2025-03-02 15:27:15',1,1),
(18,'2025-03-09 03:10:54',1,2,2,'1234567890','2025-03-10 03:10:58',1,1);

/*Table structure for table `user_info` */

DROP TABLE IF EXISTS `user_info`;

CREATE TABLE `user_info` (
  `user_id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `department_id` int DEFAULT NULL,
  `sex` int DEFAULT NULL,
  `age` varchar(255) DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8;

/*Data for the table `user_info` */

insert  into `user_info`(`user_id`,`username`,`password`,`department_id`,`sex`,`age`,`phone`) values 
(2,'梅明','e10adc3949ba59abbe56e057f20f883e',13,1,'23','15182091173');

/*Table structure for table `vehicle_info` */

DROP TABLE IF EXISTS `vehicle_info`;

CREATE TABLE `vehicle_info` (
  `vehicle_id` int NOT NULL AUTO_INCREMENT,
  `license_plate` varchar(20) NOT NULL,
  `manufacturer` varchar(50) DEFAULT NULL,
  `production_date` date DEFAULT NULL,
  `load_capacity` float(10,2) DEFAULT NULL,
  `driver_id` int DEFAULT NULL,
  `use_status` int DEFAULT NULL,
  PRIMARY KEY (`vehicle_id`),
  UNIQUE KEY `license_plate` (`license_plate`),
  KEY `vehicle_info_ibfk_1` (`driver_id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8;

/*Data for the table `vehicle_info` */

insert  into `vehicle_info`(`vehicle_id`,`license_plate`,`manufacturer`,`production_date`,`load_capacity`,`driver_id`,`use_status`) values 
(1,'川Y66666','比亚迪','2025-02-06',25.00,2,0),
(5,'川Y12345','奔驰','2025-02-07',28.00,25,0),
(7,'川Y20023','奥迪','2025-01-31',25.00,27,0),
(8,'川G12345','路虎','2025-02-02',50.00,26,0),
(10,'川Y123456','奔驰','2025-02-24',12.00,25,0);

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
