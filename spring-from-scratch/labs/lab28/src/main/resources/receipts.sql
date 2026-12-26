-- What this lab adds to the club: each payment has a receipt, and nobody can use it twice.
ALTER TABLE payment ADD COLUMN receipt VARCHAR(10);
ALTER TABLE payment ADD CONSTRAINT one_receipt UNIQUE (receipt);

-- The database numbers the payments.
ALTER TABLE payment ALTER COLUMN id INT AUTO_INCREMENT;

-- Bruno already paid his fee, with the receipt R-100.
UPDATE fee SET paid = TRUE WHERE id = 3;
INSERT INTO payment (fee_id, amount, receipt) VALUES (3, 50, 'R-100');
