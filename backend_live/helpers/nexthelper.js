const { Validator } = require("node-input-validator");
const helper = require("./helper");
const db = require('../models');
const users = db.users;
require("dotenv").config()
var jwt = require("jsonwebtoken");
const secretCryptoKey = process.env.SECRET_KEY;
const SECRET_KEY = process.env.SECRET_KEY;
const PUBLISH_KEY = process.env.PUBLISH_KEY;

module.exports = {
  
  authenticateHeader: async function (req, res, next) {
    // console.log(req.headers, "--------in header check------------");
    const v = new Validator(req.headers, {
      secret_key: "required|string",
      publish_key: "required|string",
    });

    let errorsResponse = await helper.checkValidation(v);

    if (errorsResponse) {
      return helper.failed(res, errorsResponse);
    }

    if (
      req.headers.SECRET_KEY == process.env.encrypt_sec_key &&
      req.headers.PUBLISH_KEY == process.env.encrypt_pub_key
    ) {
      next();
    }else{

      return helper.failed(res, "Key not matched!");
    }
  },

  authenticateJWT: async (req, res, next) => {
    const authHeader = req.headers.authorization;
   
    if (authHeader) {
      const token = authHeader.split(" ")[1];
      
      jwt.verify(token, secretCryptoKey, async (err, payload) => {
          console.log(payload,">>>>>>>>>>>>>>payload>>>>>>>>>>>>>>>>>");
        if (err) {
          return res.sendStatus(403);
        }
        const existingUser = await db.users.findOne({ 
          where:{
            id: payload.id,
            // login_time: payload.login_time,
        }
        });
        //  console.log(existingUser,"existingUserexistingUserexistingUserexistingUser");
        //  console.log(token,">>>>>>>>>>>>>>>>>tokentokentoken>>>>>>>>>");

        if (existingUser) {
          req.user = existingUser.dataValues;

          next();
        } else {
          res.sendStatus(403);
        }
      });
    } else {
      res.sendStatus(403);
    }
  },

  
};
