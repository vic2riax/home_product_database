const db = require("../db");

// INSERTS RECORDS INTO WAREHOUSE TABLE.
async function insertWarehouse(address1, address2, city, state, zipCode, generalPhoneNumber, supervisor, supervisorPhone, capacity, numberOfEmployees) {
    return db.query("INSERT INTO tblWarehouse (Address1, Address2, City, State, ZipCode, "
    + "GeneralPhoneNumber, Supervisor, SupervisorPhone, "
    + "Capacity, NumberOfEmployees) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [address1, address2, city, state, zipCode, generalPhoneNumber, supervisor, supervisorPhone, capacity, numberOfEmployees]);
}

// UPDATES EXISTING RECORDS IN WAREHOUSE TABLE.
async function updateWarehouse(warehouse, address1, address2, city, state, zipCode, generalPhoneNumber, supervisor, supervisorPhone, capacity, numberOfEmployees) {
    return db.query("UPDATE tblWarehouse SET Address1 = ?, Address2 = ?, City = ?, State = ?, ZipCode = ?, "
  					+ "GeneralPhoneNumber = ?, Supervisor = ?, SupervisorPhone = ?, Capacity = ?, NumberOfEmployees = ? "
  					+ "WHERE Warehouse = ?",
  					[address1, address2, city, state, zipCode, generalPhoneNumber, supervisor,
   					supervisorPhone, capacity, numberOfEmployees, warehouse]
	);
}

// DELETES EXISTING RECORDS IN WAREHOUSE TABLE.
async function deleteWarehouse(warehouse) {
    return db.query("DELETE FROM tblWarehouse WHERE Warehouse = ?", [warehouse]);
}

// GETS WAREHOUSE OPTIONS FOR THE PRODUCT FORM.
async function getWarehouseLookupOptions()
{
	return db.query(
		`SELECT
		    Warehouse,
		    CONCAT(City, ', ', State, ' — ', Address1) AS WarehouseLabel,
		    Capacity,
		    NumberOfEmployees
		FROM tblWarehouse
		ORDER BY City;`,
		[]
	);
}

// GETS A LIST OF ALL WAREHOUSES.
async function getAllWarehouses()
{
	return db.query(
		`SELECT
		    Warehouse,
		    Address1,
		    Address2,
		    City,
		    State,
		    ZipCode,
		    GeneralPhoneNumber,
		    Supervisor,
		    SupervisorPhone,
		    Capacity,
		    NumberOfEmployees
		FROM tblWarehouse
		ORDER BY City, State;`,
		[]
	);
}

// GETS FULL DETAILS FOR A SINGLE WAREHOUSE.
async function getWarehouseDetails(warehouseID)
{
	return db.query(
		`SELECT
		    w.Warehouse,
		    w.Address1,
		    w.Address2,
		    w.City,
		    w.State,
		    w.ZipCode,
		    w.GeneralPhoneNumber,
		    w.Supervisor,
		    w.SupervisorPhone,
		    w.Capacity,
		    w.NumberOfEmployees,
		    COUNT(p.ProductID)        AS ProductCount,
		    SUM(p.ProductUnitsOnHand) AS TotalUnitsStored
		FROM tblWarehouse w
		LEFT JOIN tblProduct p ON p.Warehouse = w.Warehouse
		WHERE w.Warehouse = ?
		GROUP BY
		    w.Warehouse, w.Address1, w.Address2, w.City, w.State,
		    w.ZipCode, w.GeneralPhoneNumber, w.Supervisor,
		    w.SupervisorPhone, w.Capacity, w.NumberOfEmployees;`,
		[warehouseID]
	);
}

// EXPORTING FUNCTIONS TO BE USED IN OTHER MODULES
module.exports = {
    insertWarehouse,
    updateWarehouse,
    deleteWarehouse,
    getWarehouseLookupOptions,
    getAllWarehouses,
    getWarehouseDetails
};