const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  shop: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop', required: true },
  name: {type: String, required: true},
  price: {type: Number, default: 0},
  description: {type: String}
}, {timestamps: true});

module.exports = mongoose.model('Product', productSchema);
