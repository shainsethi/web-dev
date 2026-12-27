console.log("Shell version:", version());
console.log("Server version:", db.version());
console.log("Default database:", db.getName());

db = db.getSiblingDB("college");
console.log("Current database:", db.getName());
console.log("All databases:", db.getMongo().getDBNames());
console.log("JavaScript works:", [1, 2, 3].map(number => number * 2));
