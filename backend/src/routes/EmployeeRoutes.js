import express from "express";

import {authenticate} from "../middleware/authenticate.js"
import {authorize} from "../middleware/authorize.js"

import {
  getEmployees,
  getEmployeeByEmail,
  getEmployeeByFirstName,
  searchEmployees,
  getEmployeesBySalary,
  getEmployeesByTestQuery,
  createEmployee,
  updateEmployee,
  deleteEmployee
} from "../controllers/EmployeeController.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.redirect("/home")
});

router.get("/employees", authenticate, getEmployees);
router.get("/employees/email/:email", authenticate, getEmployeeByEmail);
router.get("/employees/firstname/:name", authenticate, getEmployeeByFirstName);
router.get("/employees/search", authenticate, searchEmployees);
router.get("/employees/salary",authenticate, getEmployeesBySalary);
router.get("/employees/test", authenticate, getEmployeesByTestQuery);

router.post(
  "/employees/create", 
  authenticate, 
  authorize("admin", "manager"),
  createEmployee
);

router.patch(
  "/employees/edit/:email", 
  authenticate, 
  authorize("admin", "manager"),
  updateEmployee
);

router.delete(
  "/employees/delete/:email", 
  authenticate, 
  authorize("admin"),
  deleteEmployee
);

export default router;

