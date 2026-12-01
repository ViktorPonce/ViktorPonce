import mongoose from 'mongoose';

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

const employeeSchema = new mongoose.Schema({
    firstname:{ 
        type: String, 
        required: [true, "Firstname is required to add new employee record"],
        trim: true,
        minLength: [2, "Firstname must have at least 2 letters."],
        maxLength: [50, "Firstname must be 2 to 50 letters long."],
        match: [
            /^[A-Za-z\s'-]+$/,
            "Firstname can contain only letters, spaces, apostrophes and hyphens",
        ]
    },
    lastname:{ 
        type: String, 
        required: [true, "Lastname is required to add new employee record"],
        trim: true,
        minLength: [3, "Lastname must have at least 3 letters."],
        maxLength: [50, "Lastname must be 3 to 50 letters long."],
        match: [
            /^[A-Za-z\s'-]+$/,
            "Lastname can contain only letters, spaces, apostrophes and hyphens",
      ],
    },
    email:{ 
        type: String, 
        required: [true, "Email is required to add new employee record"], 
        trim: true,
        minLength: [6, "Firstname must have at least 2 letters."],
        maxLength: [100, "Firstname must be 2 to 50 letters long."],
        match: [
            emailRegex, "invalid email format"
        ],
        lowercase: true,
        unique: true,
        index: true 
    },
    gender: {
      type: String,
      required: [true, "Gender is required"],
      lowercase: true,
      enum: {
        values: ["male", "female", "non-binary", "prefer not to say"],
        message: "Gender must be male, female, non-binary or prefer not to say",
      },
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
      minlength: [2, "City must be at least 2 characters"],
      maxlength: [50, "City cannot exceed 50 characters"],
    },
    designation: {
      type: String,
      required: [true, "Designation is required"],
      trim: true,
      minlength: [2, "Designation must be at least 2 characters"],
      maxlength: [100, "Designation cannot exceed 100 characters"],
    },
    salary: {
      type: Number,
      required: [true, "Salary is required"],
      min: [1000, "Salary cannot be less than 1,000"],
      max: [500000, "Salary cannot exceed 500,000"],
      validate: {
        validator: Number.isFinite,
        message: "Salary must be a valid number",
      },
    },
    active: {
      type: Boolean,
      default: true,
    },
},
{
    versionKey: false,
    // timestamps: {
    //     createdAt,
    //     updatedAt
    // },
    timestamps: true,
    toJSON: { virtuals: true},
    toObject: { virtuals: true }
}
)

//static methods
employeeSchema.statics.getEmployeeByFirstname = function(name) {
    return this.find({firstname: new RegExp(name, 'i')});
}

employeeSchema.statics.getEmployeeByEmail = function(email) {
    return this.find({email : new RegExp(email, 'i')})
}

employeeSchema.statics.getEmployeeByCity = function(city) {
    return this.find({city : new RegExp(city, 'i')})
}

// Query methods
employeeSchema.statics.byFirstname = function(name){
    return this.where( { firstname : new RegExp(name, 'i')})
}

// instance methods
employeeSchema.methods.getFullname = function(){
    return `${this.firstname} ${this.lastname}`
}

employeeSchema.methods.getFormattedSalary = function () {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
  }).format(this.salary);
};

//Virtual Fields
employeeSchema.virtual("fullName")
.get( function() {
    return `${this.firstname} ${this.lastname}`;
})
.set( function(value) {
    const parts = value.trim().split(" ");
    
    if (parts.length > 0){
        this.firstname = parts[0]
    }else if (parts.length > 1){
        this.lastname = parts[1]
    }
})

const Employee = mongoose.model('Employee', employeeSchema);
export default Employee;