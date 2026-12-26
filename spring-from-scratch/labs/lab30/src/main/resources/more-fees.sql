-- What this lab adds to the club: Diego is a new member, and this month Carla and Diego owe a fee each.
INSERT INTO member (id, name) VALUES (4, 'Diego');
INSERT INTO fee (id, member_id, amount) VALUES (4, 3, 50), (5, 4, 50);

-- The database numbers the payments.
ALTER TABLE payment ALTER COLUMN id INT AUTO_INCREMENT;
