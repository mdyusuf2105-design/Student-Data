let students = [
 {id:1, name:"Naveen", mark:85, course:"MERN"},
 {id:2, name:"John", mark:45, course:"Python"},
 {id:3, name:"Priya", mark:72, course:"Java"},
 {id:4, name:"Arun", mark:95, course:"React"}
]


// Task 1: Print All Students

for(let a = 0; a < students.length; a++){
    console.log(
        students[a].id,
        students[a].name,
        students[a].mark,
        students[a].course
    );
}


// Task 2: Pass / Fail

for(let a = 0; a < students.length; a++){
    if(students[a].mark >= 50){
    console.log(students[a].name+" - "+"Pass");
} 
    else {
        console.log(students[a].name+" - "+"Fail");
    }
}


// Task 3: Grade System

for(let a = 0; a < students.length; a++){
    if(students[a].mark >= 90){
        console.log(students[a].name + " - " + "A Grade");
    }
    else if(students[a].mark >= 75){
        console.log(students[a].name + " - " + "B Grade");
    }
    else if(students[a].mark >= 50){
        console.log(students[a].name + " - " + "C Grade");
    }
    else {
        console.log(students[a].name + " - " + "Fail");
    }
}


// Task 4: Topper Student

let topper = students[0];

for(let i = 1; i < students.length; i++){
    if(students[i].mark > topper.mark){
        console.log("Topper is " + students[i].name + " - " + students[i].mark);       
    }
    else {
        console.log("Topper is " + topper.name + " - " + topper.mark);
    }
}


// Task 5: Course Search

for(let i = 0; i < students.length; i++){
    if(students[i].course == "React"){
        console.log(
            students[i].id,
            students[i].name,
            students[i].mark,
            students[i].course
        );
    }
}


// Task 6: Add New Student

students.push({id:5, name:"Rahul", mark:88, course:"Node JS"});
for(let a = 0; a < students.length; a++){
    console.log(
        students[a].id,
        students[a].name,
        students[a].mark,
        students[a].course
    );
}


// Task 7: Attendance System

let AttendanceSystem = prompt("Enter Attendance Status (present/absent/leave):");

switch(AttendanceSystem){
    case "present":
        console.log("Welcome");
        break;
    case "absent":
        console.log("Mark Absent");
        break;
    case "leave":
        console.log("Approved Leave");
        break;
    default:
        console.log("Invalid Status");
}


// Task 8: Login System

let username = "admin";
let password = "1234";

if(username === "admin" && password === "1234"){
    console.log("Login Success");
} else {
    console.log("Invalid User");
}
