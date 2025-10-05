import mongoose from "mongoose";

const bucketSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    detail:{
        type: String,
        required: true
    }
},
    {timestamps: true}
);

const Item = mongoose.model("bucket", bucketSchema);

export default Item;