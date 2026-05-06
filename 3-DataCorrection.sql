-- ============================================================================
-- COMPLETE DATA CORRECTION SCRIPT
-- Author: Owen Segel, Victoria Xie, Jesse Busch, Sophia Guild
-- Date: 2026-04-12
-- ============================================================================
USE HomeProductsInc;

-- Fix the customer with the bad credit limit
UPDATE tblCustomer
SET CurrentCreditLimit = 20000
WHERE CustomerID IN (6, 7);  -- we can also write a bulk query to correct anyone over 200000

-- Fix the customer with the wrong status
UPDATE tblCustomer
SET CustomerStatus = 'Active'
WHERE CustomerID = 60; 

-- Fix customer state formats
UPDATE tblCustomer
SET BillingState = 'NJ'
WHERE CustomerID IN (53, 56, 58); 

-- Fix customer state formats
UPDATE tblCustomer
SET BillingState = 'PA'
WHERE CustomerID IN (59, 60); 

-- Fix the sales rep commission rate
UPDATE tblSalesRep
SET CommissionRate = .1
WHERE SalesRepID = 1;

-- Fix the sales tax rate on one order
UPDATE tblOrder
SET SalesTaxRate = .1
WHERE OrderID = 106;

-- Fix the Order table - payment status
UPDATE tblOrder
SET PaymentStatus = 'Paid'
WHERE OrderID = 69;

-- 

-- Order - Missing Primary key (data skipps)

-- Payment table - bad credit cards
-- Unfortunately, sometimes we have data that can't be fixed