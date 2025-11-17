CREATE DATABASE IF NOT EXISTS users;
USE users;

/* creating tabels*/
USE users;
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(300),
  profile_image LONGBLOB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
/*user_log*/
CREATE TABLE IF NOT EXISTS user_log (
  log_id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  action VARCHAR(50),
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

/*procedure*/
USE users;
DROP PROCEDURE IF EXISTS RegisterUser;
DELIMITER //
CREATE PROCEDURE RegisterUser(
  IN p_name VARCHAR(100),
  IN p_email VARCHAR(100),
  IN p_password VARCHAR(300),
  IN p_profile_image LONGBLOB	
)
BEGIN
  INSERT INTO users (name, email, password, profile_image)
  VALUES (p_name, p_email, p_password, p_profile_image);
END//
DELIMITER ;


/*filtering procedure*/
DROP PROCEDURE IF EXISTS GetAllUsers;
DELIMITER //
CREATE PROCEDURE GetAllUsers(
  IN p_name VARCHAR(100),
  IN p_created_after VARCHAR(50),
  IN p_limit INT
)
BEGIN
  SET p_name = NULLIF(p_name, '');
  SET p_created_after = NULLIF(p_created_after, '');
  SET p_limit = IFNULL(p_limit, 1000000);

  IF p_created_after IS NOT NULL THEN
    SET p_created_after = STR_TO_DATE(p_created_after, '%Y-%m-%d');
  END IF;
  IF p_name IS NULL AND p_created_after IS NULL THEN
    SELECT id, name, email, profile_image, created_at
    FROM users
    ORDER BY RAND()
    LIMIT p_limit;
  ELSEIF p_name IS NOT NULL AND p_created_after IS NULL THEN
    SELECT id, name, email, profile_image, created_at
    FROM users
    WHERE name LIKE CONCAT('%', p_name, '%')
    ORDER BY id DESC
    LIMIT p_limit;
  ELSEIF p_name IS NULL AND p_created_after IS NOT NULL THEN
    SELECT id, name, email, profile_image, created_at
    FROM users
    WHERE created_at > p_created_after
    ORDER BY id DESC
    LIMIT p_limit;
  ELSE
    SELECT id, name, email, profile_image, created_at
    FROM users
    WHERE name LIKE CONCAT('%', p_name, '%')
    AND created_at > p_created_after
    ORDER BY id DESC
    LIMIT p_limit;
  END IF;
END//
DELIMITER ;
user_log


/*triggers*/
USE users;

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

/*modifing image as BLOB*/
ALTER TABLE users MODIFY profile_image LONGBLOB;
