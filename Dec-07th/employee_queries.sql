USE EmployeeDB;
GO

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
