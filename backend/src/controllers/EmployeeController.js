import Employee from "../models/Employee.js";

export const home = (req, res) => {
  res.redirect("/employees");
};

// TODO - get all employees
//test URL - http://localhost:9000/employees
export const getEmployees = async (req, res) => {
  try {
    
    //get all employees from db
    //const employees = await Employee.find( {} ); //No filter, get all records

    //sort the employees 
    //asc, desc, ascending, descending, 1, -1
  
    //const employees = await Employee.find( {} ).sort( {'firstname' : -1 })

    //get all employees and sort by first name descending, only displayinf firstname, lastname, and salary
    const employees = await Employee
      .find( {} )
      .select("firstname lastname email salary")
      .sort( {'firstname' : -1 })
    
    if (!employees){
      return res.status(403).json({message: "No employee records found"});
    }

    res.status(200).json({message: `${employees.length} Employee records fetched`, data: employees});
  } catch (err) {
    res.status(500).send(err);
  }
};

// TODO - get employee by email
//test URL - http://localhost:9000/employee?email=j@d.com
export const getEmployeeByEmail = async (req, res) => {
  try {

    if (!req.params.email){
      return res.status(400).json({
        status : false,
        message: "Email query parameter is required"
      })
    }

    console.log(`looking for employee with email id : ${req.params.email}`)

    const employees = await Employee
    .find( {email: req.params.email} )
    .select("firstname lastname email salary")


    //.findOne Returns one object, the first one that matches
    // const employees = await Employee
    // .findOne( {firstname: req.params.firstname} )
    // .select("firstname lastname email")

    if (!employees){
      res.status(403).json( {message: "No employee records found for given email address"})
    }
    
    res.status(200).json({
      message: `${employees.length} employees records fetched`, 
      data: employees
    });

  } catch (err) {
    return res.status(500).json({ status: false, message: "Server error", error: err.message });
  }
};

// TODO - search by first name - PATH Parameter
//test URL - http://localhost:9000/employees/firstname/jane
export const getEmployeeByFirstName = async (req, res) => {
  try {
    if (!req.params.name) {
      return res.status(400).json({
        status: false,
        message: "First name parameter is required",
      });
    }

    const name = req.params.name;

    const employees = await Employee.getEmployeeByFirstname(name);

    if (!employees) {
      return res.status(403).json({
        message: "No employee records found for given email address",
      });
    }

    return res.status(200).json({
      message: `${employees.length} employees records fetched`,
      data: employees,
    });
  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "Server error",
      error: err.message,
    });
  }
};

// TODO - search by first name or last name - QUERY Parameter
//test URL - http://localhost:9000/employees/search?firstname=jane&lastname=doe
export const searchEmployees = async (req, res) => {
    if (!req.query.firstname && !req.query.lastname) {
      return res.status(400).json({
        status: false,
        message: "At least one of the firstname or lastname must be provided",
      });
    }

    console.log("search query : ", req.query);
    const fname = req.query.firstname;
    const lname = req.query.lastname;
    
    const employees = await Employee.find({
      $or: [
        ...(req.query.firstname) ? [ { firstname : new RegExp(fname, 'i') } ] : [],
        ...(req.query.lastname) ? [ { lastname : new RegExp(lname, 'i') } ] : [],
      ]
    })

    if (!employees){
      res.status(403).json( {message: "No employee records found for firstname and lastname"})
    }
    
    res.status(200).json({
      message: `${employees.length} employees records fetched`, 
      data: employees
    });
  }

// TODO - get employees by salary
//test URL - http://localhost:9000/employees/salary?value=9900
export const getEmployeesBySalary = async (req, res) => {
  try {
    if (Object.keys(req.query).length !== 1) {
      return res.status(400).json({
        status: false,
        message: "Insufficient query parameter",
      });
    } else {
      console.log("search query : ", req.query);

      const amount = Number(req.query.value);

      if (isNaN(amount)) {
        return res.status(400).json({
          status: false,
          message: "Salary value must be numeric",
        });
      }

// const employees = await Employee
//       .find()
//       .bySalaryGreaterThan(amount)
//       .select("firstname lastname salary")
      
      // const employees = await Employee
      // .find( { salary: {$gte : amount }})
      // .select("firstname lastname salary")

  const employees = await Employee
      .find()
      .where("salary").gte(amount)
      .select("firstname lastname salary")

      if (!employees){
        res.status(403).json( {message: "No employee records found for given email address"})
      }
      
      res.status(200).json({
        message: `${employees.length} employees records fetched`, 
        data: employees
      });
    }
  } catch (err) {
    return res.status(500).json({ status: false, message: "Server error", error: err.message });
  }
};

