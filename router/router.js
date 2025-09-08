const express = require('express')
const router = express.Router()
const adminctl = require('../controller/controller')

router.get('/', adminctl.getAllUser)
router.post('/adduser', adminctl.adminUser);
router.put('/updateuser/:id', adminctl.updateUser)
router.delete('/deleteuser/:id', adminctl.deleteUser)


module.exports = router
