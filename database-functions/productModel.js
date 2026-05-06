const db = require("../db");

// INSERTS RECORDS INTO PRODUCT TABLE.
async function insertProduct(productName, productDescription, productUnitPrice, productUnitsOnHand, productClass) {
    return db.query("INSERT INTO tblProduct (ProductName, ProductDescription, ProductUnitPrice, "
        + "ProductUnitsOnHand, ProductClass) VALUES (?, ?, ?, ?, ?)",
        [productName, productDescription, productUnitPrice, productUnitsOnHand, productClass]);
}

// UPDATES EXISTING RECORDS IN PRODUCT TABLE.
async function updateProduct(productID, productName, productDescription, productUnitPrice, productUnitsOnHand, productClass) {
    return db.query("UPDATE tblProduct SET ProductName = ?, ProductDescription = ?, ProductUnitPrice = ?, "
                    + "ProductUnitsOnHand = ?, ProductClass = ? WHERE ProductID = ?", [productName, productDescription, 
                    productUnitPrice, productUnitsOnHand, productClass, productID]);
}

// DELETES EXISTING RECORDS IN PRODUCT TABLE.
async function deleteProduct(productID) {
    return db.query("DELETE FROM tblProduct WHERE ProductID = ?", [productID]);
}

// GETS PRODUCTS FOR THE PRODUCT TABLE OR SEARCH VIEW.
async function searchProducts(searchTerm)
{
	return db.query(
		`SELECT
		    p.ProductID,
		    p.ProductDescription,
		    p.ProductUnitPrice,
		    p.ProductUnitsOnHand,
		    p.ProductClass,
		    p.Warehouse,
		    w.City       AS WarehouseCity,
		    w.State      AS WarehouseState,
		    w.Supervisor AS WarehouseSupervisor
		FROM tblProduct p
		JOIN tblWarehouse w ON p.Warehouse = w.Warehouse
		WHERE
		    p.ProductID             LIKE CONCAT('%', ?, '%')
		    OR p.ProductDescription LIKE CONCAT('%', ?, '%')
		    OR p.ProductClass       LIKE CONCAT('%', ?, '%')
		ORDER BY p.ProductDescription;`,
		[searchTerm, searchTerm, searchTerm]
	);
}

// GETS FULL DETAILS FOR A SINGLE PRODUCT.
async function getProductDetails(productID)
{
	return db.query(
		`WITH OrderedTotals AS (
		    SELECT
		        ProductID,
		        SUM(QuantityOrdered) AS TotalUnitsOrdered
		    FROM tblOrderProduct
		    GROUP BY ProductID
		)
		SELECT
		    p.ProductID,
		    p.ProductDescription,
		    p.ProductUnitPrice,
		    p.ProductUnitsOnHand,
		    p.ProductClass,
		    p.Warehouse,
		    w.Address1           AS WarehouseAddress1,
		    w.Address2           AS WarehouseAddress2,
		    w.City               AS WarehouseCity,
		    w.State              AS WarehouseState,
		    w.ZipCode            AS WarehouseZipCode,
		    w.GeneralPhoneNumber AS WarehousePhone,
		    w.Supervisor         AS WarehouseSupervisor,
		    w.Capacity,
		    w.NumberOfEmployees,
		    COALESCE(ot.TotalUnitsOrdered, 0) AS TotalUnitsOrdered
		FROM tblProduct p
		JOIN tblWarehouse w ON p.Warehouse = w.Warehouse
		LEFT JOIN OrderedTotals ot ON ot.ProductID = p.ProductID
		WHERE p.ProductID = ?;`,
		[productID]
	);
}

// GETS DISTINCT PRODUCT CLASSES FOR A DROP-DOWN.
async function getProductClassOptions()
{
	return db.query(
		`SELECT DISTINCT ProductClass
		FROM tblProduct
		ORDER BY ProductClass;`,
		[]
	);
}

// GETS ONLY PRODUCTS THAT ARE CURRENTLY IN STOCK.
async function getInStockProducts()
{
	return db.query(
		`SELECT
		    ProductID,
		    ProductDescription,
		    ProductUnitPrice,
		    ProductUnitsOnHand,
		    ProductClass
		FROM tblProduct
		WHERE ProductUnitsOnHand > 0
		ORDER BY ProductDescription;`,
		[]
	);
}

// DECREMENTS PRODUCT STOCK WHEN AN ORDER LINE IS ADDED.
async function decrementProductStock(productID, quantityOrdered)
{
	return db.query(
		`UPDATE tblProduct
		SET ProductUnitsOnHand = ProductUnitsOnHand - ?
		WHERE ProductID = ?
		  AND ProductUnitsOnHand >= ?;`,
		[quantityOrdered, productID, quantityOrdered]
	);
}




// EXPORTING FUNCTIONS TO BE USED IN OTHER MODULES.
module.exports = {
    insertProduct,
    updateProduct,
    deleteProduct,
    searchProducts,
    getProductDetails,
    getProductClassOptions,
    getInStockProducts,
    decrementProductStock
};