const db = require("../db");

// INSERTS RECORDS INTO CUSTOMER TABLE.
async function insertCustomer(lastName, firstName, billingStreet, billingCity, billingState, billingZipCode, currentCreditLimit,
        salesRepID, company, companyWebsite, email, businessPhone, cellPhone, jobTitle, customerStatus, notes) {
    return db.query("INSERT INTO tblCustomer (LastName, FirstName, BillingStreet, BillingCity, "
 	 + "BillingState, BillingZipCode, CurrentCreditLimit, SalesRepID, Company, CompanyWebsite, "
 	 + "Email, BusinessPhone, CellPhone, JobTitle, CustomerStatus, Notes) "
 	 + "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
  	[lastName, firstName, billingStreet, billingCity, billingState, billingZipCode, currentCreditLimit,
   	salesRepID, company, companyWebsite, email, businessPhone, cellPhone, jobTitle, customerStatus, notes]
	);
}

// UPDATES EXISTING RECORDS IN CUSTOMER TABLE.
async function updateCustomer(customerID, lastName, firstName, billingStreet, billingCity, billingState, billingZipCode, currentCreditLimit,
        salesRepID, company, companyWebsite, email, businessPhone, cellPhone, jobTitle, customerStatus, notes) {
    return db.query("UPDATE tblCustomer SET LastName = ?, FirstName = ?, BillingStreet = ?, BillingCity = ?, "
                    + "BillingState = ?, BillingZipCode = ?, CurrentCreditLimit = ?, SalesRepID = ?, Company = ?, "
                    + "CompanyWebsite = ?, Email = ?, BusinessPhone = ?, CellPhone = ?, JobTitle = ?, CustomerStatus = ?, Notes = ? "
                    + "WHERE CustomerID = ?", [lastName, firstName, billingStreet, billingCity, billingState, billingZipCode,
                        currentCreditLimit, salesRepID, company, companyWebsite, email, businessPhone, cellPhone, jobTitle,
                        customerStatus, notes, customerID]
    );
}

// SEARCHES FOR CUSTOMERS FOR THE CUSTOMER LIST VIEW.
async function searchCustomers(firstName, lastName, companyName, email)
{
	return db.query(
		`
		WITH OrderTotals AS (
		    SELECT
		        o.CustomerID,
		        SUM(op.QuotedPrice * op.QuantityOrdered) AS LifetimeOrderTotal
		    FROM tblOrder o
		    JOIN tblOrderProduct op ON o.OrderID = op.OrderID
		    GROUP BY o.CustomerID
		),
		PaymentTotals AS (
		    SELECT
		        CustomerID,
		        SUM(PaymentAmount) AS TotalPaymentsMade
		    FROM tblPayment
		    GROUP BY CustomerID
		)
		SELECT
		    c.CustomerID,
		    c.LastName,
		    c.FirstName,
		    c.BillingStreet,
		    c.BillingCity,
		    c.BillingState,
		    c.BillingZipCode,
		    c.CurrentCreditLimit,
		    c.SalesRepID,
		    c.Company,
		    c.CompanyWebsite,
		    c.Email,
		    c.BusinessPhone,
		    c.CellPhone,
		    c.JobTitle,
		    c.CustomerStatus,
		    c.Notes,
		    COALESCE(ot.LifetimeOrderTotal, 0) AS LifetimeOrderTotal,
		    c.CurrentCreditLimit
		        - COALESCE(ot.LifetimeOrderTotal, 0)
		        + COALESCE(pt.TotalPaymentsMade, 0) AS RemainingCreditBalance,
		    CONCAT(sr.FirstName, ' ', sr.LastName) AS SalesRepName
		FROM tblCustomer c
		JOIN tblSalesRep sr ON c.SalesRepID = sr.SalesRepID
		LEFT JOIN OrderTotals ot ON ot.CustomerID = c.CustomerID
		LEFT JOIN PaymentTotals pt ON pt.CustomerID = c.CustomerID
		WHERE
		    c.FirstName LIKE CONCAT('%', ?, '%')
		    OR c.LastName LIKE CONCAT('%', ?, '%')
		    OR c.Company LIKE CONCAT('%', ?, '%')
		    OR c.Email LIKE CONCAT('%', ?, '%')
		ORDER BY c.LastName, c.FirstName;
		`,
		[firstName, lastName, companyName, email]
	);
}

// GETS FULL CUSTOMER DETAILS WITH CREDIT AND PAYMENT TOTALS.
async function getCustomerDetails(customerID)
{
	return db.query(
		`
		WITH OrderTotals AS (
		    SELECT
		        o.CustomerID,
		        SUM(op.QuotedPrice * op.QuantityOrdered) AS LifetimeOrderTotal
		    FROM tblOrder o
		    JOIN tblOrderProduct op ON o.OrderID = op.OrderID
		    GROUP BY o.CustomerID
		),
		PaymentTotals AS (
		    SELECT
		        CustomerID,
		        SUM(PaymentAmount) AS TotalPaymentsMade
		    FROM tblPayment
		    GROUP BY CustomerID
		)
		SELECT
		    c.CustomerID,
		    c.FirstName,
		    c.LastName,
		    c.Company,
		    c.CompanyWebsite,
		    c.Email,
		    c.BusinessPhone,
		    c.CellPhone,
		    c.JobTitle,
		    c.BillingStreet,
		    c.BillingCity,
		    c.BillingState,
		    c.BillingZipCode,
		    c.CustomerStatus,
		    c.Notes,
		    c.CurrentCreditLimit,
		    COALESCE(ot.LifetimeOrderTotal,  0)                                          AS LifetimeOrderTotal,
		    COALESCE(pt.TotalPaymentsMade,   0)                                          AS TotalPaymentsMade,
		    c.CurrentCreditLimit
		        - COALESCE(ot.LifetimeOrderTotal, 0)
		        + COALESCE(pt.TotalPaymentsMade,  0)                                     AS RemainingCreditBalance,
		    sr.SalesRepID,
		    CONCAT(sr.FirstName, ' ', sr.LastName)                                       AS SalesRepName,
		    sr.BusinessPhone AS SalesRepBusinessPhone,
		    sr.CellPhone     AS SalesRepCellPhone
		FROM tblCustomer c
		JOIN tblSalesRep sr ON c.SalesRepID = sr.SalesRepID
		LEFT JOIN OrderTotals ot ON ot.CustomerID = c.CustomerID
		LEFT JOIN PaymentTotals pt ON pt.CustomerID = c.CustomerID
		WHERE c.CustomerID = ?;`,
		[customerID]
	);
}

// EXPORTING FUNCTIONS TO BE USED IN OTHER MODULES
module.exports = {
    insertCustomer,
    updateCustomer,
    searchCustomers,
    getCustomerDetails
};