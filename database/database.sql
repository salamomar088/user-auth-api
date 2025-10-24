-- 1. Create and select DB
CREATE DATABASE IF NOT EXISTS users;
USE users;

-- 2. Users table
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(300),
  profile_image VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3. user_log table
CREATE TABLE IF NOT EXISTS user_log (
  log_id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  action VARCHAR(50),
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 4. Trigger to log registrations
DROP TRIGGER IF EXISTS after_user_register;
DELIMITER //
CREATE TRIGGER after_user_register
AFTER INSERT ON users
FOR EACH ROW
BEGIN
  INSERT INTO user_log (user_id, action)
  VALUES (NEW.id, 'REGISTER');
END//
DELIMITER ;

-- 5. Procedure: RegisterUser
DROP PROCEDURE IF EXISTS RegisterUser;
DELIMITER //
CREATE PROCEDURE RegisterUser(
  IN p_name VARCHAR(100),
  IN p_email VARCHAR(100),
  IN p_password VARCHAR(300),
  IN p_profile_image VARCHAR(255)
)
BEGIN
  INSERT INTO users (name, email, password, profile_image)
  VALUES (p_name, p_email, p_password, p_profile_image);
END//
DELIMITER ;

-- 6. Procedure: GetAllUsers
DROP PROCEDURE IF EXISTS GetAllUsers;
DELIMITER //
CREATE PROCEDURE GetAllUsers(
  IN p_name VARCHAR(100),
  IN p_created_after DATE,
  IN p_limit INT
)
BEGIN
  IF (p_name IS NULL OR p_name = '') AND (p_created_after IS NULL OR p_created_after = '') THEN
    IF p_limit IS NULL OR p_limit <= 0 THEN
      SELECT id, name, email, profile_image, created_at
      FROM users
      ORDER BY id DESC;
    ELSE
      SELECT id, name, email, profile_image, created_at
      FROM users
      ORDER BY id DESC
      LIMIT p_limit;
    END IF;
  ELSEIF (p_name IS NOT NULL AND p_name != '') AND (p_created_after IS NULL OR p_created_after = '') THEN
    IF p_limit IS NULL OR p_limit <= 0 THEN
      SELECT id, name, email, profile_image, created_at
      FROM users
      WHERE name LIKE CONCAT('%', p_name, '%')
      ORDER BY id DESC;
    ELSE
      SELECT id, name, email, profile_image, created_at
      FROM users
      WHERE name LIKE CONCAT('%', p_name, '%')
      ORDER BY id DESC
      LIMIT p_limit;
    END IF;
  ELSEIF (p_name IS NULL OR p_name = '') AND (p_created_after IS NOT NULL AND p_created_after != '') THEN
    IF p_limit IS NULL OR p_limit <= 0 THEN
      SELECT id, name, email, profile_image, created_at
      FROM users
      WHERE created_at > p_created_after
      ORDER BY id DESC;
    ELSE
      SELECT id, name, email, profile_image, created_at
      FROM users
      WHERE created_at > p_created_after
      ORDER BY id DESC
      LIMIT p_limit;
    END IF;
  ELSE
    IF p_limit IS NULL OR p_limit <= 0 THEN
      SELECT id, name, email, profile_image, created_at
      FROM users
      WHERE name LIKE CONCAT('%', p_name, '%')
      AND created_at > p_created_after
      ORDER BY id DESC;
    ELSE
      SELECT id, name, email, profile_image, created_at
      FROM users
      WHERE name LIKE CONCAT('%', p_name, '%')
      AND created_at > p_created_after
      ORDER BY id DESC
      LIMIT p_limit;
    END IF;
  END IF;
END//
DELIMITER ;
