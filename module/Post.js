const { trusted } = require("mongoose");
const mongoose = require("mongosse");

const postSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type: String,
        required:true

    },
    user:{
        type:mongoose.Schema.Types.objectedID,
        ref: "User"
    }
},
{

timestamps:true
});
module.exports = mongoose.model("Post",postSchema);
