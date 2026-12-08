const multer = require('multer');

const fileFilter = (req,file,cb)=>{

    const fileType = ["image/svg", "image/jpeg","image/webp", "image/jpg", "image/png"]

    if (!fileType.includes(file.mimetype)){
        // cb(null, "invalid picture format")
        const error  =new Error('Invalid picture format')

        error.code = "BIG FILE"
          cb(error, false);
    }else{
        cb(null, true)
    }
}

const limits= {
    fileSize:1024*1024*5
}

const destination = (req,file,cb)=>{
    cb(null, "./filefolder")
}
 
const filename= (req,file,cb)=>{
    cb(null,file.originalname)
}



const storage = multer.diskStorage({

    destination,
    filename
})

const upload = multer({storage,fileFilter,limits:limits})


module.exports = upload