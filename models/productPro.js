const mongoose = require("mongoose");

const productProSchema = new mongoose.Schema({
    uid: { //uuid
        type: String,
        required: true,
    },
    productUID: {
        type: String,
        required: true,
    },
    propertyUID: {
        type: Array,
        required: true,
        defult: []
    },
    description: {
        type: String,
    },
},{timestamps:true});

module.exports = mongoose.model("ProductPro", productProSchema);
