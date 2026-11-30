const router = require('express').Router();
const storeController = require('../controllers/storeController');
const authMiddleware = require('../middlewares/auth');

router.get('/', storeController.listStores);
router.get('/me', authMiddleware, storeController.getMyStore);
router.get('/:id', storeController.getStoreById);
router.post('/', authMiddleware, storeController.createOrUpdateStore);

module.exports = router;