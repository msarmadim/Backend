const jwt = require('jsonwebtoken');
const helper = require('../helpers/helper');
const db = require('../models')
const constants = require("../config/constants");
const secretKey = constants.jwtSecretKey;
module.exports = {

  authenticateJWT: async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (authHeader) {
      const token = authHeader.split(" ")[1];
      jwt.verify(token, secretKey, async (err, user) => {

 
        if (err) {
          return res.sendStatus(401);
        }
        const userInfo = await db.users.findOne({ where: { id: user.id, login_time: user.login_time } });
        if (userInfo) {
          req.user = user;
          console.log(req.user)
          next();
        } else {
          return helper.error401(res, "Please Login First")
        }

      });
    } else {
      res.sendStatus(401);
    }
  },

}     
