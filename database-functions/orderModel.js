const db = require("../db");

// INSERTS RECORDS INTO ORDER TABLE.
async function insertOrder(orderID, customerID, orderDate, orderShippingDate, paymentStatus, shippingMethod, salesTaxRate) {
    return db.query("INSERT INTO tblOrder (OrderID, CustomerID, OrderDate, OrderShippingDate, PaymentStatus, ShippingMethod, SalesTaxRate) "
 	+ "VALUES (?, ?, ?, ?, ?, ?, ?)",
  	[orderID, customerID, orderDate, orderShippingDate, paymentStatus, shippingMethod, salesTaxRate]
	);
}

// UPDATES EXISTING RECORDS IN ORDER TABLE.
async function updateOrder(orderID, customerID, orderDate, orderShippingDate, paymentStatus, shippingMethod, salesTaxRate) {
    return db.query("UPDATE tblOrder SET CustomerID = ?, OrderDate = ?, OrderShippingDate = ?, PaymentStatus = ?, "
  					+ "ShippingMethod = ?, SalesTaxRate = ? WHERE OrderID = ?",
  					[customerID, orderDate, orderShippingDate, paymentStatus, shippingMethod, salesTaxRate, orderID]
	);
}

// DELETES EXISTING RECORDS IN ORDER TABLE.
async function deleteOrder(orderID) {
    return db.query("DELETE FROM tblOrder WHERE OrderID = ?", [orderID]);
}

// GETS ORDER HISTORY FOR A SPECIFIC CUSTOMER.
async function getCustomerOrders(customerID)
{
	return db.query(
		`WITH LineTotals AS (
		    SELECT
		        OrderID,
		        SUM(QuotedPrice * QuantityOrdered) AS Subtotal
		    FROM tblOrderProduct
		    GROUP BY OrderID
		),
		PaymentTotals AS (
		    SELECT
		        OrderID,
		        SUM(PaymentAmount) AS TotalPaid
		    FROM tblPayment
		    GROUP BY OrderID
		)
		SELECT
		    o.OrderID,
		    o.OrderDate,
		    o.OrderShippingDate,
		    o.ShippingMethod,
		    o.PaymentStatus,
		    o.SalesTaxRate,
		    COALESCE(lt.Subtotal, 0)                       AS OrderSubtotal,
		    COALESCE(lt.Subtotal, 0) * o.SalesTaxRate      AS TaxAmount,
		    COALESCE(lt.Subtotal, 0) * (1 + o.SalesTaxRate) AS OrderTotal,
		    COALESCE(pt.TotalPaid, 0)                      AS TotalPaid,
		    COALESCE(lt.Subtotal, 0) * (1 + o.SalesTaxRate)
		        - COALESCE(pt.TotalPaid, 0)                AS BalanceDue
		FROM tblOrder o
		LEFT JOIN LineTotals lt ON lt.OrderID = o.OrderID
		LEFT JOIN PaymentTotals pt ON pt.OrderID = o.OrderID
		WHERE o.CustomerID = ?
		ORDER BY o.OrderDate DESC;
		`,
		[customerID]
	);
}

