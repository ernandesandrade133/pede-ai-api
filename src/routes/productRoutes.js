const router = require('express').Router();
const productController = require('../controllers/productController');
const authMiddleware = require('../middlewares/auth');

router.get('/catalog', productController.listCatalog);
router.get('/me', authMiddleware, productController.listMyProducts);
router.post('/', authMiddleware, productController.createProduct);
router.put('/:id', authMiddleware, productController.updateProduct);
router.delete('/:id', authMiddleware, productController.deleteProduct);

module.exports = router;