//Some more test queries
//test URL - http://localhost:9000/employees/test
export const getEmployeesByTestQuery = async (req, res) => {
  try {
        
    const employees = await Employee.find({})
    .where("salary")
    .gte(3000)
    .lte(5000)
    // .where("firstname")
    // .in( ["Molly", "Camilla", "Jigisha"] )
    .limit(7)
    .sort("-salary") // - in front of salary for reverse
    .select("firstname lastname email salary")

    if (!employees){
      res.status(403).json( {message: "No employee records found for firstname and lastname"})
    }
    
    res.status(200).json({
      message: `${employees.length} employees records fetched`, 
      data: employees
    });

  } catch (err) {
    return res.status(500).json({ status: false, message: "Server error", error: err.message });
  }
};

// TODO - create new record
/*
      //Sample Input as JSON
      //application/json as Body

      {
        "firstname":"John",
        "lastname":"Doe",
        "email":"j@d.com",
        "gender":"Male",
        "city":"Toronto",
        "designation":"Senior Software Engineer",
        "salary": 10000.50
      }

  */
//test URL - http://localhost:9000/employees/create
export const createEmployee = async (req, res) => {
  try {
    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        status: false,
        message: "Request body cannot be empty",
      });
    }

    console.log("trying to save new employee to the collection : ", req.body);

    const employee = new Employee(req.body);
    const savedEmployee = await employee.save();
    
    return res.status(200).json(
      {
        message: "Employee created successfully", 
        data: savedEmployee
      });

  } catch (err) {
    
    //check for mongoose validators
    if (err?.name === "ValidationError" ){

      // map entire errors array to extract messages
      const validationErrors = Object.values(err.errors).map( (e) => e.message)

      // to access only firstname error
      // const firstnameErrorMsg = err.errors?.firstname?.message

      return res.status(400).json({
        status: false, 
        message: "Mongoose data validation failed", 
        error: validationErrors 
      })
    }

    if(err?.code === 11000) {
        return res.status(400).json({ 
        status: false, 
        message: "Employee with this email already exists", 
        error: err.message });
    }
    return res.status(500).json({ status: false, message: "Server error", error: err.message });
  }
};

// TODO - update record
//test URL example - http://localhost:9000/employees/edit/j@d.com
export const updateEmployee = async (req, res) => {
  try {
    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        status: false,
        message: "Request body cannot be empty",
      });
    }
    console.log("updated record doc - ", req.body);

    const email = req.params.email;

    if (email) {
      const updatedDoc = req.body;

      const employees = await Employee.findOneAndUpdate(
        { email: req.params.email },
        updatedDoc,
        { 
          new: true, 
          runValidators: true 
        }
      );

      if (!employees) {
        return res.status(403).json({
          message: `Could not update document for employee with email ${email}`,
        });
      }

      return res.status(200).json({
        message: `Employee document with email ${email} updated successfully`,
        data: employees,
      });
    } else {
      return res
        .status(400)
        .json({ status: false, message: "No employee found with given email" });
    }
  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "Server error",
      error: err.message,
    });
  }
};

// TODO - delete record by email
//test URL example - http://localhost:9000/employees/delete/j@d.com
export const deleteEmployee = async (req, res) => {
  try {
    const email = req.params.email;

    if (email) {

      const employees = await Employee.findOneAndDelete({ email: email });

      if (!employees) {
        return res.status(403)
          .json({message: `Could not delete document for employee with email ${email}`,});
      }

      return res.status(200).json({
        message: `Employee document with email ${email} deleted successfully`,
        data: employees,
      });
    } else {
      return res
        .status(400)
        .json({ status: false, message: "Email parameter must be provided" });
    }
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};
