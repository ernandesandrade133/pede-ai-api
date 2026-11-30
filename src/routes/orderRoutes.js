const router = require('express').Router();
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middlewares/auth');

router.post('/', authMiddleware, orderController.createOrder);
router.get('/me', authMiddleware, orderController.listMyOrders);
router.get('/store', authMiddleware, orderController.listStoreOrders);
router.patch('/:id/status', authMiddleware, orderController.updateOrderStatus);

module.exports = router;