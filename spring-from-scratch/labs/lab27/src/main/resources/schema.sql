-- The tables of the club.
CREATE TABLE member (
    id   INT PRIMARY KEY,
    name VARCHAR(50) NOT NULL
);

CREATE TABLE fee (
    id        INT PRIMARY KEY,
    member_id INT NOT NULL REFERENCES member (id),
    amount    INT NOT NULL,
    paid      BOOLEAN DEFAULT FALSE NOT NULL
);

CREATE TABLE payment (
    id     INT PRIMARY KEY,
    fee_id INT NOT NULL REFERENCES fee (id),
    amount INT NOT NULL
);

CREATE TABLE booking (
    id        INT PRIMARY KEY,
    member_id INT NOT NULL REFERENCES member (id),
    court     INT NOT NULL
);
