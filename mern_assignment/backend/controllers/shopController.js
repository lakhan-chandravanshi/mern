const Shop = require('../models/Shop');
const Product = require('../models/Product');

exports.createShop = async (req, res) => {
  try{
    const {name, description} = req.body;
    if(!name) return res.status(400).json({message:'Name required'});
    const shop = new Shop({owner: req.user._id, name, description});
    await shop.save();
    res.json(shop);
  }catch(err){ res.status(500).json({message:err.message}); }
}

exports.updateShop = async (req, res) => {
  try{
    const shop = await Shop.findById(req.params.id);
    if(!shop) return res.status(404).json({message:'Shop not found'});
    if(shop.owner.toString() !== req.user._id.toString()) return res.status(403).json({message:'Not authorized'});
    shop.name = req.body.name || shop.name;
    shop.description = req.body.description || shop.description;
    await shop.save();
    res.json(shop);
  }catch(err){ res.status(500).json({message:err.message}); }
}

exports.getAllShopsWithProducts = async (req, res) => {
  try{
    const shops = await Shop.find().lean();
    const shopIds = shops.map(s => s._id);
    const products = await Product.find({shop: {$in: shopIds}});
    const productsByShop = products.reduce((acc, p)=>{ acc[p.shop] = acc[p.shop] || []; acc[p.shop].push(p); return acc; }, {});
    const result = shops.map(s => ({...s, products: productsByShop[s._id] || []}));
    res.json(result);
  }catch(err){ res.status(500).json({message:err.message}); }
}
