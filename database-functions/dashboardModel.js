const db = require("../db");

// GETS DASHBOARD KPI SUMMARY VALUES.
async function getDashboardKpiSnapshot()
{
	return db.query(
		`SELECT
		    (SELECT COUNT(*)  FROM tblCustomer)                                 AS TotalCustomers,
		    (SELECT COUNT(*)  FROM tblCustomer WHERE CustomerStatus = 'Active') AS ActiveCustomers,
		    (SELECT COUNT(*)  FROM tblOrder)                                    AS TotalOrders,
		    (SELECT COUNT(*)  FROM tblOrder   WHERE PaymentStatus  = 'Unpaid')  AS UnpaidOrders,
		    (SELECT COUNT(*)  FROM tblProduct)                                  AS TotalProducts,
		    (SELECT SUM(ProductUnitsOnHand) FROM tblProduct)                    AS TotalUnitsOnHand,
		    (SELECT COUNT(*)  FROM tblSalesRep)                                 AS TotalSalesReps,
		    (SELECT COALESCE(SUM(PaymentAmount), 0) FROM tblPayment)            AS TotalRevenueCollected;`,
		[]
	);
}

// GETS THE 10 MOST RECENT ORDERS FOR THE DASHBOARD.
async function getRecentOrdersForDashboard()
{
	return db.query(
		`WITH LineTotals AS (
		    SELECT
		        OrderID,
		        SUM(QuotedPrice * QuantityOrdered) AS Subtotal
		    FROM tblOrderProduct
		    GROUP BY OrderID
		)
		SELECT
		    o.OrderID,
		    o.OrderDate,
		    o.PaymentStatus,
		    CONCAT(c.FirstName, ' ', c.LastName)             AS CustomerName,
		    COALESCE(lt.Subtotal, 0) * (1 + o.SalesTaxRate) AS OrderTotal
		FROM tblOrder o
		JOIN tblCustomer c ON o.CustomerID = c.CustomerID
		LEFT JOIN LineTotals lt ON lt.OrderID = o.OrderID
		ORDER BY o.OrderDate DESC
		LIMIT 10;`,
		[]
	);
}

// EXPORTING FUNCTIONS TO BE USED IN OTHER MODULES.
module.exports = {
    getDashboardKpiSnapshot,
    getRecentOrdersForDashboard
};
