const express=require ("express")
const { getToDo, updateToDo, deleteToDo } = require("../controllers/toDoController")
const {saveToDo}=require("../controllers/toDoController")

const router=express.Router()

router.get('/',getToDo)
router.post('/save',saveToDo)
router.post('/update',updateToDo)
router.post('/delete',deleteToDo)


module.exports=router
