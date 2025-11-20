const router = require('express').Router()

const { register, login } = require('../controller/taskController')

router.post('/register', register)
router.post('/login', login)

module.exports = router