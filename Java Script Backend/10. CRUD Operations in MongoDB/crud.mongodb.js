use("curdDB")

// console.log(db);

db.createCollection("courses");

// db.courses.insertOne({
//     name : "web dev",
//     price : 0,
//     duration : "30 hours",
//     projects : 10 
    

// })


// db.courses.insertMany(

//     [
//   {
//     "name": "Web Development",
//     "price": 0,
//     "duration": "30 hours",
//     "projects": 10
//   },
//   {
//     "name": "Python Programming",
//     "price": 999,
//     "duration": "25 hours",
//     "projects": 8
//   },
//   {
//     "name": "Java Programming",
//     "price": 1499,
//     "duration": "40 hours",
//     "projects": 12
//   },
//   {
//     "name": "C++ Programming",
//     "price": 799,
//     "duration": "20 hours",
//     "projects": 6
//   },
//   {
//     "name": "Full Stack Development",
//     "price": 2999,
//     "duration": "60 hours",
//     "projects": 20
//   },
//   {
//     "name": "React.js",
//     "price": 1299,
//     "duration": "18 hours",
//     "projects": 7
//   },
//   {
//     "name": "Node.js & Express.js",
//     "price": 1599,
//     "duration": "22 hours",
//     "projects": 9
//   },
//   {
//     "name": "MongoDB Database",
//     "price": 899,
//     "duration": "15 hours",
//     "projects": 5
//   },
//   {
//     "name": "Machine Learning",
//     "price": 2499,
//     "duration": "45 hours",
//     "projects": 15
//   },
//   {
//     "name": "Artificial Intelligence",
//     "price": 3499,
//     "duration": "50 hours",
//     "projects": 18
//   }
// ]
// )

// Read 

// let a = db.courses.find({price : 0});

// console.log(a.count());
// console.log(a.toArray());

// let b = db.courses.findOne({price : 0});

// console.log(b);



// update
// db.courses.updateOne({price : 0} , {$set:{price : 10}});

// db.courses.updateMany({price : 0} , {$set:{price : 10}});


// delete
// db.courses.deleteMany({name :"web dev"}) 
db.courses.deleteOne({name :"Python Programming"})


// query and projection operators : https://www.mongodb.com/docs/manual/reference/mql/query-predicates/
