let mongoose = require('mongoose');


let AssignmentSchema = new mongoose.Schema({


    title: String,
    course: String,
    dueDate: Date,
    priority: String,
    status: String,
    description: String

});


module.exports = mongoose.model('Assignment', AssignmentSchema);
