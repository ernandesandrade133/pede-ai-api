const { Store, Product } = require('../models');

exports.createOrUpdateStore = async (req, res, next) => {
  try {
    const { name, category, description, address } = req.body;
    let store = await Store.findOne({ where: { userId: req.userId } });

    if (store) {
      await store.update({ name, category, description, address });
      return res.json(store);
    }

    store = await Store.create({
      name,
      category,
      description,
      address,
      userId: req.userId
    });
    return res.status(201).json(store);
  } catch (err) {
    next(err);
  }
};

exports.getMyStore = async (req, res, next) => {
  try {
    const store = await Store.findOne({
      where: { userId: req.userId },
      include: [{ model: Product, as: 'products' }]
    });
    if (!store) return res.status(404).json({ erro: 'Estabelecimento não encontrado.' });
    return res.json(store);
  } catch (err) {
    next(err);
  }
};

exports.listStores = async (req, res, next) => {
  try {
    const { category } = req.query;
    const where = category ? { category } : {};
    const stores = await Store.findAll({
      where,
      include: [{ model: Product, as: 'products' }]
    });
    return res.json(stores);
  } catch (err) {
    next(err);
  }
};

exports.getStoreById = async (req, res, next) => {
  try {
    const store = await Store.findByPk(req.params.id, {
      include: [{ model: Product, as: 'products' }]
    });
    if (!store) return res.status(404).json({ erro: 'Estabelecimento não encontrado.' });
    return res.json(store);
  } catch (err) {
    next(err);
  }
};