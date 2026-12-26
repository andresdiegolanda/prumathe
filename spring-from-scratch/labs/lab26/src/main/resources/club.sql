-- The number of a member cannot repeat, and the name cannot be missing.
CREATE TABLE MEMBER (
    ID   INT PRIMARY KEY,
    NAME VARCHAR(40) NOT NULL
);

-- A fee always belongs to a member that exists.
CREATE TABLE FEE (
    ID        INT PRIMARY KEY,
    MEMBER_ID INT NOT NULL REFERENCES MEMBER (ID),
    AMOUNT    INT NOT NULL
);

-- Two members are called Ana.
INSERT INTO MEMBER (ID, NAME) VALUES (1, 'Ana'), (2, 'Bruno'), (3, 'Ana');
