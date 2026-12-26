create table fee (member varchar(20) primary key, status varchar(10) not null);
create table payment (id int auto_increment primary key, member varchar(20) not null);

insert into fee values ('Bruno', 'pending');
insert into fee values ('Carla', 'pending');
insert into fee values ('Diego', 'pending');
