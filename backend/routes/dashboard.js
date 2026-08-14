const express = require('express');
const { sales, categories } = require('../data/salesData');

const router = express.Router();

// @desc    Get raw sales data used to build the dashboard
// @route   GET /api/dashboard
// @access  Public
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      sales,
      categories,
    },
  });
});

module.exports = router;
