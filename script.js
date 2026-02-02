
   // JavaScript ES6 Assignment

console.log("Starting JavaScript Assignment...\n");


//  var, let, and const

console.log(" var vs let vs const \n");

//  Testing how scope works
console.log(" Scope Testing\n");

// testing with var
var score = 10;
console.log("Before block, score =", score);

{
    var score = 20; 
    console.log("Inside block, score =", score);
}

console.log("After block, score =", score); 

// testing with let
{
    let playerName = "faisal";
    console.log("Inside block, playerName =", playerName);
}

//  use playerName outside the block
try {
    console.log("Outside block, playerName =", playerName);
} catch (error) {
    console.log("ERROR: Can't access playerName outside its block");
}

console.log("");

//  redeclare variables?
console.log(" Redeclaration Test\n");

// var lets you redeclare
var age = 20;
console.log("age =", age);
var age = 25; 
console.log("redeclared age =", age);

// let doesn't let you redeclare
let name = "junaid";
console.log("name =", name);
// let name = "Junaid"; // this is an error
console.log("Can't redeclare let variables");

// const is weird 
const user = {
    username: "player1",
    level: 5
};
console.log("Original user:", user);

user.level = 10; 
user.username = "player2"; 
console.log("Modified user:", user);

// but you can't reassign the whole thing


console.log("");

//  Loop test with setTimeout
console.log("Loop Behavior\n");

// using var 
console.log("Testing with var:");
for (var i = 1; i <= 3; i++) {
    setTimeout(function() {
        console.log("var: i =", i);
    }, 100);
}

// using let 
setTimeout(function() {
    console.log("\nTesting with let:");
    for (let j = 1; j <= 3; j++) {
        setTimeout(function() {
            console.log("let: j =", j);
        }, 100);
    }
}, 300);

//  Template Literals

setTimeout(function() {
    console.log("\n--- SECTION 2: Template Literals ---\n");
    
    //  Making a report with template literals
    console.log("Progress Report\n");
    
    function makeReport(studentName, courseName, percent) {

        let report = `
Student: ${studentName}
Course: ${courseName}
Progress: ${percent}%

Status: ${percent >= 70 ? "Good job!" : "Keep trying!"}
Remaining: ${100 - percent}% to go
        `;
        return report;
    }
    
    console.log(makeReport("Saif", "JavaScript", 85));
    console.log(makeReport("mujtuba", "HTML/CSS", 45));
    
    //  Grade report 
    console.log(" Grade Report\n");
    
    function gradeReport(student, marks) {
        let grade;
        let status;
        
        if (marks >= 90) {
            grade = "A";
        } else if (marks >= 80) {
            grade = "B";
        } else if (marks >= 70) {
            grade = "C";
        } else if (marks >= 60) {
            grade = "D";
        } else {
            grade = "F";
        }
        
        status = marks >= 60 ? "PASS" : "FAIL";
        return `

Grade Report for ${student}
Score: ${marks}/100
Grade: ${grade}
Result: ${status}

${status === "PASS" ? 
    "Congratulations! You passed." : 
    "Sorry, you need " + (60 - marks) + " more marks."}
        `;
    }
    
    console.log(gradeReport("Sara", 88));
    console.log(gradeReport("Ahsan", 52));
    
}, 800);

// Arrow Functions
setTimeout(function() {
    console.log("\n--- Arrow Functions ---\n");
    

    console.log(" Arrow vs Regular Function\n");
    
    const player = {
        name: "Hero",
        health: 100,
        
    
        normalFunction: function() {
            console.log("Normal function says: My name is", this.name);
        },
        
        // arrow function 
        arrowFunction: () => {
            console.log("Arrow function says: My name is", this.name);
        }
    };
    
    player.normalFunction();
    player.arrowFunction(); // undefined!
    
    // Different ways to return
    console.log("\n Return Types\n");
    
    let nums = [5, 10, 15, 20];
    let doubled = nums.map(n => n * 2);
    console.log("Doubled:", doubled);
    
    let tripled = nums.map(n => {
        let result = n * 3;
        return result;
    });
    console.log("Tripled:", tripled);
    
    //  Arrow functions are shorter
    console.log("\nTask 3.3: Using in Callbacks\n");
    
    let items = [
        {name: "sword", price: 100},
        {name: "shield", price: 50},
        {name: "potion", price: 20}
    ];
    
    //narrow function
    let expensive1 = items.filter(function(item) {
        return item.price > 30;
    });
    console.log("Expensive items (old way):", expensive1);
    
    // error function 
    let expensive2 = items.filter(item => item.price > 30);
    console.log("Expensive items (arrow):", expensive2);
    
}, 1500);

// Manual Iteration
const countdown = {
  start: 3,
  end: 0,
  [Symbol.iterator]() {
    let current = this.start;
    return {
      next() {
        if (current >= 0) {
          return { value: current--, done: false };
        }
        return { value: undefined, done: true };
      }
    };
  }
};

for (const val of countdown) {
  console.log(`Manual Iteration: ${val}`);
}
// Comparing Loops
const fruits = ["Apple", "Banana"];
fruits.extra = "Mango"; 

console.log("--- for loop ---");
for (let i = 0; i < fruits.length; i++) console.log(fruits[i]); 

console.log("--- for..in loop ---");
for (const key in fruits) console.log(key); 

console.log("--- for..of loop ---");
for (const val of fruits) console.log(val); 




// Real-World Iterator

const playlist = {
  tracks: ["Starlight", "Hysteria", "Time is Running Out"],
  [Symbol.iterator]() {
    let index = 0;
    return {
      next: () => {
        return index < this.tracks.length 
          ? { value: `Now Playing: ${this.tracks[index++]}`, done: false }
          : { done: true };
      }
    };
  }
};

for (const track of playlist) {
  console.log(track);
}
// Mini JS Analyzer
const rawDeclarations = [
  "const x = 10",
  "var y = 20",
  "let z = 30",
  "y = 40" // Reassign
];

const analyzer = {
  data: rawDeclarations,
  [Symbol.iterator]() {
    let i = 0;
    return {
      next: () => {
        const line = this.data[i++];
        if (!line) return { done: true };

        const type = line.startsWith("var") ? "Legacy" : "Modern/Update";
        const result = `
[Analysis Report]
> Entry: ${line}
> Status: ${type}
------------------`;
        return { value: result, done: false };
      }
    };
  }
};

for (const report of analyzer) {
  console.log(report);
}