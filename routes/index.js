
let express = require('express');
let router = express.Router();

let Assignment = require('../models/Assignment');

/* GET home page. */
router.get('/', function(req, res, next) {

    Assignment.find()
    .then(function(assignments) {

        let totalAssignments = assignments.length;
        let inProgress = 0;
        let completed = 0;

        // Count the number of assignments in progress and completed
        for (let count = 0; count < assignments.length; count++) {

            if (assignments[count].status == 'In Progress') {
                inProgress++;
            }

            if (assignments[count].status == 'Completed') {
                completed++;
            }

        }

        // Render the index page with the assignment data
        res.render('index', {
            title: 'StudentTrack',
            assignments: assignments,
            totalAssignments: totalAssignments,
            inProgress: inProgress,
            completed: completed
        });

    })
    .catch(function(err) {
        console.log(err);
        res.redirect('/');
    });

});

module.exports = router;
