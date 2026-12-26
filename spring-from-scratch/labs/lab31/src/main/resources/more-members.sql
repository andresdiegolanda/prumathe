-- What this lab adds to the club: each experiment has its own member, and each member owes a fee.
INSERT INTO member (id, name) VALUES (4, 'Diego'), (5, 'Elena'), (6, 'Franco'), (7, 'Gina');
INSERT INTO fee (id, member_id, amount) VALUES (4, 3, 50), (5, 4, 50), (6, 5, 50), (7, 6, 50), (8, 7, 50);

-- The database numbers the payments.
ALTER TABLE payment ALTER COLUMN id INT AUTO_INCREMENT;
