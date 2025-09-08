const Product = require('../models/Product');
const Shop = require('../models/Shop');

exports.createProduct = async (req, res) => {
  try{
    const {shopId, name, price, description} = req.body;
    if(!shopId || !name) return res.status(400).json({message:'shopId and name required'});
    const shop = await Shop.findById(shopId);
    if(!shop) return res.status(404).json({message:'Shop not found'});
    if(shop.owner.toString() !== req.user._id.toString()) return res.status(403).json({message:'Not authorized'});
    const product = new Product({shop: shopId, name, price, description});
    await product.save();
    res.json(product);
  }catch(err){ res.status(500).json({message:err.message}); }
}

exports.updateProduct = async (req, res) => {
  try{
    const product = await Product.findById(req.params.id);
    if(!product) return res.status(404).json({message:'Product not found'});
    const shop = await Shop.findById(product.shop);
    if(shop.owner.toString() !== req.user._id.toString()) return res.status(403).json({message:'Not authorized'});
    product.name = req.body.name || product.name;
    product.price = req.body.price || product.price;
    product.description = req.body.description || product.description;
    await product.save();
    res.json(product);
  }catch(err){ res.status(500).json({message:err.message}); }
}
