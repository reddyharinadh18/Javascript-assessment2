// Employee Data
const employees = [
    {
        name: "Naveen",
        id: 101,
        salary: 30000,
        experience: 2
    },
    {
        name: "John",
        id: 102,
        salary: 60000,
        experience: 7
    },
    {
        name: "Arun",
        id: 103,
        salary: 45000,
        experience: 5
    }
];


// ============================
// Task 1 - Highest Salary
// ============================

let highestEmployee = employees[0];

for (let employee of employees) {
    if (employee.salary > highestEmployee.salary) {
        highestEmployee = employee;
    }
}

console.log("Highest Salary :", highestEmployee.salary);
console.log("Employee Name :", highestEmployee.name);


// ============================
// Task 2 - Search Employee by ID
// ============================

let searchId = 103;
let employeeFound = false;

for (let employee of employees) {
    if (employee.id === searchId) {
        console.log("Employee Found");
        console.log("Name :", employee.name);
        console.log("Salary :", employee.salary);
        employeeFound = true;
        break;
    }
}

if (!employeeFound) {
    console.log("Employee Not Found");
}


// ============================
// Task 3 - Salary After Bonus
// ============================

let bonus = 5000;

for (let employee of employees) {
    console.log(`${employee.name} : ${employee.salary + bonus}`);
}


// ============================
// Task 4 - Experience Check
// ============================

for (let employee of employees) {

    if (employee.experience >= 5) {
        console.log(`${employee.name} - Senior Employee`);
    } else {
        console.log(`${employee.name} - Junior Employee`);
    }

}


// ============================
// Task 5 - Employee Names
// ============================

for (let employee of employees) {
    console.log(employee.name);
}


// ============================
// Task 6 - Employee IDs
// ============================

for (let employee of employees) {
    console.log(employee.id);
}


// ============================
// Task 7 - Total Salary
// ============================

let totalSalary = 0;

for (let employee of employees) {
    totalSalary += employee.salary;
}

console.log("Total Salary :", totalSalary);


// ============================
// Task 8 - Salary > 40000
// ============================

for (let employee of employees) {

    if (employee.salary > 40000) {
        console.log(employee.name);
    }

}


// ============================
// Task 9 - Increase Salary
// ============================

for (let employee of employees) {

    console.log(`${employee.name} : ${employee.salary + 5000}`);

}


// ============================
// Task 10 - Employee Report
// ============================

for (let employee of employees) {

    console.log(`
Employee Name : ${employee.name}
Employee ID : ${employee.id}
Salary : ${employee.salary}
`);

}



// =======================================
// Challenge Task
// =======================================

console.log("========== Challenge ==========");

// 1. Total Employees

console.log("Total Employees :", employees.length);


// 2. Highest Salary

let highestSalary = employees[0].salary;

for (let employee of employees) {

    if (employee.salary > highestSalary) {
        highestSalary = employee.salary;
    }

}

console.log("Highest Salary :", highestSalary);


// 3. Lowest Salary

let lowestSalary = employees[0].salary;

for (let employee of employees) {

    if (employee.salary < lowestSalary) {
        lowestSalary = employee.salary;
    }

}

console.log("Lowest Salary :", lowestSalary);


// 4. Total Salary

let companySalary = 0;

for (let employee of employees) {

    companySalary += employee.salary;

}

console.log("Total Salary :", companySalary);


// 5. Highest Salary Employee

let highestPaidEmployee = employees[0];

for (let employee of employees) {

    if (employee.salary > highestPaidEmployee.salary) {
        highestPaidEmployee = employee;
    }

}

console.log("Highest Paid Employee :", highestPaidEmployee.name);


// 6. Lowest Salary Employee

let lowestPaidEmployee = employees[0];

for (let employee of employees) {

    if (employee.salary < lowestPaidEmployee.salary) {
        lowestPaidEmployee = employee;
    }

}

console.log("Lowest Paid Employee :", lowestPaidEmployee.name);


// 7. Salary Greater than 40000

console.log("Employees earning more than 40000");

for (let employee of employees) {

    if (employee.salary > 40000) {
        console.log(employee.name);
    }

}


// 8. Search Employee by ID

let challengeSearchId = 102;
let found = false;

for (let employee of employees) {

    if (employee.id === challengeSearchId) {
        console.log("Employee Found :", employee.name);
        found = true;
        break;
    }

}

if (!found) {
    console.log("Employee Not Found");
}


// 9. Bonus

console.log("Salary After Bonus");

for (let employee of employees) {

    console.log(`${employee.name} : ${employee.salary + 5000}`);

}


// 10. Professional Report

console.log("Employee Report");

for (let employee of employees) {

    console.log(`
----------------------------
Employee Name : ${employee.name}
Employee ID   : ${employee.id}
Salary        : ${employee.salary}
Experience    : ${employee.experience} Years
----------------------------
`);

}