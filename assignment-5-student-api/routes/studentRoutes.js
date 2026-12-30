const router = require('express').Router();
const c = require('../controllers/studentController');

router.param('id', c.validateId);

router.route('/').post(c.createStudent).get(c.getStudents);
router.route('/:id').get(c.getStudent).put(c.updateStudent).delete(c.deleteStudent);

module.exports = router;
