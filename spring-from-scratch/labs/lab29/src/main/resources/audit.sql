-- What this lab adds to the club: a table that says who tried to pay.
-- Only 10 letters: the name Maximiliano has 11, and does not fit.
CREATE TABLE audit (member VARCHAR(10) NOT NULL);

-- Maximiliano is a new member, and owes a fee.
INSERT INTO member (id, name) VALUES (4, 'Maximiliano');
INSERT INTO fee (id, member_id, amount) VALUES (4, 4, 50);

-- The database numbers the payments.
ALTER TABLE payment ALTER COLUMN id INT AUTO_INCREMENT;
