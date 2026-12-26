-- Three members. Ana owes two fees, and Bruno and Carla one each. Nobody paid yet.
INSERT INTO member (id, name) VALUES (1, 'Ana'), (2, 'Bruno'), (3, 'Carla');
INSERT INTO fee (id, member_id, amount) VALUES (1, 1, 50), (2, 1, 30), (3, 2, 50), (4, 3, 50);
INSERT INTO booking (id, member_id, court) VALUES (1, 1, 2), (2, 3, 1);
