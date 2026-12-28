const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const ctrl = require('../controllers/tryonController');

// Snapshot history
router.post('/save-snapshot', auth, ctrl.saveSnapshot);
router.get('/history', auth, ctrl.getHistory);

// eCommerce Virtual Try-On API (FASHN VTON v1.5, proxied)
router.get('/health', ctrl.getHealth);
router.post('/ai-try-on', auth, ctrl.aiTryOn);
router.get('/status/:jobId', auth, ctrl.getJobStatus);

// Called by the eCommerce API relay directly, not the browser — secured by a
// shared secret (TRYON_CALLBACK_SECRET) instead of user auth.
router.post('/callback/:jobId', ctrl.aiTryOnCallback);

module.exports = router;
