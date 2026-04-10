const { Validator } = require("node-input-validator");

const helper = require("./helper");
const db = require("../models");
var jwt = require("jsonwebtoken");
const secretcryptokey = process.env.secretcryptokey;
const SECRET_KEY = process.env.secret_key
const PUBLISH_KEY = process.env.publish_key
const Sequelize = require("sequelize");
module.exports = {
  authenticateHeader: async function (req, res, next) {
    // console.log(req.headers, "--------in header check------------");
    const v = new Validator(req.headers, {
      secret_key: "required|string",
      publish_key: "required|string",
    });

    let errorsResponse = await helper.checkValidation(v);

    if (errorsResponse) {
      return helper.failed(req, res, errorsResponse);
    }


    var sk = await CryptoJS.AES.decrypt(
      req.headers.secret_key,
      secretcryptokey)

    var s_key = await sk.toString(CryptoJS.enc.Utf8);

    var pk = await CryptoJS.AES.decrypt(
      req.headers.publish_key,
      secretcryptokey)

    var p_key = await pk.toString(CryptoJS.enc.Utf8);



    if (
      s_key !== SECRET_KEY ||
      p_key !== PUBLISH_KEY
    ) {
      return helper.failed(req, res, "Key not matched!");
    }
    next();
  },

  authenticateJWT: async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (authHeader) {
      const token = authHeader.split(" ")[1];

      jwt.verify(token, secretcryptokey, async (err, payload) => {
        if (err) {
          return res.sendStatus(403);
        }



        const existingUser = await db.users.findOne({
          where: {
            id: payload.id,
            // loginTime: payload.datloginTime,
          }, raw: true
        });

        if (existingUser) {
          req.user = existingUser;

          next();
        } else {
          res.sendStatus(401);
        }
      });
    } else {
      res.sendStatus(401);
    }
  },

  verifyUser: async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (authHeader) {
      const token = authHeader.split(" ")[1];
      console.log("object");
      jwt.verify(token, SECRETCRYPTO_KEY, async (err, payload) => {
        if (err) {
          return res.sendStatus(403);
        }
        console.log("object,,,,,,,,", payload.data.id);
        const existingUser = await db.users.findOne({
          where: {
            id: payload.data.id,
            login_time: payload.data.login_time,
          },
        });
        console.log("existingUser,,,,,,,,,,,,,,,,,", existingUser);
        if (existingUser) {
          req.user = existingUser;
          next();
        } else {
          res.sendStatus(401);
        }
      });
    } else {
      res.sendStatus(401);
    }
  },
   forgotPasswordVerify: async (req, res, next) => {
    try {
      const { token } = req.query;
      if (!token) {
        return helper.failed(req, res, "Token is required");
      }
      const todayDate = new Date().toISOString().split('T')[0]; // e.g., "2025-06-24"

      const user = await db.users.findOne({
        where: {
          resetToken: token,
          resetTokenExpires: { [Sequelize.Op.gte]: todayDate },
        },
        raw: true,
      });
       console.log("user found in forgot password verify:", user);
       
      if (!user) {
        console.log("User not found or token expired");
        return res.render("sessionExpire", { message: "Token expired or invalid" });
        
        // return res.render("sessionExpire", { message: "Token expired" });
      }

      req.user = user;
      next();
    } catch (error) {
      console.error("Forgot password token verification error:", error);
      return helper.error(res,"Internal server error");
    }
  },
};
