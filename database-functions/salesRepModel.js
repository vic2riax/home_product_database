const db = require("../db");

// INSERTS RECORDS INTO SALESREP TABLE.
async function insertSalesRep(salesRepID, lastName, firstName, businessPhone, cellPhone, homePhone, fax, jobTitle, homeStreet, 
        homeCity, homeState, homeZipCode, commissionRate, managerID) {
    return db.query("INSERT INTO tblSalesRep ( SalesRepID, LastName, FirstName, BusinessPhone, "
        + "CellPhone, HomePhone, Fax, JobTitle, HomeStreet, HomeCity, HomeState, "
        + "HomeZipCode, CommissionRate, ManagerID)"
        + "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", 
        [salesRepID, lastName, firstName, businessPhone, cellPhone, homePhone, fax, jobTitle, homeStreet, 
        homeCity, homeState, homeZipCode, commissionRate, managerID]);
}

// UPDATES EXISTING RECORDS IN SALESREP TABLE.
async function updateSalesRep(salesRepID, lastName, firstName, businessPhone, cellPhone, homePhone, fax, jobTitle, homeStreet, 
        homeCity, homeState, homeZipCode, commissionRate, managerID) {
    return db.query("UPDATE tblSalesRep SET LastName = ?, FirstName = ?, BusinessPhone = ?, "
                    + "CellPhone = ?, HomePhone = ?, Fax = ?, JobTitle = ?, HomeStreet = ?, "
                    + "HomeCity = ?, HomeState = ?, HomeZipCode = ?, CommissionRate = ?, ManagerID = ? "
                    + "WHERE SalesRepID = ?", [lastName, firstName, businessPhone, cellPhone, homePhone, 
                    fax, jobTitle, homeStreet, homeCity, homeState, homeZipCode, commissionRate, managerID, salesRepID]
    );
}

// DELETES EXISTING RECORDS IN SALESREP TABLE.
async function deleteSalesRep(salesRepID) {
    return db.query("DELETE FROM tblSalesRep WHERE SalesRepID = ?", [salesRepID]);
}

// CHECKS WHETHER A SALES REP ID EXISTS.
async function validateSalesRepID(salesRepID)
{
	return db.query(
		`SELECT COUNT(*) AS IsValid
		FROM tblSalesRep
		WHERE SalesRepID = ?;
		`,
		[salesRepID]
	);
}

// GETS A LIST OF ALL SALES REPS.
async function getAllSalesReps()
{
	return db.query(
		`SELECT
		    sr.SalesRepID,
		    sr.FirstName,
		    sr.LastName,
		    sr.JobTitle,
		    sr.BusinessPhone,
		    sr.CellPhone,
		    sr.HomeCity,
		    sr.HomeState,
		    sr.CommissionRate,
		    sr.ManagerID,
		    CONCAT(m.FirstName, ' ', m.LastName) AS ManagerName
		FROM tblSalesRep sr
		LEFT JOIN tblSalesRep m ON m.SalesRepID = sr.ManagerID
		ORDER BY sr.LastName, sr.FirstName;`,
		[]
	);
}

// GETS FULL DETAILS FOR A SINGLE SALES REP.
async function getSalesRepDetails(salesRepID)
{
	return db.query(
		`WITH CommissionTotals AS (
		    SELECT
		        c.SalesRepID,
		        SUM(op.QuotedPrice * op.QuantityOrdered) AS TotalSales
		    FROM tblCustomer c
		    JOIN tblOrder o  ON o.CustomerID = c.CustomerID
		    JOIN tblOrderProduct op ON op.OrderID   = o.OrderID
		    GROUP BY c.SalesRepID
		)
		SELECT
		    sr.SalesRepID,
		    sr.FirstName,
		    sr.LastName,
		    sr.JobTitle,
		    sr.BusinessPhone,
		    sr.CellPhone,
		    sr.HomePhone,
		    sr.Fax,
		    sr.HomeStreet,
		    sr.HomeCity,
		    sr.HomeState,
		    sr.HomeZipCode,
		    sr.CommissionRate,
		    sr.ManagerID,
		    CONCAT(m.FirstName, ' ', m.LastName)                   AS ManagerName,
		    COUNT(DISTINCT c.CustomerID)                           AS CustomerCount,
		    COALESCE(ct.TotalSales, 0) * sr.CommissionRate / 100  AS TotalCommissionEarned
		FROM tblSalesRep sr
		LEFT JOIN tblSalesRep m ON m.SalesRepID  = sr.ManagerID
		LEFT JOIN tblCustomer c ON c.SalesRepID  = sr.SalesRepID
		LEFT JOIN CommissionTotals ct ON ct.SalesRepID = sr.SalesRepID
		WHERE sr.SalesRepID = ?
		GROUP BY
		    sr.SalesRepID, sr.FirstName, sr.LastName, sr.JobTitle,
		    sr.BusinessPhone, sr.CellPhone, sr.HomePhone, sr.Fax,
		    sr.HomeStreet, sr.HomeCity, sr.HomeState, sr.HomeZipCode,
		    sr.CommissionRate, sr.ManagerID, m.FirstName, m.LastName,
		    ct.TotalSales;`,
		[salesRepID]
	);
}

// GETS SALES REP OPTIONS FOR THE MANAGER DROP-DOWN.
async function getManagerLookupOptions()
{
	return db.query(
		`SELECT
		    SalesRepID,
		    CONCAT(FirstName, ' ', LastName) AS ManagerName,
		    JobTitle
		FROM tblSalesRep
		ORDER BY LastName, FirstName;`,
		[]
	);
}

// EXPORTING FUNCTIONS TO BE USED IN OTHER MODULES.
module.exports = {
    insertSalesRep,
    updateSalesRep,
    deleteSalesRep,
	validateSalesRepID,
    getAllSalesReps,
    getSalesRepDetails,
    getManagerLookupOptions
};