USE college;

DROP TABLE IF EXISTS course;

CREATE TABLE course (
  id INT,
  title VARCHAR(100),
  code CHAR(6),
  credits TINYINT,
  fee DECIMAL(8, 2),
  is_open BOOLEAN,
  starts_on DATE,
  created_at DATETIME
);

DESCRIBE course;
