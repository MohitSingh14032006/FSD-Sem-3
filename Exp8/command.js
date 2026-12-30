use studentDB
db.students.insertMany([
    {
        name: "Mohit",
        rollNo: 101,
        age: 20,
        course: "CSE"
    },
    {
        name: "Rahul",
        rollNo: 102,
        age: 22,
        course: "IT"
    },
    {
        name: "Aman",
        rollNo: 103,
        age: 23,
        course: "CSE"
    },
    {
        name: "Priya",
        rollNo: 104,
        age: 19,
        course: "ECE"
    },
    {
        name: "Neha",
        rollNo: 105,
        age: 21,
        course: "CSE"
    }
])
db.students.find({
    age: { $gt: 20 }
})
db.students.updateOne(
    { rollNo: 101 },
    { $set: { age: 21 } }
)
db.students.deleteOne({
    rollNo: 105
})
db.students.find()