// GETS A SUMMARY LIST OF ALL ORDERS.
async function getAllOrders()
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
		    o.ShippingMethod,
		    CONCAT(c.FirstName, ' ', c.LastName)              AS CustomerName,
		    c.Company,
		    COALESCE(lt.Subtotal, 0)                          AS OrderSubtotal,
		    COALESCE(lt.Subtotal, 0) * o.SalesTaxRate         AS TaxAmount,
		    COALESCE(lt.Subtotal, 0) * (1 + o.SalesTaxRate)   AS OrderTotal
		FROM tblOrder o
		JOIN tblCustomer c ON o.CustomerID = c.CustomerID
		LEFT JOIN LineTotals lt ON lt.OrderID = o.OrderID
		ORDER BY o.OrderDate DESC;
		`,
		[]
	);
}

// GETS FULL DETAILS FOR A SPECIFIC ORDER.
async function getOrderDetails(orderID)
{
	return db.query(
		`WITH LineTotals AS (
		    SELECT
		        op.OrderID,
		        SUM(op.QuotedPrice     * op.QuantityOrdered) AS QuotedSubtotal,
		        SUM(p.ProductUnitPrice * op.QuantityOrdered) AS ListSubtotal
		    FROM tblOrderProduct op
		    JOIN tblProduct p  ON op.ProductID = p.ProductID
		    GROUP BY op.OrderID
		),
		PaymentTotals AS (
		    SELECT
		        OrderID,
		        SUM(PaymentAmount) AS TotalPaid
		    FROM tblPayment
		    GROUP BY OrderID
		)
		SELECT
		    o.OrderID,
		    o.OrderDate,
		    o.OrderShippingDate,
		    o.ShippingMethod,
		    o.PaymentStatus,
		    o.SalesTaxRate,
		    c.CustomerID,
		    CONCAT(c.FirstName, ' ', c.LastName)                        AS CustomerName,
		    c.Company,
		    c.Email,
		    c.BusinessPhone,
		    COALESCE(lt.QuotedSubtotal, 0)                              AS OrderSubtotal,
		    COALESCE(lt.QuotedSubtotal, 0) * o.SalesTaxRate             AS TaxAmount,
		    COALESCE(lt.QuotedSubtotal, 0) * (1 + o.SalesTaxRate)       AS OrderTotal,
		    COALESCE(lt.ListSubtotal,   0)
		        - COALESCE(lt.QuotedSubtotal, 0)                        AS TotalDiscount,
		    COALESCE(pt.TotalPaid, 0)                                   AS TotalPaid,
		    COALESCE(lt.QuotedSubtotal, 0) * (1 + o.SalesTaxRate)
		        - COALESCE(pt.TotalPaid, 0)                             AS BalanceDue
		FROM tblOrder o
		JOIN tblCustomer c ON o.CustomerID  = c.CustomerID
		LEFT JOIN LineTotals lt ON lt.OrderID = o.OrderID
		LEFT JOIN PaymentTotals pt ON pt.OrderID = o.OrderID
		WHERE o.OrderID = ?;
		`,
		[orderID]
	);
}

// GETS ALL ACTIVE CUSTOMERS FOR ORDER ENTRY.
async function getActiveCustomers()
{
	return db.query(
		`SELECT
		    CustomerID,
		    CONCAT(FirstName, ' ', LastName) AS CustomerName,
		    Company,
		    CustomerStatus
		FROM tblCustomer
		WHERE CustomerStatus = 'Active'
		ORDER BY LastName, FirstName;
		`,
		[]
	);
}

// GETS ORDER TOTALS, TAX, AND DISCOUNT VALUES.
async function getOrderTotals(orderID)
{
	return db.query(
		`WITH LineTotals AS (
		    SELECT
		        op.OrderID,
		        SUM(op.QuotedPrice     * op.QuantityOrdered) AS QuotedSubtotal,
		        SUM(p.ProductUnitPrice * op.QuantityOrdered) AS ListSubtotal
		    FROM tblOrderProduct op
		    JOIN tblProduct p ON op.ProductID = p.ProductID
		    GROUP BY op.OrderID
		)
		SELECT
		    lt.QuotedSubtotal                         AS OrderSubtotal,
		    lt.QuotedSubtotal * o.SalesTaxRate        AS TaxAmount,
		    lt.QuotedSubtotal * (1 + o.SalesTaxRate)  AS OrderTotal,
		    lt.ListSubtotal   - lt.QuotedSubtotal     AS TotalDiscount
		FROM LineTotals lt
		JOIN tblOrder o ON o.OrderID = lt.OrderID
		WHERE lt.OrderID = ?;
		`,
		[orderID]
	);
}

// GETS ALL UNPAID OR PARTIALLY PAID ORDERS FOR A CUSTOMER.
async function getCustomerOutstandingOrders(customerID)
{
	return db.query(
		`WITH LineTotals AS (
		    SELECT
		        OrderID,
		        SUM(QuotedPrice * QuantityOrdered) AS Subtotal
		    FROM tblOrderProduct
		    GROUP BY OrderID
		),
		PaymentTotals AS (
		    SELECT
		        OrderID,
		        SUM(PaymentAmount) AS TotalPaid
		    FROM tblPayment
		    GROUP BY OrderID
		)
		SELECT
		    o.OrderID,
		    o.OrderDate,
		    o.PaymentStatus,
		    COALESCE(lt.Subtotal, 0) * (1 + o.SalesTaxRate)      AS OrderTotal,
		    COALESCE(pt.TotalPaid, 0)                             AS TotalPaid,
		    COALESCE(lt.Subtotal, 0) * (1 + o.SalesTaxRate)
		        - COALESCE(pt.TotalPaid, 0)                       AS BalanceDue
		FROM tblOrder o
		LEFT JOIN LineTotals lt ON lt.OrderID = o.OrderID
		LEFT JOIN PaymentTotals pt ON pt.OrderID = o.OrderID
		WHERE o.CustomerID = ?
		HAVING BalanceDue > 0
		ORDER BY o.OrderDate;
		`,
		[customerID]
	);
}

// GETS THE REMAINING BALANCE DUE FOR A SPECIFIC ORDER.
async function getOrderBalanceDue(orderID)
{
	return db.query(
		`WITH LineTotals AS (
		    SELECT
		        OrderID,
		        SUM(QuotedPrice * QuantityOrdered) AS Subtotal
		    FROM tblOrderProduct
		    GROUP BY OrderID
		),
		PaymentTotals AS (
		    SELECT
		        OrderID,
		        SUM(PaymentAmount) AS TotalPaid
		    FROM tblPayment
		    GROUP BY OrderID
		)
		SELECT
		    COALESCE(lt.Subtotal, 0) * (1 + o.SalesTaxRate)
		        - COALESCE(pt.TotalPaid, 0) AS BalanceDue
		FROM tblOrder o
		LEFT JOIN LineTotals lt ON lt.OrderID = o.OrderID
		LEFT JOIN PaymentTotals pt ON pt.OrderID = o.OrderID
		WHERE o.OrderID = ?;
		`,
		[orderID]
	);
}

// UPDATES ORDER PAYMENT STATUS AFTER A PAYMENT IS RECORDED.
async function updateOrderPaymentStatusAfterPayment(orderID)
{
	return db.query(
		`WITH LineTotals AS (
		    SELECT
		        OrderID,
		        SUM(QuotedPrice * QuantityOrdered) AS Subtotal
		    FROM tblOrderProduct
		    GROUP BY OrderID
		),
		PaymentTotals AS (
		    SELECT
		        OrderID,
		        SUM(PaymentAmount) AS TotalPaid
		    FROM tblPayment
		    GROUP BY OrderID
		),
		BalanceCheck AS (
		    SELECT
		        o.OrderID,
		        COALESCE(lt.Subtotal, 0) * (1 + o.SalesTaxRate)
		            - COALESCE(pt.TotalPaid, 0) AS BalanceDue
		    FROM tblOrder o
		    LEFT JOIN LineTotals lt ON lt.OrderID = o.OrderID
		    LEFT JOIN PaymentTotals pt ON pt.OrderID = o.OrderID
		    WHERE o.OrderID = ?
		)
		UPDATE tblOrder o
		JOIN BalanceCheck bc ON bc.OrderID = o.OrderID
		SET o.PaymentStatus = CASE WHEN bc.BalanceDue <= 0 THEN 'Paid' ELSE 'Partial' END
		WHERE o.OrderID = ?;`,
		[orderID, orderID]
	);
}

// EXPORTING FUNCTIONS TO BE USED IN OTHER MODULES
module.exports = {
    insertOrder,
    updateOrder,
    deleteOrder,
    getCustomerOrders,
    getAllOrders,
    getOrderDetails,
    getOrderTotals,
    getCustomerOutstandingOrders,
    getOrderBalanceDue,
    updateOrderPaymentStatusAfterPayment
};