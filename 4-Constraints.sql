-- ============================================================================
-- COMPLETE CONSTRAINTS SCRIPT FOR HOME PRODUCTS INC.
-- Author: Owen Segel, Victoria Xie, Jesse Busch, Sophia Guild
-- Date: 2026-04-12
-- ============================================================================
USE HomeProductsInc;

ALTER TABLE tblCustomer ADD CONSTRAINT fk_CustomerSalesRep FOREIGN KEY (SalesRepID) REFERENCES tblSalesRep (SalesRepID);
ALTER TABLE tblCustomer ADD CONSTRAINT BillingStateRange CHECK (BillingState >= 'AA' AND BillingState <= 'ZZ');
ALTER TABLE tblCustomer ADD CONSTRAINT BillingCodeRange CHECK (BillingZipCode >= '00000' AND BillingZipCode <= '99999');
ALTER TABLE tblCustomer ADD CONSTRAINT CreditRange CHECK (CurrentCreditLimit >= 0 AND CurrentCreditLimit <= 20000);

ALTER TABLE tblOrder ADD CONSTRAINT fk_OrderCustID FOREIGN KEY (CustomerID) REFERENCES tblCustomer (CustomerID);
ALTER TABLE tblOrder ADD CONSTRAINT StatusRange CHECK (PaymentStatus in ('Partial', 'Paid', 'Unpaid'));
ALTER TABLE tblOrder ADD CONSTRAINT SalesTaxRange CHECK (SalesTaxRate >= 0.0 AND SalesTaxRate <= 0.1);

ALTER TABLE tblPayment ADD CONSTRAINT fk_PaymentCustID FOREIGN KEY (CustomerID) REFERENCES tblCustomer (CustomerID);
ALTER TABLE tblPayment ADD CONSTRAINT fk_PaymentOrderID FOREIGN KEY (OrderID) REFERENCES tblOrder (OrderID);
ALTER TABLE tblPayment ADD CONSTRAINT AmountPaidRange CHECK (PaymentAmount > 0.0);

ALTER TABLE tblProduct ADD CONSTRAINT fk_ProductWarehouse FOREIGN KEY (Warehouse) REFERENCES tblWarehouse(Warehouse);
ALTER TABLE tblProduct ADD CONSTRAINT UnitPriceRange CHECK (ProductUnitPrice > 0);
ALTER TABLE tblProduct ADD CONSTRAINT UnitsOnHandRange CHECK (ProductUnitsOnHand > 0);
ALTER TABLE tblProduct ADD CONSTRAINT ProductClassRange CHECK (ProductClass in ('HW', 'SG', 'AP', 'TO', 'GS'));

ALTER TABLE tblOrderProduct ADD CONSTRAINT fk_OrderProdProdID FOREIGN KEY (ProductID) REFERENCES tblProduct (ProductID);
ALTER TABLE tblOrderProduct ADD CONSTRAINT fk_OrderProdOrderID FOREIGN KEY (OrderID) REFERENCES tblOrder (OrderID);
ALTER TABLE tblOrderProduct ADD CONSTRAINT QuotedPriceRange CHECK (QuotedPrice > 0.0);
ALTER TABLE tblOrderProduct ADD CONSTRAINT QuantityOrderedRange CHECK (QuantityOrdered > 0);

ALTER TABLE tblSalesRep ADD CONSTRAINT fk_SalesRepManager FOREIGN KEY (ManagerID) REFERENCES tblSalesRep (SalesRepID);
ALTER TABLE tblSalesRep ADD CONSTRAINT TitleRange CHECK (JobTitle in ('Sales Manager', 'Sales Associate', 'Regional Manager'));
ALTER TABLE tblSalesRep ADD CONSTRAINT HomeStateRange CHECK (HomeState >= 'AA' AND HomeState <= 'ZZ');
ALTER TABLE tblSalesRep ADD CONSTRAINT HomeZipCodeRange CHECK (HomeZipCode >= '00000' AND HomeZipCode <= '99999');
ALTER TABLE tblSalesRep ADD CONSTRAINT CommissionRange CHECK (CommissionRate >= 0.05 AND CommissionRate <= 0.10);

ALTER TABLE tblWarehouse ADD CONSTRAINT WarehouseStateRange CHECK (State >= 'AA' AND State <= 'ZZ');
ALTER TABLE tblWarehouse ADD CONSTRAINT WarehouseZipRange CHECK (ZipCode >= '00000' AND ZipCode <= '99999');