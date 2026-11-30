const { Order, Store, User } = require('../models');

exports.createOrder = async (req, res, next) => {
  try {
    const { storeId, items, total } = req.body;
    if (!storeId || !items || !items.length || !total) {
      return res.status(400).json({ erro: 'Dados do pedido incompletos.' });
    }

    const order = await Order.create({
      userId: req.userId,
      storeId,
      items,
      total,
      status: 'pendente'
    });

    return res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

exports.listMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.userId },
      include: [{ model: Store, as: 'store', attributes: ['id', 'name'] }],
      order: [['createdAt', 'DESC']]
    });
    return res.json(orders);
  } catch (err) {
    next(err);
  }
};

exports.listStoreOrders = async (req, res, next) => {
  try {
    const store = await Store.findOne({ where: { userId: req.userId } });
    if (!store) return res.json([]);

    const orders = await Order.findAll({
      where: { storeId: store.id },
      include: [{ model: User, as: 'customer', attributes: ['id', 'name', 'phone'] }],
      order: [['createdAt', 'DESC']]
    });
    return res.json(orders);
  } catch (err) {
    next(err);
  }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ erro: 'Pedido não encontrado.' });

    await order.update({ status });
    return res.json(order);
  } catch (err) {
    next(err);
  }
};