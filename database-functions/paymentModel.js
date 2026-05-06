const db = require("../db");

// INSERTS RECORDS INTO PAYMENT TABLE.
async function insertPayment(paymentID, customerID, orderID, paymentDate, cardholdersName, paymentAmount, 
    paymentMethod, creditCardNumber, creditCardExpirationDate, isCreditCard) {
    return db.query("INSERT INTO tblPayment (PaymentID, CustomerID, OrderID, PaymentDate, CardholdersName, PaymentAmount, "
  					+ "PaymentMethod, CreditCardNumber, CreditCardExpirationDate, IsCreditCard) "
  					+ "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
  					[paymentID, customerID, orderID, paymentDate, cardholdersName, paymentAmount,
   					paymentMethod, creditCardNumber, creditCardExpirationDate, isCreditCard]
	);
}

// UPDATES EXISTING RECORDS IN PAYMENT TABLE.
async function updatePayment(paymentID, customerID, orderID, paymentDate, cardholdersName, paymentAmount, 
    paymentMethod, creditCardNumber, creditCardExpirationDate, isCreditCard) {
    return db.query("UPDATE tblPayment SET CustomerID = ?, OrderID = ?, PaymentDate = ?, CardholdersName = ?,"
                    + "PaymentAmount = ?, PaymentMethod = ?, CreditCardNumber = ?, CreditCardExpirationDate = ?,"
                    + "IsCreditCard = ? WHERE PaymentID = ?", [customerID, orderID, paymentDate, cardholdersName, paymentAmount, 
                    paymentMethod, creditCardNumber, creditCardExpirationDate, isCreditCard, paymentID]
    );
}

// DELETES EXISTING RECORDS IN PAYMENT TABLE.
async function deletePayment(paymentID) {
    return db.query("DELETE FROM tblPayment WHERE PaymentID = ?", [paymentID]);
}

// GETS PAYMENT HISTORY FOR A SPECIFIC CUSTOMER.
async function getCustomerPayments(customerID)
{
	return db.query(
		`SELECT
		    p.PaymentID,
		    p.OrderID,
		    p.PaymentDate,
		    p.PaymentAmount,
		    p.PaymentMethod,
		    p.CardholdersName,
		    CASE
		        WHEN p.CreditCardNumber IS NOT NULL
		        THEN CONCAT('****-****-****-', RIGHT(p.CreditCardNumber, 4))
		        ELSE NULL
		    END AS MaskedCardNumber
		FROM tblPayment p
		WHERE p.CustomerID = ?
		ORDER BY p.PaymentDate DESC;`,
		[customerID]
	);
}

// GETS PAYMENT RECORDS FOR A SPECIFIC ORDER.
async function getOrderPayments(orderID)
{
	return db.query(
		`SELECT
		    p.PaymentID,
		    p.PaymentDate,
		    p.PaymentAmount,
		    p.PaymentMethod,
		    p.CardholdersName,
		    CASE
		        WHEN p.CreditCardNumber IS NOT NULL
		        THEN CONCAT('****-****-****-', RIGHT(p.CreditCardNumber, 4))
		        ELSE NULL
		    END AS MaskedCardNumber
		FROM tblPayment p
		WHERE p.OrderID = ?
		ORDER BY p.PaymentDate;
		`,
		[orderID]
	);
}

// EXPORTING FUNCTIONS TO BE USED IN OTHER MODULES.
module.exports = {
    insertPayment,
    updatePayment,
    deletePayment,
    getCustomerPayments,
    getOrderPayments
};