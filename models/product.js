const mongoose = require('mongoose');
const slugify=require('slugify');

const productSchema = new mongoose.Schema({
	uid: { //uuid
		type: String,
		required: true,
	},user:{},
	name: {
		type: String,
		required: true,
	},
  	slug:String,
	img: {
		type: Array,
		required: false,
	},
	catIDList: { //list of categories that this product belongs to
		type: Array,
		required: true,
		default: []
	},
	barcode: {
		type: String,
		required: false,
	},
	description: {
		type: String,
		required: false,
	},
	//number,kilo
	unitCode: { //
		type: Number,
		required: false,
		default: 0
	},
	// maliat bar arzesh afzoode
	vat: {
		type: Number,
		required: false,
	},
	// not showing anymore
	archive: {
		type: Boolean,
		required: false,
	},
	type: {
		type: String, //product - service - make
		required: true,
		defult: 'product'
	},
},{timestamps:true});

productSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name , {lower:true ,strict:true});
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);