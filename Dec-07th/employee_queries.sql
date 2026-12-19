-- Dec 7: RDBMS practice on SQL Server (EmployeeDB)

------------------------------------------------------------
-- Part 1: create the database and the Employees table
------------------------------------------------------------
CREATE DATABASE EmployeeDB;
GO

USE EmployeeDB;
GO

CREATE TABLE Employees (
    EmployeeID INT PRIMARY KEY IDENTITY(1,1),
    EmployeeName VARCHAR(100) NOT NULL,
    Department VARCHAR(50) NOT NULL,
    Salary DECIMAL(10,2),
    City VARCHAR(50),
    JoiningDate DATE
);
GO

------------------------------------------------------------
-- Part 2: insert the sample data
------------------------------------------------------------
INSERT INTO Employees (EmployeeName, Department, Salary, City, JoiningDate)
VALUES
('Rahul Sharma', 'IT',      65000, 'Hyderabad', '2024-01-15'),
('Priya Reddy',  'HR',      45000, 'Bangalore', '2023-06-10'),
('Arjun Kumar',  'IT',      85000, 'Hyderabad', '2022-03-12'),
('Sneha Patel',  'Finance', 55000, 'Mumbai',    '2024-02-20'),
('Vikram Singh', 'Sales',   40000, 'Delhi',     '2025-01-10'),
('Neha Gupta',   'IT',      75000, 'Bangalore', '2023-07-15'),
('Amit Verma',   'Finance', 60000, 'Mumbai',    '2022-11-25'),
('Sara Ahmed',   'HR',      48000, 'Hyderabad', '2024-08-12'),
('Rohit Das',    'Sales',   52000, 'Delhi',     '2023-09-18'),
('Anjali Rao',   'IT',      95000, 'Hyderabad', '2021-05-22');
GO

------------------------------------------------------------
-- Part 3: SELECT practice
------------------------------------------------------------
-- all rows and all columns
SELECT * FROM Employees;

-- only some columns
SELECT EmployeeName, Department FROM Employees;

-- filter with WHERE
SELECT * FROM Employees WHERE Department = 'IT';
SELECT * FROM Employees WHERE Salary > 60000;
SELECT * FROM Employees WHERE Department = 'IT' AND City = 'Hyderabad';

------------------------------------------------------------
-- Part 4: UPDATE practice (always use WHERE, or every row changes)
------------------------------------------------------------
-- one column, one employee
UPDATE Employees SET Salary = 70000 WHERE EmployeeID = 1;

-- two columns, one employee
UPDATE Employees SET Salary = 70000, City = 'Hyderabad' WHERE EmployeeID = 2;

-- 10 percent raise for the whole IT department
UPDATE Employees SET Salary = Salary * 1.10 WHERE Department = 'IT';

SELECT * FROM Employees;

------------------------------------------------------------
-- Part 5: DELETE practice (always use WHERE, or every row is removed)
------------------------------------------------------------
-- one employee by id
DELETE FROM Employees WHERE EmployeeID = 5;

-- every employee in one city
DELETE FROM Employees WHERE City = 'Delhi';

SELECT * FROM Employees;

------------------------------------------------------------
-- Part 6: task queries
------------------------------------------------------------
-- 1. Retrieve all employees from the Finance department
SELECT *
FROM Employees
WHERE Department = 'Finance';

-- 2. Retrieve employees earning more than 50,000
SELECT *
FROM Employees
WHERE Salary > 50000;

-- 3. Retrieve IT employees working in Bangalore
SELECT *
FROM Employees
WHERE Department = 'IT'
  AND City = 'Bangalore';
