const express = require('express');
const { checkout, paymentVerification, getKey } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/checkout').post(protect, checkout);
router.route('/paymentverification').post(paymentVerification); // Callback might not have auth header initially depending on flow, but our frontend sends it? Wait, verification is often a redirect or direct call. Frontend calls it.
router.route('/getkey').get(protect, getKey);

module.exports = router;
