CREATE DATABASE garagem;
USE garagem;

CREATE TABLE carros (
  id INT AUTO_INCREMENT PRIMARY KEY,
  modelo VARCHAR(100),
  marca VARCHAR(100),
  ano INT,
  carroceria VARCHAR(50),
  motor VARCHAR(20)
);

INSERT INTO carros (modelo, marca, ano, carroceria, motor) VALUES
('Corolla AE102', 'Toyota', 1997, 'Sedan', '1.8 16V'),
('Civic EJ8', 'Honda', 1998, 'Coupe', '1.6 16V'),
('Gol GTI', 'Volkswagen', 1995, 'Hatch', '2.0 8V'),
('Marea Turbo', 'Fiat', 1999, 'Sedan', '2.0 20V Turbo'),
('Omega CD', 'Chevrolet', 1996, 'Sedan', '4.1 12V'),
('BMW 328i E36', 'BMW', 1997, 'Sedan', '2.8 24V'),
('Audi A4 B5', 'Audi', 1999, 'Sedan', '1.8 Turbo'),
('Puma GTE', 'Puma', 1978, 'Coupe', '1.6 Boxer'),
('Uno Turbo i.e.', 'Fiat', 1994, 'Hatch', '1.4 Turbo'),
('Porsche 911 Carrera', 'Porsche', 1995, 'Coupe', '3.6 Boxer');