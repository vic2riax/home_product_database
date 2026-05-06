-- ============================================================================
-- COMPLETE CONTROL TOTALS SCRIPT FOR HOME PRODUCTS INC.
-- I have neither given nor received any unauthorized aid on this assignment.
-- Author: Owen Segel, Victoria Xie, Jesse Busch, Sophia Guild
-- Date: 2026-04-12
-- ============================================================================
USE HomeProductsInc;

-- Customer Stats
SELECT COUNT(*) AS TotalCustomers FROM tblCustomer;  
SELECT COUNT(DISTINCT CONCAT(FirstName, LastName)) AS UniqueCustomers FROM tblCustomer;  
SELECT SUM(CurrentCreditLimit) AS TotalCreditLimit FROM tblCustomer;  
SELECT CustomerStatus, COUNT(*) AS StatusCount FROM tblCustomer GROUP BY CustomerStatus;  
SELECT COUNT(*) AS CustomersWithoutSalesRep FROM tblCustomer WHERE SalesRepID IS NULL OR SalesRepID = 0;

-- SalesRep Stats
SELECT COUNT(*) AS TotalSalesRep FROM tblSalesRep;
SELECT COUNT(DISTINCT CONCAT(FirstName, LastName)) AS UniqueSalesRep FROM tblSalesRep;
SELECT COUNT(*) as SalesRepWithoutManager FROM tblSalesRep WHERE ManagerID IS NULL OR ManagerID = 0;

-- Order Stats
SELECT COUNT(*) AS TotalOrder FROM tblOrder;
SELECT COUNT(*) as OrderWithoutCustomer FROM tblOrder Ord WHERE Ord.CustomerID IS NULL OR Ord.CustomerID = 0;

-- OrderProduct Stats
SELECT COUNT(*) AS TotalOrderProduct FROM tblOrderProduct;
SELECT SUM(QuotedPrice * QuantityOrdered) AS TotalSold FROM tblOrderProduct;

-- Product Stats
SELECT COUNT(*) AS TotalProduct FROM tblProduct;
SELECT SUM(ProductUnitsOnHand) AS TotalProductUnits FROM tblProduct;

-- Payment Stats
SELECT COUNT(*) AS TotalPayment FROM tblPayment;
SELECT SUM(PaymentAmount) AS TotalSumPayments FROM tblPayment;

-- Warehouse Stats
SELECT COUNT(*) AS TotalWarehouse FROM tblWarehouse;
SELECT SUM(NumberOfEmployees) AS TotalEmployees FROM tblWarehouse;
