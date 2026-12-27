

// Select the database to use.
use('coding');

// Insert a few documents into the courses collection.
db.getCollection('courses').insertMany([
[
  { course: "C++", price: 2000 },
  { course: "Java", price: 2500 },
  { course: "Python", price: 1800 },
  { course: "JavaScript", price: 2200 },
  { course: "React.js", price: 3000 },
  { course: "Node.js", price: 2800 },
  { course: "MongoDB", price: 2000 },
  { course: "Express.js", price: 1500 },
  { course: "HTML & CSS", price: 1200 },
  { course: "Data Structures", price: 3500 },
  { course: "Machine Learning", price: 5000 },
  { course: "Artificial Intelligence", price: 6000 },
  { course: "Web Development", price: 4000 },
  { course: "Cyber Security", price: 4500 },
  { course: "SQL", price: 1800 },
  { course: "TypeScript", price: 2500 },
  { course: "Tailwind CSS", price: 1500 },
  { course: "Angular", price: 3200 },
  { course: "Django", price: 2800 },
  { course: "Git & GitHub", price: 1000 }
]
]);


// Print a message to the output window.
console.log(`data is inserting ...`);

