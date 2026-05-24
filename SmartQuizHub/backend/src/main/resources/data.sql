-- Insert Technology Stacks (only if not exists)
INSERT IGNORE INTO technology_stacks (stack_id, stack_name) VALUES
(1001, 'Spring Cloud'),
(1002, 'Spring Boot'),
(1003, 'Spring Core'),
(1004, 'Spring MVC & REST'),
(1005, 'Spring ORM & Data JPA'),
(1006, 'Core Java');

-- Insert Topics
INSERT IGNORE INTO topics (topic_id, stack_id, topic_name) VALUES
(1001, 1001, 'Introduction to Spring Cloud'),
(1002, 1001, 'Service Discovery design pattern – Eureka Server & Discovery Client'),
(1003, 1001, 'Eureka Heartbeats & Self Preservation'),
(1004, 1001, 'Spring Cloud Loadbalancer'),
(1005, 1001, 'Spring Cloud OpenFeign'),
(1006, 1001, 'Resilience4J- Circuit Breaker'),
(1007, 1001, 'Spring Boot Actuator'),
(1008, 1002, 'Spring Boot Auto Configuration'),
(1009, 1002, 'Spring Boot Starters'),
(1010, 1002, 'Spring Boot Embedded Server'),
(1011, 1003, 'IoC and Dependency Injection'),
(1012, 1003, 'Bean Lifecycle'),
(1013, 1003, 'Spring AOP'),
(1014, 1004, 'REST API Design'),
(1015, 1004, 'Request Mapping & Controllers'),
(1016, 1004, 'Exception Handling'),
(1017, 1005, 'JPA Entities and Repositories'),
(1018, 1005, 'JPQL and Native Queries'),
(1019, 1005, 'Transaction Management'),
(1020, 1006, 'Collections Framework'),
(1021, 1006, 'Multithreading'),
(1022, 1006, 'Java 8 Features');

-- Insert Users (password is BCrypt of 'password123')
INSERT IGNORE INTO users (enterprise_id, password, name, role) VALUES
('admin.user', '$2b$10$nRIa2bH7IZbdQEtuVLaHfOwRMmZmhLUCIMqID7rYGbaVFYuOpJp16', 'Admin User', 'ADMIN'),
('gaurav.a.bhola', '$2b$10$nRIa2bH7IZbdQEtuVLaHfOwRMmZmhLUCIMqID7rYGbaVFYuOpJp16', 'Gaurav Bhola', 'SME'),
('birendra.kumar.singh', '$2b$10$nRIa2bH7IZbdQEtuVLaHfOwRMmZmhLUCIMqID7rYGbaVFYuOpJp16', 'Birendra Kumar Singh', 'SME'),
('divya.madhanasekar', '$2b$10$nRIa2bH7IZbdQEtuVLaHfOwRMmZmhLUCIMqID7rYGbaVFYuOpJp16', 'Divya Madhanasekar', 'SME'),
('swati.avinash.nikam', '$2b$10$nRIa2bH7IZbdQEtuVLaHfOwRMmZmhLUCIMqID7rYGbaVFYuOpJp16', 'Swati Nikam', 'SME'),
('indugu.hari.prasad', '$2b$10$nRIa2bH7IZbdQEtuVLaHfOwRMmZmhLUCIMqID7rYGbaVFYuOpJp16', 'Indugu Hari Prasad', 'SME');

-- Insert User-Stack Mappings
INSERT IGNORE INTO user_stack_mappings (enterprise_id, stack_id) VALUES
('gaurav.a.bhola', 1001),
('gaurav.a.bhola', 1003),
('birendra.kumar.singh', 1002),
('divya.madhanasekar', 1004),
('divya.madhanasekar', 1001),
('swati.avinash.nikam', 1002),
('indugu.hari.prasad', 1001),
('admin.user', 1001),
('admin.user', 1002),
('admin.user', 1003),
('admin.user', 1004),
('admin.user', 1005),
('admin.user', 1006);
