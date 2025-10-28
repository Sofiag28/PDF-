-- -----------------------------------------------------
-- CREAR BASE DE DATOS
-- -----------------------------------------------------
CREATE DATABASE IF NOT EXISTS postulaciones CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE postulaciones;

-- -----------------------------------------------------
-- CREAR TABLA postulantes
-- -----------------------------------------------------
DROP TABLE IF EXISTS postulantes;

CREATE TABLE postulantes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    identificacion VARCHAR(20) UNIQUE NOT NULL,
    vacante VARCHAR(100) NOT NULL,
    salario DECIMAL(10,2) NOT NULL
);

-- -----------------------------------------------------
-- INSERTAR DATOS DE EJEMPLO
-- -----------------------------------------------------

INSERT INTO postulantes (nombre, apellido, identificacion, vacante, salario)
VALUES 
('Sofía', 'Martínez', '123456789', 'Desarrolladora Frontend', 3500000.00),
('Camilo', 'Rojas', '987654321', 'Analista de Datos', 4200000.00),
('Valentina', 'López', '1122334455', 'Diseñadora UX/UI', 3800000.00),
('Andrés', 'Ramírez', '9988776655', 'Ingeniero Backend', 4800000.00),
('Mariana', 'Castillo', '5566778899', 'QA Tester', 3600000.00);
