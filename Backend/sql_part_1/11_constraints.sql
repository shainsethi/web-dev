USE college;

DROP TABLE IF EXISTS account;

CREATE TABLE account (
  id INT NOT NULL,
  email VARCHAR(100) UNIQUE,
  city VARCHAR(50) DEFAULT 'Delhi',
  age INT CHECK (age >= 18)
);

INSERT INTO account (id, email, age) VALUES (1, 'riya@example.com', 19);
SELECT * FROM account;

-- Each of these fails. Run them one at a time to read the error.
-- INSERT INTO account (id, email, age) VALUES (NULL, 'a@example.com', 20);
-- INSERT INTO account (id, email, age) VALUES (2, 'riya@example.com', 20);
-- INSERT INTO account (id, email, age) VALUES (3, 'b@example.com', 15);
