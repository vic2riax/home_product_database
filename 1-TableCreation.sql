-- ============================================================================
-- COMPLETE TABLE CREATION SCRIPT FOR HOME PRODUCTS INC.
-- Author: Owen Segel, Victoria Xie, Jesse Busch, Sophia Guild
-- Date: 2026-04-12
-- ============================================================================

-- Create and use the database
CREATE DATABASE IF NOT EXISTS HomeProductsInc;
USE HomeProductsInc;

-- Drop tables if they already exist
DROP TABLE IF EXISTS tblOrderProduct;
DROP TABLE IF EXISTS tblPayment;
DROP TABLE IF EXISTS tblOrder;
DROP TABLE IF EXISTS tblProduct;
DROP TABLE IF EXISTS tblCustomer;
DROP TABLE IF EXISTS tblSalesRep;
DROP TABLE IF EXISTS tblWarehouse;

-- ============================================================================
-- 1. Create Warehouse table
-- ============================================================================
CREATE TABLE tblWarehouse (
    Warehouse            INT              NOT NULL AUTO_INCREMENT,
    Address1             VARCHAR(75)      NOT NUll,
    Address2             VARCHAR(50)      ,
    City                 VARCHAR(30)      NOT NULL,
    State                VARCHAR(2)       NOT NULL,
    ZipCode              VARCHAR(5)       NOT NULL,
    GeneralPhoneNumber   VARCHAR(14)      NOT NULL,
    Supervisor           VARCHAR(100)     NOT NULL,
    SupervisorPhone      VARCHAR(14)      NOT NULL,
    Capacity             INT              NOT NULL,
    NumberOfEmployees    INT              NOT NULL,
    PRIMARY KEY(Warehouse) 
);

-- ============================================================================
-- 2. Create SalesRep table
-- ============================================================================
CREATE TABLE tblSalesRep (
    SalesRepID           INT              NOT NULL AUTO_INCREMENT,
    LastName             VARCHAR(50)      NOT NULL,
    FirstName            VARCHAR(50)      NOT NULL,
    -- MiddleInitial        CHAR(1)          NULL, do I keep this? 'Don E.' is a first name
    BusinessPhone        VARCHAR(14)      NOT NULL,
	CellPhone            VARCHAR(14)      NOT NULL,
    HomePhone            VARCHAR(14)      NOT NUll,
    Fax                  VARCHAR(14)      NOT NULL,
    JobTitle             VARCHAR(50)      NOT NULL,
    HomeStreet           VARCHAR(75)      NOT NULL,
    HomeCity             VARCHAR(30)      NOT NULL,
    HomeState            VARCHAR(2)       NOT NULL,
	HomeZipCode          VARCHAR(5)       NOT NULL,
    CommissionRate       NUMERIC(5, 2)    NOT NULL,
    ManagerID            INT              NOT NULL,
    PRIMARY KEY(SalesRepID)
);

-- ============================================================================
-- 3. Create Customer table
-- ============================================================================
CREATE TABLE tblCustomer (
    CustomerID           INT              NOT NULL AUTO_INCREMENT,
    FirstName            VARCHAR(50)      NOT NULL,
    LastName             VARCHAR(50)      NOT NULL,
    BillingStreet        VARCHAR(75)      NOT NUll,
    BillingCity          VARCHAR(30)      NOT NULL,
    BillingState         VARCHAR(25)       NOT NULL,
    BillingZipCode       VARCHAR(5)       NOT NULL,
    CurrentCreditLimit   NUMERIC(10, 2)   NOT NUll,
    SalesRepID           INT              NOT NULL,
    Company              VARCHAR(50)      NOT NULL,
    CompanyWebsite       VARCHAR(200)     NOT NULL,
    Email                VARCHAR(100)     NOT NULL,
    BusinessPhone        VARCHAR(14)      NOT NUll,
    CellPhone            VARCHAR(14)      NOT NUll,
    JobTitle             VARCHAR(50)      NULL,
    CustomerStatus       VARCHAR(10)      NOT NULL,
    Notes                VARCHAR(200)     NULL,
    PRIMARY KEY(CustomerID)
);

-- ============================================================================
-- 4. Create Product table
-- ============================================================================
CREATE TABLE tblProduct (
    ProductID            VARCHAR(10)      NOT NULL,
    ProductDescription   VARCHAR(100)     NOT NUll,
    ProductUnitPrice     NUMERIC(10, 2)   NOT NUll,
    ProductUnitsOnHand   INT              NOT NULL,
    ProductClass         CHAR(2)          NOT NULL,
    Warehouse            INT              NOT NULL,
    PRIMARY KEY(ProductID)
);

-- ============================================================================
-- 5. Create Order table
-- ============================================================================
CREATE TABLE tblOrder (
    OrderID              INT              NOT NULL AUTO_INCREMENT,
    CustomerID           INT              NOT NULL,
    OrderDate            DATE             NOT NUll,
    OrderShippingDate    DATE             NOT NULL,
    PaymentStatus        VARCHAR(10)      NOT NULL,
    ShippingMethod       VARCHAR(30)      NOT NUll,
    SalesTaxRate         NUMERIC(8, 5)    NOT NULL,
    PRIMARY KEY(OrderID)
);

-- ============================================================================
-- 6. Create Payment table
-- ============================================================================
CREATE TABLE tblPayment (
    PaymentID            INT              NOT NULL AUTO_INCREMENT,
    CustomerID           INT              NOT NULL ,
    OrderID              INT              NOT NULL ,
    PaymentDate          DATE             NULL,
    CardholdersName      VARCHAR(50)      NULL,
    PaymentAmount        NUMERIC(10, 2)   NOT NUll,
    PaymentMethod        VARCHAR(25)      NULL,
    CreditCardNumber     VARCHAR(20)      NULL,
    CreditCardExpirationDate       Date             NULL,
    IsCreditCard         BOOL             NULL,
    PRIMARY KEY(PaymentID)
);

-- ============================================================================
-- 7. Create OrderProduct table
-- ============================================================================
CREATE TABLE tblOrderProduct (
    ProductID            VARCHAR(10)      NOT NULL,
    OrderID              INT              NOT NULL,
    QuantityOrdered      INT              NOT NULL,
    QuotedPrice          NUMERIC(10, 2)   NOT NUll,
    PRIMARY KEY (ProductID, OrderID)
);