const router = require('express').Router()
const {createPortal, getStudent, updateStudent, getSingleStudent, deleteStudent} = require('../controller/stud')

router.route("/").post(createPortal).get(getStudent)
router.route("/:StudentId").patch(updateStudent).get(getSingleStudent).delete(deleteStudent)

module.exports = router