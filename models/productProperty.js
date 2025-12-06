const mongoose = require("mongoose");

const productPropertySchema = new mongoose.Schema({
    uid: { //uuid
        type: String,
        required: true,
    },
    name: { // for example name:color means my product has property of color
        type: String,
        required: true,
    },
    type: { 
        type: String,
        required: true,
    },
    values: { // list of colors:green,blue ,...   has a code and a name 
        type: Array,
        required: false,
        defult: []
    },
});

module.exports = mongoose.model("ProductProperty", productPropertySchema);
