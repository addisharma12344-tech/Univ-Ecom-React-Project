    import mongoose  from "mongoose";
    const EditSchema=mongoose.Schema({
        name:{
            type:String,
            required:true,
        },
        email:{
            type:String,
            required:true,
            unique:true,
        },
        phone:{
            type:String,
        },
        password:{
            type:String,
            required:true,
        },
    },{timestamps:true},
    );
    const EditModel=mongoose.model("edit",EditSchema);
    export default EditModel;