import Router from "express"
import { createNote,getNotes,updateNote,deleteNote } from "../controller/note.controller.js";
import { verifytoken } from "../middleware/verifytoken.middleware.js";
const noterouter=Router();
noterouter.post("/",verifytoken,createNote);
noterouter.get("/",verifytoken,getNotes);
noterouter.put("/:id",verifytoken,updateNote);
noterouter.delete("/:id",verifytoken,deleteNote);
export default noterouter;