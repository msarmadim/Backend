const { Validator } = require("node-input-validator");
const db = require('../models')
const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcrypt');
const ffmpeg = require('fluent-ffmpeg');
const crypto = require("crypto");
var apn = require('apn');
const axios = require('axios');
var fcmfile = require('../helpers/construct-report-61015fdc9ff5.json')
const { google } = require('googleapis');
// const bcrypt = require("bcrypt");
const emailTamplate = require("../helpers/emailTamplate/forgotPassword");
const nodemailer = require("nodemailer");
const SCOPES = ['https://www.googleapis.com/auth/cloud-platform'];
var push_projectName = "construct-report"
var jwtClient = new google.auth.JWT(
  fcmfile.client_email,
  null,
  fcmfile.private_key,
  SCOPES,
  null
);

const admin = require('firebase-admin');
const serviceAccount = require('../helpers/construct-report-61015fdc9ff5.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});


module.exports = {

  success: function (res, message = "", body = {}) {
    return res.status(200).json({
      success: true,
      code: 200,
      message: message,
      body: body,
    });
  },

  error: function (res, err, req) {
    console.log(err, "===========================>error");
    let code = typeof err === "object" ? (err.code ? err.code : 403) : 403;
    let message =
      typeof err === "object" ? (err.message ? err.message : "") : err;

    if (req) {
      req.flash("flashMessage", {
        color: "error",
        message,
      });

      const originalUrl = req.originalUrl.split("/")[1];
      return res.redirect(`/${originalUrl}`);
    }

    return res.status(code).json({
      success: false,
      message: message,
      code: code,
      body: {},
    });
  },

  error401: function (res, err, req) {
    console.log(err, "===========================>error");
    let code = typeof err === "object" ? (err.code ? err.code : 401) : 401;
    let message =
      typeof err === "object" ? (err.message ? err.message : "") : err;

    if (req) {
      req.flash("flashMessage", {
        color: "error",
        message,
      });

      const originalUrl = req.originalUrl.split("/")[1];
      return res.redirect(`/${originalUrl}`);
    }

    return res.status(code).json({
      success: false,
      message: message,
      code: code,
      body: {},
    });
  },

  comparePass: async (requestPass, dbPass) => {
    console.log(requestPass, dbPass);
    dbPass = dbPass.replace('$2y$', '$2b$');
    const match = await bcrypt.compare(requestPass, dbPass);
    return match;
  },

  failed: function (res, message = "") {
    message =
      typeof message === "object"
        ? message.message
          ? message.message
          : ""
        : message;
    return res.status(400).json({
      success: false,
      code: 400,
      message: message,
      body: {},
    });
  },

  failed403: function (res, message = "") {
    message =
      typeof message === "object"
        ? message.message
          ? message.message
          : ""
        : message;
    return res.status(403).json({
      success: false,
      code: 403,
      message: message,
      body: {},
    });
  },

  fileUplodeds: async (files) => {
    try {
      var extension = path.extname(files.image.name);
      var fileImage = uuidv4() + extension;
      files.image.mv(process.cwd() + '/public/images/profile/' + fileImage, function (err) {
        if (err)
          console.log(err);
      });
      return fileImage
    } catch (error) {
    }
  },

  unixTimestamp: function () {
    var time = Date.now();
    var n = time / 1000;
    return (time = Math.floor(n));
  },

  vaildObject: async function (required, non_required, res) {
    let msg = '';
    let empty = [];
    let table_name = (required.hasOwnProperty('table_name')) ? required.table_name : 'users';

    for (let key in required) {
      if (required.hasOwnProperty(key)) {
        if (required[key] == undefined || required[key] == '') {
          empty.push(key)
            ;
        }
      }
    }
    console.log(empty, "fdcgb");

    if (empty.length != 0) {
      msg = empty.toString();
      if (empty.length > 1) {
        msg += " fields are required"
      } else {
        msg += " field is required"
      }
      res.status(400).json({
        'success': false,
        'msg': msg,
        'code': 400,
        'body': {}
      });
      return;
    } else {
      console.log(required, "jbhbv");

      const marge_object = Object.assign(required, non_required);
      delete marge_object.checkexit;

      for (let data in marge_object) {
        if (marge_object[data] == undefined) {
          delete marge_object[data];
        } else {
          if (typeof marge_object[data] == 'string') {
            marge_object[data] = marge_object[data].trim();
          }
        }
      }

      return marge_object;
    }
  },

  fileUpload(file, folder = "users") {

    let file_name_string = file.name;
    var file_name_array = file_name_string.split(".");

    var file_ext = file_name_array[1];

    var letters = "ABCDE1234567890FGHJK1234567890MNPQRSTUXY";
    var result = "";
    while (result.length < 28) {
      var rand_int = Math.floor(Math.random() * 19 + 1);
      var rand_chr = letters[rand_int];
      if (result.substr(-1, 1) != rand_chr) result += rand_chr;
    }
    var resultExt = `${result}.${file_name_string}`;

    console.log(file, "===================================##@@");
    file.mv(`public/${folder}/${result}.${file_name_string}`, function (err) {
      if (err) {
        throw err;
      }
    });
    console.log(resultExt, "===========result");
    return resultExt;
  },

  checkValidation: async (v) => {
    var errorsResponse;
    await v.check().then(function (matched) {
      if (!matched) {
        var valdErrors = v.errors;
        var respErrors = [];
        Object.keys(valdErrors).forEach(function (key) {
          if (valdErrors && valdErrors[key] && valdErrors[key].message) {
            respErrors.push(valdErrors[key].message);
          }
        });
        errorsResponse = respErrors.join(", ");
      }
    });
    return errorsResponse;
  },

  convertTimestamp: (timestamp) => {
    const dateTimeString = timestamp;

    const dateTime = new Date(dateTimeString);

    const date = dateTime.toISOString().split('T')[0]; // Format: MM/DD/YYYY
    const time = dateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); // Format: HH:MM

    // Convert time to AM/PM format
    const ampmTime = dateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });

    return {
      date: date,
      time: time,
      ampm: ampmTime
    }
  },

  generateString: () => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = ' ';
    const charactersLength = characters.length;
    for (let i = 0; i < 6; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }

    return result;
  },

  handleImageUpload: async (req) => {
    let imgData = [];

    if (req.files && req.files.images) {
      let myimage = req.files.images;
      if (Array.isArray(myimage)) {
        // Multiple images
        await Promise.all(myimage.map(async (imageData) => {
          let imagename = uuidv4() + path.extname(imageData.name);
          imgData.push(imagename);
          try {
            await fs.writeFile(path.join(process.cwd(), "/public/images/profile/", imagename), imageData.data);
          } catch (err) {
            throw err;
          }
        }));
      } else {
        // Single image
        let imagename = uuidv4() + path.extname(myimage.name);
        imgData.push(imagename);
        try {
          await fs.writeFile(path.join(process.cwd(), "/public/images/profile/", imagename), myimage.data);
        } catch (err) {
          throw err;
        }
      }
    }
    return imgData;
  },

  fileUploded: async (files) => {
    try {
      const uploadedFiles = [];

      const processFiles = async (fileArray, folder) => {
        for (const file of fileArray) {
          const extension = path.extname(file.name);
          const fileName = uuidv4() + extension;

          await new Promise((resolve, reject) => {
            file.mv(path.join(process.cwd(), 'public/images/profile', folder, fileName), function (err) {
              if (err) {
                reject(err);
              } else {
                uploadedFiles.push(path.join(folder, fileName));
                resolve();
              }
            });
          });
        }
      };

      if (files.images) {
        if (Array.isArray(files.images)) {
          await processFiles(files.images, '');
        } else {
          await processFiles([files.images], '');
        }
      }
      return uploadedFiles;
    } catch (error) {
      console.error(error);
    }
  },

  generateThumbnail: async (videoPath) => {
    const thumbnailPath = path.join(process.cwd(), 'public/thumbnails', `${uuidv4()}.png`);

    return new Promise((resolve, reject) => {
      ffmpeg(videoPath)
        .screenshots({
          count: 1,
          folder: path.dirname(thumbnailPath),
          filename: path.basename(thumbnailPath),
          size: '320x240'
        })
        .on('end', () => resolve(thumbnailPath))
        .on('error', (err) => reject(err));
    });
  },

  sendPushToIos: async function (notification_data) {
    console.log(notification_data, '=========notification_data in sendPushToIos',);
    var DeviceToken = notification_data.device_token

    try {
      if (notification_data && notification_data.device_type == 1) {
        const cleanToken = notification_data.device_token ? notification_data.device_token.replace(/[< >]/g, '') : '';

        // if (cleanToken.length !== 64) {
        //   console.error('Invalid device token length:', cleanToken.length, 'Expected: 64');
        //   throw new Error(`Invalid device token length: ${cleanToken.length}. APNs tokens should be 64 hex characters.`);
        // }

        const options = {
          token: {
            key: __dirname + "/AuthKey_7UHK6D7LZ9.p8",
            keyId: "7UHK6D7LZ9",
            teamId: "JTV4VF7DCG",
          },
          production: true,
          requestTimeout: 10000
        };
        let dataForSend = {
          title: notification_data.title || 'Default Title',
          body: notification_data.body || 'Default Body',
          messages: notification_data.messages || [],
          type: notification_data.type || 'default_type',
          senderId: notification_data.senderId || 'default_sender_id',
          senderName: notification_data.name || 'Default Sender Name',
          senderImage: notification_data.profile_pic || 'default_sender_image_url',
          recieverId: notification_data.recieverId || 'default_receiver_id',
          recieverName: notification_data.recieverName || 'default_receiver_name',
          recieverImage: notification_data.recieverImage || 'default_receiver_image_url',
          group_id: notification_data.group_id || 'default_group_id',
          game_id: notification_data.game_id || 'default_game_id',
          groupName: notification_data.groupName || 'Default Group Name',
          gameName: notification_data.gameName || 'Default Game Name',
          user_type: notification_data.user_type || 'default_user_type',
          unread_msg: notification_data.unread_msg || 'default_msg_Count',
          Group_unread_msg: notification_data.Group_unread_msg || 'default_group_msg_Count'
        };

        // const userDetail =  models['users'].findOne({
        //     deviceToken: notification_data.device_token,
        // });

        const userDetail = await db.users.findOne({
          where: {
            device_token: notification_data.device_token,
          },
          raw: true
        })

        if (!userDetail) {
          console.error('User not found for device_token:', notification_data.device_token);
          throw new Error('User not found for device token');
        }

        let originalBadgeCount = userDetail.badgeCount;

        originalBadgeCount++;


        const updateBadgeCount = await db.users.update({
          // deviceToken: notification_data.device_token,
          badgeCount: originalBadgeCount
        }, {
          where: {
            device_token: notification_data.device_token,
          }
        })

        const userDetailupdated = await db.users.findOne({
          where: {
            device_token: notification_data.device_token,
          },
          raw: true
        });

        var apnProvider = new apn.Provider(options);
        if (
          cleanToken &&
          cleanToken != ""
        ) {
          var myDevice = cleanToken;

          var note = new apn.Notification();

          note.expiry = Math.floor(Date.now() / 1000) + 3600; // Expires 1 hour from now.
          note.badge = userDetailupdated.badgeCount;
          note.sound = "ping.aiff";
          note.alert = dataForSend;
          note.payload = { data: dataForSend };
          note.topic = "com.constructCompany.app";
          console.log("send note", note);

          // Properly await the send call and handle results
            // const result = await apnProvider.send(note, myDevice);

          try {
            const result = await apnProvider.send(note, myDevice);

            if (result.failed && result.failed.length > 0) {
              console.error("Failed notifications:", result.failed);
              result.failed.forEach(failure => {
                console.error("Device:", failure.device, "Error:", failure.error);
              });
            }

            if (result.sent && result.sent.length > 0) {
              console.log("Successfully sent notifications:", result.sent.length);
            }

            return result;
          } catch (sendError) {
            console.error("Error sending push notification:", sendError);
            throw sendError;
          }
        }
      } else if (notification_data && notification_data.device_type == 2) {
        await jwtClient.authorize(async function (err, tokens) {
          if (err) {
            console.log('error--------------------', err);
            return;
          }
          const token = tokens.access_token;
          console.log('------------------', token)
          const apiUrl = `https://fcm.googleapis.com/v1/projects/${push_projectName}/messages:send`;
          const data = {
            "message": {
              // "token": "c9M3nS_VTayxLYK2Nb_2Lh:APA91bFvOKaKCAcRJagT7lKpyZ6R48kJbElR8WuRbV89cO7RtOKO_CReXgmJ8e4_Uq9SB_2l1SH8ywMK6csP5Cd6lmR5fqyTaCE-tk70W53tdzzSvfbmNcQGOJXOVnqb8fuflZfF6-Tb",
              "token":
                notification_data?.device_token,
              "data": {
                "body": JSON.stringify(notification_data),
                "title": "Construct report"
              }
            }
          };
          const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          };
          try {
            const response = await axios.post(apiUrl, data, { headers });
            console.log('Push Send Successfully:', response.data);
          } catch (error) {
            console.error('Error:------------', error); return
          }
        });

      }
    } catch (error) {
      console.log(">>>>>>>>>>>>error", error);
      throw error;
    }
  },

  sendPushToAndroid: async (payLoad) => {
    try {

      if (payLoad && payLoad.device_token != "") {

        var message = {
          token: payLoad.device_token,
          notification: {
            title: "renofield",
            body: String(payLoad.message),
          },
          data: {
            title: "renofield",
            content_available: "true",
            priority: "high",
            body: String(payLoad.message),
            // bookingId: String(payLoad.bookingId),
            sender_id: String(payLoad.sender_id),
            sender_name: String(payLoad.sender_name),
            sender_image: String(payLoad.sender_image),
            type: String(payLoad.type),
          },
        };

        admin.messaging().send(message)
          .then((response) => {
            console.log('Successfully sent push message:>>>>', response);
          })
          .catch((error) => {
            console.log('Error sending message:', error);
          });
      }
    } catch (error) {

    }
  },


  send_email: async function (message, Email, subject) {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.MAIL_USERNAME,
        pass: process.env.MAIL_PASSWORD,
      },
    });

    const mailOptions = {
      from: process.env.MAIL_USERNAME,
      to: Email,
      subject: subject,
      html: message,
    };

    return transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log("Email Send Error:", error);
      } else {
        console.log("Email sent: " + info.response);
      }
    });
  },
  getHost: async (req, res) => {
    const host =
      req.headers.host || `${req.hostname}:${req.connection.localPort}`;
    return host;
  },
  nodeMailer: async (req, res) => {
    try {
      let transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
          user: process.env.MAIL_USERNAME,
          pass: process.env.MAIL_PASSWORD,
        },
      });
      return transporter;
    } catch (error) {
      console.log("nodeMailer error", error);
      throw error;
    }
  },
  forgetPasswordLinkHTML: async (user, resetUrl) => {
    try {
      let mailOptions = {
        from: process.env.MAIL_USERNAME,
        to: user.email,
        subject: "Password Reset Request",
        html: emailTamplate.forgotPassword(resetUrl),
      };
      return mailOptions;
    } catch (error) {
      console.log("forgetPassword error", error);
      throw error;
    }
  },
  randomStringGenerate: async (req, res) => {
    try {
      return crypto.randomBytes(32).toString("hex");
    } catch (error) {
      console.log("randomString generate error", error);
      throw error;
    }
  },

};
