import { Router } from "express";
import{createUser,loginUser,logoutUser,getUser,updateUser} from "../controller/user.controller.js"
import { verifytoken } from "../middleware/verifytoken.middleware.js";
import multer from "multer"
import path from "path"
const router=Router();
const storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,'./public')
    },
    filename:function(req,file,cb){
        cb(null,`${Date.now()}-${file.fieldname}${path.extname(file.originalname)}`)
    }
});
const upload=multer({storage})
router.post("/user",upload.single("upload_img"),createUser);
router.post("/user/login",loginUser);
router.post("/user/logout",verifytoken,logoutUser);
router.get("/user/",verifytoken,getUser);
router.put("/user",upload.single("upload_img"),verifytoken,updateUser);
export default router;