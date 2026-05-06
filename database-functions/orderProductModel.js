const db = require("../db");

// INSERTS RECORDS INTO ORDERPRODUCT TABLE.
async function insertOrderProduct(orderID, productID, quantityOrdered, quotedPrice) {
    return db.query("INSERT INTO tblOrderProduct (OrderID, ProductID, QuantityOrdered, QuotedPrice) VALUES (?, ?, ?, ?)", 
        [orderID, productID, quantityOrdered, quotedPrice]
    );
}

// UPDATES EXISTING RECORDS IN ORDERPRODUCT TABLE.
async function updateOrderProduct(orderID, productID, quantityOrdered, quotedPrice) {
    return db.query("UPDATE tblOrderProduct SET OrderId = ?, ProductID = ?, QuantityOrdered = ?, QuotedPrice = ? "
                    + "WHERE OrderID = ? AND ProductID = ?", [orderID, productID, quantityOrdered, quotedPrice, orderID, productID]
    );
}

// DELETES EXISTING RECORDS IN ORDERPRODUCT TABLE.
async function deleteOrderProduct(orderID, productID) {
    return db.query("DELETE FROM tblOrderProduct WHERE OrderID = ? AND ProductID = ?", [orderID, productID]);
}

// GETS ALL PRODUCTS INCLUDED IN A SPECIFIC ORDER.
async function getOrderProducts(orderID)
{
	return db.query(
		`SELECT
		    op.ProductID,
		    p.ProductDescription,
		    p.ProductClass,
		    op.QuantityOrdered,
		    p.ProductUnitPrice                        AS ListPrice,
		    op.QuotedPrice,
		    p.ProductUnitPrice - op.QuotedPrice       AS UnitDiscount,
		    op.QuotedPrice       * op.QuantityOrdered AS LineTotal,
		    p.ProductUnitPrice   * op.QuantityOrdered AS ListLineTotal
		FROM tblOrderProduct op
		JOIN tblProduct p ON op.ProductID = p.ProductID
		WHERE op.OrderID = ?
		ORDER BY p.ProductDescription;
		`,
		[orderID]
	);
}

// EXPORTING FUNCTIONS TO BE USED IN OTHER MODULES.
module.exports = {
    insertOrderProduct,
    updateOrderProduct,
    deleteOrderProduct,
    getOrderProducts
};