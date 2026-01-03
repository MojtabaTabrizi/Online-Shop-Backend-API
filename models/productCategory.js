const mongoose = require("mongoose");

const productCategorySchema = new mongoose.Schema({
	storeUId:{
        type: String,
        required: true,
	},
	uid: { //uuid
		type: String,
		required: true,
	},
	parent: { //uuid // mother category
		type: mongoose.Schema.Types.ObjectId,
        ref: 'productCategory', 
        default: null
	},
	name: {
		type: String,
		required: true,
	},
	description: { type: String },
},{timestamps:true});

module.exports = mongoose.model("ProductCategory", productCategorySchema);