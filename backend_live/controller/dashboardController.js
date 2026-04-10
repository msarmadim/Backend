const db = require("../models")
const helper = require("../helpers/helper");
const Sequelize = require("sequelize");
const moment = require('moment');

module.exports = {
  Dashboard: async (req, res) => {
    try {
      const userCount = await db.users.count({ where: { role: 1 } });
      const categoryCount = await db.category.count({});
      const supportCount = await db.support.count({})
      const rolesCount = await db.roles.count({})


      return res.status(200).json({
        userCount,
        categoryCount,
        supportCount,
        rolesCount
      });

    } catch (error) {
      return res.status(500).json({
        message: 'Internal Server Error',
        error: error.message,
      });
    }
  },


  DashboardChart: async (req, res) => {
    try {

      const startOfYear = moment(`${req.query?.year}-01-01`).startOf('year');
      const endOfYear = moment(`${req.query?.year}-12-31`).endOf('year');

      // Query to get count of users registered each month
      const userCounts = await db.users.findAll({
        attributes: [
          [Sequelize.literal('DATE_FORMAT(created_at, "%c")'), 'month'],
          [Sequelize.fn('COUNT', Sequelize.col('*')), 'count']
        ],
        where: {
          created_at: {
            [Sequelize.Op.between]: [startOfYear, endOfYear]
          },
          role: 1
        },
        group: ['month'],
        raw: true
      });

      userCounts.forEach(data => {
        data.month = parseInt(data.month);
      });

      // Now, let's add zero counts for missing months
      const result = [];
      for (let i = 1; i <= 12; i++) {
        const monthData = userCounts.find(data => data.month === i);
        if (monthData) {
          result.push(monthData);
        } else {
          result.push({ month: i, count: 0 });
        }
      }

      const totalUserCount = userCounts.reduce((total, data) => total + data.count, 0);

      return res.status(200).json({
        result,
        totalUserCount
      });

    } catch (error) {
      return res.status(500).json({
        message: 'Internal Server Error',
        error: error.message,
      });
    }
  },
}