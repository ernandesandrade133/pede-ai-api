const { Product, Store } = require('../models');

exports.createProduct = async (req, res, next) => {
  try {
    const store = await Store.findOne({ where: { userId: req.userId } });
    if (!store) {
      return res.status(400).json({ erro: 'Cadastre seu estabelecimento antes de adicionar produtos.' });
    }

    const { name, description, category, price, available } = req.body;
    const product = await Product.create({
      name,
      description,
      category,
      price,
      available: available !== undefined ? available : true,
      storeId: store.id
    });

    return res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

exports.listMyProducts = async (req, res, next) => {
  try {
    const store = await Store.findOne({ where: { userId: req.userId } });
    if (!store) return res.json([]);

    const products = await Product.findAll({ where: { storeId: store.id } });
    return res.json(products);
  } catch (err) {
    next(err);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ erro: 'Produto não encontrado.' });

    await product.update(req.body);
    return res.json(product);
  } catch (err) {
    next(err);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ erro: 'Produto não encontrado.' });

    await product.destroy();
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};

exports.listCatalog = async (req, res, next) => {
  try {
    const { category } = req.query;
    const where = { available: true };
    if (category) where.category = category;

    const products = await Product.findAll({
      where,
      include: [{ model: Store, as: 'store', attributes: ['id', 'name', 'category'] }]
    });
    return res.json(products);
  } catch (err) {
    next(err);
  }
};