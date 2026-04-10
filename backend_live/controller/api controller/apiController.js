const db = require('../../models')
const bcrypt = require('bcrypt');
// const { v4: uuidv4 } = require('uuid');
// const path = require('path');
const helper = require("../../helpers/helper");
const jwt = require('jsonwebtoken');
const { Validator } = require("node-input-validator");
const sequelize = require("sequelize");
const { Op } = sequelize;
const constants = require("../../config/constants");
const { workerData } = require("worker_threads");
const secretKey = constants.jwtSecretKey;
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { log, error } = require("console");
const { access } = require('fs');
const moment = require('moment-timezone');


const axios = require('axios');
var fcmfile = require('../../helpers/construct-report-61015fdc9ff5.json')
const { google } = require('googleapis');
const { Where } = require('sequelize/lib/utils');
const { raw } = require('express');
const { promises } = require('dns');
const { title } = require('process');
const SCOPES = ['https://www.googleapis.com/auth/cloud-platform'];
var push_projectName = "construct-report"
var jwtClient = new google.auth.JWT(
    fcmfile.client_email,
    null,
    fcmfile.private_key,
    SCOPES,
    null
);

///twillio////
const accountSid = process.env.AccountSid
const authToken = process.env.AuthToken

const client = require('twilio')(accountSid, authToken);
///


db.daily_reports.hasMany(db.site_safety, { foreignKey: 'daily_reports_id' });
db.site_safety.hasMany(db.safety_images, { foreignKey: 'site_safety_id' })
db.daily_reports.hasMany(db.worker_on_site, { foreignKey: 'daily_reports_id' });
db.worker_on_site.belongsTo(db.workers, { foreignKey: 'user_id' })
db.worker_on_site.belongsTo(db.users, { foreignKey: 'user_id' })
db.daily_reports.hasMany(db.work_progress, { foreignKey: 'daily_reports_id' });
db.work_progress.hasMany(db.work_progress_images, { foreignKey: 'work_progress_id' })
db.daily_reports.hasMany(db.delays, { foreignKey: 'daily_reports_id', as: 'delay' });
db.delays.hasMany(db.delay_images, { foreignKey: 'delay_id' })
db.delays.hasMany(db.daily_causes, { foreignKey: 'delays_id' })
db.daily_causes.belongsTo(db.delay_check, { foreignKey: 'delay_cause_id' })
db.daily_reports.hasMany(db.extra_work, { foreignKey: 'daily_reports_id' });
db.extra_work.hasMany(db.extra_work_images, { foreignKey: 'extra_work_id' })
db.daily_reports.hasMany(db.material_delivery, { foreignKey: 'daily_reports_id' });
db.material_delivery.hasMany(db.materail_delivery_images, { foreignKey: 'material_delivery_id' })
db.daily_reports.hasMany(db.quality_control, { foreignKey: 'daily_reports_id' });
db.quality_control.hasMany(db.quality_control_image, { foreignKey: 'quality_control_id' })
db.daily_reports.hasMany(db.general_notes, { foreignKey: 'daily_reports_id', as: 'generalNotes', });
db.general_notes.hasMany(db.general_notes_images, { foreignKey: 'general_notes_id' })
db.users.hasOne(db.project_workers, { foreignKey: 'worker_id' })
db.project_details.hasOne(db.project_workers, { foreignKey: 'project_id' })
db.project_workers.belongsTo(db.users, { foreignKey: 'worker_id' })
db.users.hasOne(db.company_details, { foreignKey: 'user_id' })
db.daily_reports.hasMany(db.rental_items, { foreignKey: 'daily_reports_id', });
db.rental_items.hasMany(db.rental_items_image, { foreignKey: 'rental_items_id' })
db.notifications.belongsTo(db.users, { foreignKey: 'user_by' })
db.notifications.belongsTo(db.project_details, { foreignKey: 'project_id' })

db.worker_on_site.belongsTo(db.daily_reports, { foreignKey: 'daily_reports_id', as: 'daily_report' });
db.daily_reports.belongsTo(db.project_details, { foreignKey: 'project_id', as: 'project' });
db.daily_reports.belongsTo(db.company_details, { foreignKey: 'user_id', as: 'userdata' });



const fetchMedia = async (model, foreignKey, ids, descriptions = [], nameData = []) => {
    if (!ids.length) return [];

    const mediaRecords = await model.findAll({
        attributes: ['id', 'created_at', 'image', [foreignKey, 'ref_id']],
        where: { [foreignKey]: ids },
        order: [['id', 'DESC']],
        raw: true
    });

    // Create a map for descriptions and nameData by ID
    const descriptionMap = {};
    const nameMap = {};

    ids.forEach((id, index) => {
        descriptionMap[id] = descriptions[index];
        nameMap[id] = nameData[index];
    });

    const results = mediaRecords.map((media) => ({
        id: media.id,
        media: media.image,
        date: media.created_at || "",
        description: descriptionMap[media.ref_id] || "",
        area_name: nameMap[media.ref_id] || ""
    }));

    return results;
};


module.exports = {

    checkEmaiPhoneV1: async (req, res) => {
        try {
            var findemail = await db.users.findOne({
                where: {
                    [Op.or]: [{
                        email: req.body.email
                    }, {
                        phone_number: req.body.phone_number || ''
                    }],

                },
                raw: true,
                nest: true
            })

            if (findemail) {
                if (findemail.email == req.body.email == true) {
                    return helper.error(res, "Email is already exists")
                }

                if (findemail.phone_number == req.body.phone_number == true || '') {
                    return helper.error(res, "Phone number is already exists")
                }
            }
            return helper.success(res, "Email and phone number is unique")

        } catch (error) {
            return helper.error(res, error)
        }
    },
    checkEmaiPhone: async (req, res) => {
        try {
            const { email, phone_number, country_code } = req.body;

            // Ensure country code starts with '+'
            const cc = country_code.startsWith('+') ? country_code : `+${country_code}`;
            const fullPhoneNumber = `${cc}${phone_number}`;

            // 1. Check if email or phone already exists in DB
            const findUser = await db.users.findOne({
                where: {
                    [Op.or]: [
                        { email: email },
                        {
                            [Op.and]: [
                                { phone_number: phone_number }
                            ]
                        }
                    ],
                },
                raw: true,
                nest: true,
            });

            if (findUser) {
                if (findUser.email === email) {
                    return helper.error(res, "Email already exists");
                }

                if (findUser.phone_number === phone_number) {
                    return helper.error(res, "Phone number already exists");
                }
            }

            // 2. Validate phone number with Twilio Lookup API
            try {
                const phone = await client.lookups.v1
                    .phoneNumbers(fullPhoneNumber)
                    .fetch({ type: ["carrier"] });

                // Optional: restrict to mobile numbers only
                if (phone.carrier && phone.carrier.type !== "mobile") {
                    return helper.error(res, "Invalid phone number");
                }
            } catch (twilioError) {
                console.error("❌ Twilio Lookup Error:", twilioError);
                return helper.error(res, "Invalid phone number");
            }

            // 3. If everything is fine
            return helper.success(res, "Email and phone number are unique and valid");
        } catch (error) {
            console.error("checkEmaiPhone error:", error);
            return helper.error(res, "Something went wrong");
        }
    },

    sign_up: async (req, res) => {
        try {

            const v = new Validator(req.body, {
                first_name: "required|string",
                last_name: "required|string",
                email: "required|email",
                password: "required|string",
                country_code: "required|string",
                phone_number: "required|string",
                device_type: "required|string", //1=>android, 2=>iOS
                device_token: "required|string",
                role: "required|string",
            });

            let errorsResponse = await helper.checkValidation(v);
            if (errorsResponse) {
                return await helper.failed(res, errorsResponse);
            }

            var findemail = await db.users.findOne({
                where: {
                    [Op.or]: [{
                        email: req.body.email
                    }, {
                        phone_number: req.body.phone_number || ''
                    }],

                },
                raw: true,
                nest: true
            })

            if (findemail) {
                if (findemail.email == req.body.email == true) {
                    return helper.error(res, "Email is already exists")
                }

                if (findemail.phone_number == req.body.phone_number == true || '') {
                    return helper.error(res, "Phone Number is all ready exits")
                }
            }
            const image = await helper.fileUplodeds(req.files)

            const hashpassword = await bcrypt.hash(req.body.password, 10);

            let time = helper.unixTimestamp();

            const phone_number = `+${req.body.country_code}${req.body.phone_number}`;

            try {
                const sendOtp = await client.verify.v2.services.create({ friendlyName: "Renofield", codeLength: 6 });

                const verification = await client.verify.v2
                    .services(sendOtp.sid)
                    .verifications.create({
                        to: phone_number,
                        channel: 'sms'
                    });

                req.body.otp = sendOtp.sid;
            } catch (twilioError) {
                console.error("Twilio error:", twilioError);

                if (twilioError.code === 60200) {
                    return helper.failed(res, "Invalid phone number.", {});
                }

                return helper.failed(res, "Failed to send OTP. Please try again later.", {});
            }

            let user = await db.users.create({
                first_name: req.body.first_name,
                last_name: req.body.last_name,
                email: req.body.email,
                phone_number: req.body.phone_number,
                country_code: req.body.country_code ? req.body.country_code : "+1",
                image: image,
                password: hashpassword,
                device_type: req.body.device_type,
                device_token: req.body.device_token,
                lat: req.body.lat ? req.body.lat : "",
                lng: req.body.lng ? req.body.lng : "",
                otp: req.body.otp,
                login_time: time,
                role: req.body.role,
            });
            const logo = await helper.fileUplodeds(req.files)

            let company_details = await db.company_details.create({
                user_id: user.id,
                company_name: req.body.company_name,
                company_size: req.body.company_size,
                industry_id: req.body.industry_id,
                logo: logo

            })

            let token = jwt.sign(
                {
                    id: user.id,
                    email: user.email,
                    phone_number: user.phone_number,
                    login_time: time
                },
                secretKey
            );
            user = user.toJSON(); // Convert user instance to plain object
            user.token = token;
            user.company_details = company_details;
            return helper.success(res, "Account successfully created", user);
        } catch (error) {
            console.log(error);
        }
    },

    login: async (req, res) => {
        try {
            const v = new Validator(req.body, {
                email: "required|string",
                password: "required|string",
                device_token: "required|string",
                device_type: "required|integer",
            });
            let errorsResponse = await helper.checkValidation(v);
            if (errorsResponse) {
                return await helper.failed(res, errorsResponse);
            }

            // Check for user based on email
            let user = await db.users.findOne({
                where: {
                    email: req.body.email,
                },
            });

            if (!user) {
                return helper.failed(res, "User Does Not Exist", {});
            }

            // Check user's role and include project_workers if role is 2
            if (user.role === 2) {
                user = await db.users.findOne({
                    include: [
                        {
                            model: db.project_workers,
                            // where: {
                            //     job_type: 1,
                            // },
                        },
                    ],
                    where: {
                        email: req.body.email,
                        role: 2,
                    },
                });
                if (!user) {
                    return helper.failed(res, "You have not login Access", {});
                }
            }

            let checkPassword = await helper.comparePass(req.body.password, user.password);
            if (!checkPassword) {
                throw "Please enter correct password!";
            }

            // Check subscription expiry or missing end_date
            const currentDate = new Date();

            if (
                user.role == 1 &&
                (!user.end_date || new Date(user.end_date) < currentDate)
            ) {
                await db.users.update(
                    {
                        subscription_type: 0,
                        is_subscription: 0
                    },
                    {
                        where: { id: user.id }
                    }
                );

                // Keep response data in sync
                user.subscription_type = 0;
                user.is_subscription = 0;
            }

            let time = helper.unixTimestamp();
            await db.users.update({
                login_time: time,
                device_token: req.body.device_token,
                device_type: req.body.device_type
            }, {
                where: {
                    id: user.id
                }
            });
            let token = jwt.sign(
                {
                    id: user.id,
                    email: user.email,
                    phone_number: user.phone_number,
                    login_time: time
                },
                secretKey
            );
            user = user.toJSON(); // Convert user instance to plain object
            user.token = token;

            let CompanyDetail = await db.company_details.findOne({
                attributes: {
                    include: [
                        [
                            sequelize.literal(`COALESCE((SELECT name FROM category WHERE category.id = company_details.industry_id), '')`),
                            "industry_type",
                        ],
                        [
                            sequelize.literal(`COALESCE((SELECT name FROM roles WHERE roles.id = 1), '')`),
                            "role_name"
                        ]
                    ]
                },
                where: {
                    [sequelize.Op.or]: [
                        { id: user.company_id }, // Assuming `id` is the primary key in `company_details`
                        { user_id: user.id } // Assuming `user_id` is a column in `company_details`
                    ]
                },
                raw: true,
                nest: true
            });

            user.company_details = CompanyDetail;

            return helper.success(res, "Login successfully.", user);
        } catch (err) {
            console.log(err);
            return helper.failed(res, err);
        }
    },

    logins: async (req, res) => {
        try {
            const v = new Validator(req.body, {
                email: "required|string",
                password: "required|string",
                device_token: "required|string",
                device_type: "required|integer",
            });
            let errorsResponse = await helper.checkValidation(v);
            if (errorsResponse) {
                return await helper.failed(res, errorsResponse);
            }

            let user = await db.users.findOne({

                where: {
                    email: req.body.email,
                },
            });


            if (!user) {
                return helper.failed(res, "User Does Not Exist", {});
            }

            if (user.role === 2) {
                user = await db.users.findOne({
                    include: [
                        {
                            model: db.project_workers,
                            where: {
                                job_type: 1,
                            },
                        },
                    ],
                    where: {
                        email: req.body.email,
                        role: 2,
                    },
                });
                if (!user) {
                    return helper.failed(res, "You have not login Access", {});
                }
            }
            if (!user) {
                return helper.failed(res, "User not exist's", {});
            }
            let checkPassword = await helper.comparePass(req.body.password, user.password);
            if (!checkPassword) {
                throw "Please enter correct password!";
            }
            let time = helper.unixTimestamp();
            await db.users.update({
                login_time: time,
                device_token: req.body.device_token,
                device_type: req.body.device_type
            }, {
                where: {
                    id: user.id
                }
            });
            let token = jwt.sign(
                {
                    id: user.id,
                    email: user.email,
                    phone_number: user.phone_number,
                    login_time: time
                },
                secretKey
            );
            user = user.toJSON(); // Convert user instance to plain object
            user.token = token;

            let CompanyDetail = await db.company_details.findOne({
                attributes: {
                    include: [
                        [
                            sequelize.literal(`COALESCE((SELECT name FROM category WHERE category.id = company_details.industry_id), '')`),
                            "industry_type",
                        ],
                        [
                            sequelize.literal(`COALESCE((SELECT name FROM roles WHERE roles.id =1), '')`),
                            "role_name"
                        ]
                    ]
                },
                where: {
                    [sequelize.Op.or]: [
                        { company_id: user.company_id },
                        { user_id: user.id }
                    ]
                },
                raw: true, nest: true
            })

            user.CompanyDetail = CompanyDetail

            return helper.success(res, "Login successfully.", user);
        } catch (err) {
            console.log(error);
            return helper.failed(res, err);
        }
    },

    logout: async (req, res) => {
        try {

            const logout = await db.users.update({
                deviceType: 0,
                deviceToken: "",
                login_time: 0,
            }, {
                where: {
                    id: req.user.id,
                },
            });
            return helper.success(res, "LogOut Succesfully");
        } catch (error) {
            return helper.error(res, error);
        }
    },

    verifyotp: async (req, res) => {
        try {
            const v = new Validator(req.body, {
                otp: 'required|integer',
            });

            let errorsResponse = await helper.checkValidation(v);
            if (errorsResponse) {
                return helper.failed(res, errorsResponse);
            }

            let profile = await db.users.findOne({
                where: { id: req.user.id },
                raw: true,
            });

            if (!profile) {
                return helper.failed(res, "User not found.");
            }

            const verifySid = profile.otp;
            const phone_number = `+${profile.country_code}${profile.phone_number}`;

            const checkOtp = await client.verify.v2.services(verifySid)
                .verificationChecks
                .create({
                    to: phone_number,
                    code: req.body.otp
                });

            if (checkOtp.status !== 'approved') {
                return helper.failed(res, "Invalid OTP. Please enter the correct code.");
            }

            await db.users.update({
                otp: 0,
                otp_verified: 1,
            }, {
                where: { id: req.user.id },
            });

            let find_user = await db.users.findOne({
                where: { id: req.user.id },
                raw: true,
            });

            return helper.success(res, "OTP matched successfully", find_user);

        } catch (error) {
            console.error("OTP Verification Error:", error);

            // Handle Twilio-specific error safely
            const errorMessage = error?.message || "Something went wrong";
            return helper.failed(res, errorMessage);
        }
    },


    resendOtp: async (req, res) => {
        try {

            let find_user = await db.users.findOne({
                where: {
                    id: req.user.id
                }, raw: true
            });

            const phone_number = `+${find_user.country_code}${find_user.phone_number}`;

            try {
                const sendOtp = await client.verify.v2.services.create({ friendlyName: "Renofield", codeLength: 6 });

                const verification = await client.verify.v2
                    .services(sendOtp.sid)
                    .verifications.create({
                        to: phone_number,
                        channel: 'sms'
                    });

                req.body.otp = sendOtp.sid;
            } catch (twilioError) {
                console.error("Twilio error:", twilioError);

                if (twilioError.code === 60200) {
                    return helper.failed(res, "Invalid phone number.", {});
                }

                return helper.failed(res, "Failed to send OTP. Please try again later.", {});
            }

            if (find_user) {
                let update_otp = await db.users.update({
                    otp: req.body.otp,
                    otp_verified: 0

                }, {
                    where: {
                        id: find_user.id
                    }

                });

                let findUser = await db.users.findOne({
                    where: {
                        id: req.user.id
                    }
                });

                return await helper.success(res, "Resend OTP successfully", findUser);
            } else {

                return helper.failed(res, "Something went wrong");
            }

        } catch (error) {
            helper.error(res, error)
        }
    },

    getprofile: async (req, res) => {
        try {


            const profile = await db.users.findOne({
                include: {
                    model: db.company_details
                },
                where: {
                    id: req.user.id,
                },
            });

            const currentDate = new Date();

            if (
                profile.role == 1 &&
                (!profile.end_date || new Date(profile.end_date) < currentDate)
            ) {
                await db.users.update(
                    {
                        subscription_type: 0,
                        is_subscription: 0
                    },
                    {
                        where: { id: profile.id }
                    }
                );

                // Keep response data in sync
                profile.subscription_type = 0;
                profile.is_subscription = 0;
            }
            // console.log(profile, ">>>>>>>>>>>>>>>>>>profile");

            return helper.success(res, "User Profile Get Succesfully", profile);
        } catch (error) {
            return helper.error(res, error);
        }
    },

    editprofile: async (req, res) => {
        try {
            var folder = "users";

            var image = await helper.fileUplodeds(req.files);

            req.body.image = image;

            const update = await db.users.update(req.body, {
                where: {
                    id: req.user.id,
                },
                raw: true,
            });

            let updateduser = await db.users.findOne({
                where: {
                    id: req.user.id,
                },
            });

            updateduser.password = undefined;

            return helper.success(res, "Profile Updated Succesfully", updateduser);
        } catch (error) {
            return helper.error(res, error);
        }
    },

    changePassword: async (req, res) => {
        try {
            const pwd = new Validator(req.body, {
                oldPassword: "required",
                newPassword: "required",

            });
            pwd.check().then(function (matched) {
                if (!matched) {
                    res.status(422).send(pwd.errors);
                }
            });
            const pwddata = await db.users.findOne({ where: { email: req.user.email, }, });
            const compairPass = bcrypt.compareSync(req.body.oldPassword, pwddata.password);
            if (compairPass) {
                const bcryptnewPassword = bcrypt.hashSync(req.body.newPassword, 10);
                const createpwd = await db.users.update(
                    {
                        password: bcryptnewPassword,
                    },
                    {
                        where: {
                            email: req.user.email,
                        },
                        raw: true,
                    }
                );
                const datta = await db.users.findOne({
                    where: {
                        email: req.user.email,
                    },
                });
                return helper.success(res, "User password has been update successfully", datta);
            }
            else {

                return helper.failed(res, 'Old Password is wrong ')
            }

        }
        catch (error) {
            helper.error(res, error)
        }
    },

    // forgotpassword: async (req, res) => {
    //     try {
    //         const pwd = new Validator(req.body, {
    //             email: "required",
    //         });
    //         pwd.check().then(function (matched) {
    //             if (!matched) {
    //                 res.status(422).send(pwd.errors);
    //             }
    //         });

    //         const check_email = await db.users.findOne({
    //             where: {
    //                 email: req.body.email
    //             }
    //         });

    //         if (!check_email) {

    //             let msg = 'Please Check your email and try again!!!!';
    //             return helper.error(res, msg);
    //         }

    //         let ran_token = Math.random().toString(36).substring(2, 25);

    //         let save_data = await db.users.update({
    //             forgotPasswordHash: ran_token,
    //             created_at: helper.unixTimestamp(),
    //         }, {
    //             where: { id: check_email.id },
    //         });
    //         let forgotPasswordUrl = "" + ran_token;
    //         var baseUrl = req.protocol + '://' + req.get('host') + '/resetPassword/' + check_email.dataValues.id + '/' + forgotPasswordUrl;

    //         let forgot_password_html = 'Hello ' + check_email.dataValues.name + ',<br> Your Forgot Password Link is: <a href="' + baseUrl + '"><u>CLICK HERE TO RESET PASSWORD </u></a>. <br><br><br> Regards,<br> Task Off';


    //         // var transporter = nodemailer.createTransport({
    //         //   host: "smtp.mailtrap.io",
    //         //   port: 2525,
    //         //   auth: {
    //         //     user: "ed3eb2cc632da9",
    //         //     pass: "046f0c96756279"
    //         //   }
    //         // });

    //         // // send mail with defined transport object
    //         // let info = await transporter.sendMail({
    //         //   from: '"Task off " mailto:taskoff@example.com',
    //         //   to: requestData.email,
    //         //   subject: "Task off | Forget Password Link ",
    //         //   text: "Hello world?",
    //         //   html: forgot_password_html,
    //         // });

    //         // console.log("Message sent: %s", info.messageId);
    //         return helper.success(res, "Email sent. Please Check your Email.", baseUrl)
    //     } catch (error) {
    //         console.log(error);
    //     }
    // },
    accountDelete: async (req, res) => {
        try {
            res.render("deleteAcount");
        } catch (error) {
            console.log(error, "error");
            return helper.error(res, error.message);
        }
    },
    termsAndConditions: async (req, res) => {
        try {

            let terms = await db.cms.findOne({
                where: { id: 1 }, raw: true
            });

            res.render("users/terms", { terms });
        } catch (error) {
            console.log(error);
            return await helper.failed(res, error);
        }
    },
    privacyPolicy: async (req, res) => {
        try {

            let privacyPolicy = await db.cms.findOne({
                where: { id: 2 }, raw: true
            });

            res.render("users/privacy", { privacyPolicy });
        } catch (error) {
            console.log(error);
            return await helper.failed(res, error);
        }
    },

    // resetPassword: async (req, res) => {
    //     try {
    //         let token = req.params.ran_token;
    //         let user_id = req.params.id;
    //         let checkToken = await db.users.findOne({
    //             where: { forgotPasswordHash: token }, raw: true
    //         });
    //         if (checkToken) {
    //             res.render("users/forgot_password", { 'token': token, 'id': user_id, 'tokenFound': 1 });
    //         } else {
    //             res.render("users/forgot_password", { 'token': token, 'id': user_id, 'tokenFound': 0 });
    //         }
    //     } catch (error) {
    //         console.log(error);
    //         return await helper.failed(res, error);
    //     }
    // },

    // updateResetPassword: async (req, res) => {
    //     try {
    //         let token = req.body.token;
    //         let check_token = await db.users.findOne({
    //             where: { forgotPasswordHash: token }
    //         });
    //         if (check_token) {
    //             const required = {
    //                 password: req.body.password,
    //                 confirm_password: req.body.confirm_password
    //             };
    //             const nonRequired = {};
    //             let requestData = await helper.vaildObject(required, nonRequired);
    //             if (requestData.password != '') {
    //                 var finalPass = bcrypt.hashSync(req.body.password, 10);
    //             }
    //             let update_password = await db.users.update({
    //                 password: finalPass,
    //                 updated_at: helper.unixTimestamp(),
    //                 forgotPasswordHash: ''
    //             }, {
    //                 where: {
    //                     forgotPasswordHash: token
    //                 }
    //             });
    //             res.render("users/success_page", {
    //                 msg: "Password Change successfull"
    //             });
    //             // helper.success(res, 'Password changed successfully' )
    //         } else {
    //             res.render("users/forgot_password", { 'token': 0, 'id': 0, 'tokenFound': 0 });

    //         }
    //     } catch (error) {
    //         helper.error(res, error)
    //     }
    // },

    cms: async (req, res) => {
        try {
            const v = new Validator(req.body, {
                status: 'required',
            });
            v.check().then((matched) => {
                if (!matched) {
                    res.status(422).send(v.errors);
                }
            });
            let msg = ""
            if (req.body.status == 1) {
                msg = "terms & condition page fetch succesfully."
                const userss = await db.cms.findOne({
                    attributes: ['title'],
                    attributes: ['content'],
                    where: {
                        id: 1
                    }
                });
                return helper.success(res, msg, userss);
            } else if (req.body.status == 2) {
                msg = "privacy policy page fetch succesfully."
                const userss = await db.cms.findOne({
                    attributes: ['title'],
                    attributes: ['content'],
                    where: {
                        id: 2
                    }
                });
                return helper.success(res, msg, userss);
            }
            else if (req.body.status == 3) {
                msg = "About Us page fetch succesfully."
                const userss = await db.cms.findOne({
                    attributes: ['title'],
                    attributes: ['content'],
                    where: {
                        id: 2
                    }
                });
                return helper.success(res, msg, userss);
            }
        } catch (error) {
            helper.error(res, error)
        }
    },

    notificationStatus: async (req, res) => {
        try {
            let updateNotification = await db.users.update({
                is_notification: req.body.is_notification
            }, {
                where: {
                    id: req.user.id
                }
            })

            let findData = await db.users.findOne({ where: { id: req.user.id } })

            return helper.success(res, "Notification status update successFully", findData)
        } catch (error) {
            console.log(error);
            return helper.error(res, error)
        }
    },

    notificationList: async (req, res) => {
        try {
            let findList = await db.notifications.findAll({
                include: [
                    {
                        model: db.users,
                        attributes: [`id`, `first_name`, `last_name`, `image`]
                    },
                    {
                        model: db.project_details,
                    }
                ],
                where: {
                    user_to: req.user.id,
                    is_read: 0
                }
            })


            return helper.success(res, "Notification Listing", findList)
        } catch (error) {
            console.log(error);
            return helper.error(res, error)
        }
    },

    isRead: async (req, res) => {
        try {
            await db.notifications.update({
                is_read: 1
            }, {
                where: {
                    user_to: req.user.id,
                }
            })
            return helper.success(res, "Notification read", {})
        } catch (error) {
            console.log(error);
            return helper.error(res, error)
        }
    },

    /*----------------------------Company---Industry-listing-------------------------------*/

    industryListing: async (req, res) => {
        try {
            let IndustryObj = await db.category.findAll({
                order: [['id', 'DESC']]
            });
            return helper.success(res, "Industry Listing", IndustryObj)
        } catch (error) {
            return helper.error(res, error)
        }
    },

    roleListing: async (req, res) => {
        try {
            let roleData = await db.roles.findAll({
                order: [['id', 'DESC']]
            })
            return helper.success(res, "Roles Listing", roleData)
        } catch (error) {
            console.log(error);
            return helper.error(res, error)
        }
    },

    getCompany: async (req, res) => {
        try {
            let companyObj = await db.company_details.findAll({
                attributes: {
                    include: [
                        [
                            sequelize.literal(`COALESCE((SELECT name FROM category WHERE category.id = company_details.industry_id), '')`),
                            "industry_type",
                        ],
                        [
                            sequelize.literal(`COALESCE((SELECT name FROM roles WHERE roles.id = company_details.role_id), '')`),
                            "Role"
                        ]
                    ]
                },
                where: {
                    [Op.or]: [
                        { user_id: req.user.id },
                        { id: req.query.company_id }
                    ]
                }

            })
            return helper.success(res, "Company Details", companyObj)
        } catch (error) {
            console.log(error);
            return helper.error(res, error)
        }
    },

    editCompany: async (req, res) => {
        try {
            console.log(req.files, "dddddddddddddd");
            // return
            const logo = await helper.fileUplodeds(req.files)
            let updateCompany = await db.company_details.update({
                company_name: req.body.company_name,
                company_size: req.body.company_size,
                industry_id: req.body.industry_id,
                role_id: req.body.role_id,
                role_type: req.body.role_type,
                logo: logo
            }, {
                where: {
                    user_id: req.user.id
                }
            })
            return helper.success(res, "Company Detail Updated SuccessFully", updateCompany)

        } catch (error) {
            return helper.error(res, error)
        }
    },

    /*---------------------------------Project---------------------------------------------*/


    addProject: async (req, res) => {
        try {

            const v = new Validator(req.body, {
                workers: "required",
                project_name: "required|string",
                project_address: "required|string",
                project_latitude: "required|string",
                project_longitude: "required|string",
                project_country: "required|string",
                project_city: "required|string",
                province: "required|string",
                postal_code: "required",
                project_status: "required",
            });
            const checkProjectName = await db.project_details.findOne({
                where: {
                    project_name: req.body.project_name
                }
            })
            if (checkProjectName) {
                return helper.failed(res, "Project name already exist use another name")
            }

            let errorsResponse = await helper.checkValidation(v);
            if (errorsResponse) {
                return await helper.failed(res, errorsResponse);
            }

            const image = await helper.fileUplodeds(req.files);

            let findUser = await db.users.findOne({ where: { id: req.user.id } });

            if (!findUser) {
                return helper.failed(res, "User not found");
            }

            // Check if subscription type is 1 and user already has a project
            if (findUser.subscription_type == 0) {
                let existingProjects = await db.project_details.count({
                    where: { user_id: req.user.id }
                });

                if (existingProjects >= 1) {
                    return helper.failed(res, "Subscription plan allows only one project.");
                }
            }

            if (findUser.subscription_type == 1) {
                let existingProjects = await db.project_details.count({
                    where: { user_id: req.user.id }
                });

                if (existingProjects >= 10) {
                    return helper.failed(res, "Subscription plan allows only ten project.");
                }
            }



            let projectDetail = await db.project_details.create({
                user_id: req.user.id,
                company_id: req.body.company_id,
                workers: req.body.workers,
                project_name: req.body.project_name,
                project_number: req.body.project_number,
                project_address: req.body.project_address,
                project_latitude: req.body.project_latitude,
                project_longitude: req.body.project_longitude,
                project_country: req.body.project_country,
                project_city: req.body.project_city,
                province: req.body.province,
                start_date: req.body.start_date,
                postal_code: req.body.postal_code,
                end_date: req.body.end_date,
                project_status: req.body.project_status,
                project_image: image
            });

            return helper.success(res, "Project added successfully", projectDetail);
        } catch (error) {
            console.log(error);
            return helper.error(res, error);
        }
    },

    projectListing: async (req, res) => {
        try {
            let projectObj = await db.project_details.findAll({ where: { user_id: req.user.id }, order: [['id', 'DESC']] })

            let findProject = await db.project_details.findAll({
                include: {
                    model: db.project_workers,
                    where: {
                        worker_id: req.user.id,
                        job_type: 1
                    }
                },
                order: [['id', 'DESC']]
            })
            let data = {
                projectObj: projectObj,
                findProject: findProject
            }
            return helper.success(res, "Project Listing", data)
        } catch (error) {
            return helper.error(res, error)
        }
    },

    addWorker: async (req, res) => {
        try {

            const { phone_number, country_code } = req.body;
            const cc = country_code.startsWith('+') ? country_code : `+${country_code}`;
            const fullPhoneNumber = `${cc}${phone_number}`;

            // try {
            //     const phone = await client.lookups.v1
            //         .phoneNumbers(fullPhoneNumber)
            //         .fetch({ type: ["carrier"] });

            //     // Optional: restrict to mobile numbers only
            //     if (phone.carrier && phone.carrier.type !== "mobile") {
            //         return helper.error(res, "Invalid phone number");
            //     }
            // } catch (twilioError) {
            //     console.error("❌ Twilio Lookup Error:", twilioError);
            //     return helper.error(res, "Invalid phone number");
            // }

            const image = await helper.fileUplodeds(req.files)
            const hashpasswor = await bcrypt.hash(req.body.password, 10);
            var findemail = await db.users.findOne({
                where: {
                    [Op.or]: [{
                        email: req.body.email
                    }, {
                        phone_number: req.body.phone_number || ''
                    }],

                },
                raw: true,
                nest: true
            })
            if (findemail) {
                if (req.body.phone_number && findemail?.phone_number == req.body.phone_number) {
                    return helper.error(res, "Phone number already exists for another worker")
                }

                if (findemail?.email == req.body.email) {
                    return helper.error(res, "Email already Exists!")
                }
            }


            // if (findemail) {
            //     if (findemail.email == req.body.email == true) {
            //         return helper.error(res, "Email is already exists")
            //     }

            //     if (findemail.phone_number == req.body.phone_number == true || '') {
            //         return helper.error(res, "Phone Number is all ready exits")
            //     }
            // }


            let findUser = await db.users.findOne({ where: { id: req.user.id } });

            if (!findUser) {
                return helper.failed(res, "User not found");
            }

            // Check if subscription type is 1 and user already has a project
            if (findUser.subscription_type == 0) {
                let existingWorker = await db.users.count({
                    where: { company_id: req.body.company_id }
                });

                if (existingWorker >= 1) {
                    return helper.failed(res, "Subscription plan allows only one Worker add.");
                }
            }

            if (findUser.subscription_type == 1) {
                let existingWorker = await db.users.count({
                    where: { company_id: req.body.company_id }
                });

                if (existingWorker >= 2) {
                    return helper.failed(res, "Subscription plan allows only two Worker add.");
                }
            }
            if (findUser.subscription_type == 2) {
                let existingWorker = await db.users.count({
                    where: { company_id: req.body.company_id }
                });

                // if (existingWorker >= 5) {
                //     return helper.failed(res, "Subscription plan allows only Five Worker add.");
                // }
            }

            let time = helper.unixTimestamp();
            let otp = 0
            let user = await db.users.create({
                company_id: req.body.company_id,
                // project_id:req.body.project_id,
                first_name: req.body.first_name,
                last_name: req.body.last_name,
                email: req.body.email,
                phone_number: req.body.phone_number,
                country_code: req.body.country_code ? req.body.country_code : "+1",
                image: image,
                password: hashpasswor,
                job_title: req.body.job_title,
                device_type: req.body.device_type,
                device_token: req.body.device_token,
                lat: req.body.lat ? req.body.lat : "",
                lng: req.body.lng ? req.body.lng : "",
                otp: otp ? otp : "0",
                otp_verified: 1,
                login_time: time,
                role: req.body.role,
                // start_date: 
                // end_date:
                // subscription_type:
                // is_subscription:
            });
            var addData = await db.workers.create({
                worker_id: user.id,
                company_id: req.body.company_id,
                project_id: req.body.project_id,
                job_id: req.body.job_id || 0,
                first_name: req.body.first_name,
                last_name: req.body.last_name,
                email: req.body.email,
                phone_number: req.body.phone_number,
                job_title: req.body.job_title,
                image: image,
                password: hashpasswor,
                role: req.body.role // 0=default, 2= maneger
            })


            const companyData = await db.users.findOne({
                where: {
                    id: req.user.id
                }
            });

            await db.users.update({
                is_subscription: companyData.is_subscription || 0,
                start_date: companyData.start_date || null,
                end_date: companyData.end_date || null,
                subscription_type: companyData.subscription_type,
            }, {
                where: {
                    id: user.id
                }
            });


            return helper.success(res, "Worker Add successfully", user)
        } catch (error) {
            console.log(error, ">>>>>>>>>>>>>>");
            return helper.failed(res, error)
        }
    },

    editWorker: async (req, res) => {
        try {
            const { worker_id, company_id, phone_number, email } = req.body;
            const existingPhoneNumber = await db.users.findOne({
                where: {
                    phone_number,
                    company_id,
                    id: { [db.Sequelize.Op.ne]: worker_id }
                }
            });
            if (existingPhoneNumber) {
                return helper.error(res, "Phone number already exists for another worker");
            }
            const existingEmail = await db.users.findOne({
                where: {
                    email,
                    company_id,
                    id: { [db.Sequelize.Op.ne]: worker_id }
                }
            });
            if (existingEmail) {
                return helper.error(res, "Email already exists for another worker");
            }

            // Upload image if provided
            const image = req.files ? await helper.fileUplodeds(req.files) : "";

            // Update worker
            await db.users.update({
                first_name: req.body.first_name,
                last_name: req.body.last_name,
                email: req.body.email,
                phone_number: req.body.phone_number,
                image: image,
                job_title: req.body.job_title,
            }, {
                where: {
                    id: worker_id,
                    company_id: company_id,
                }
            });

            // Fetch updated worker
            const workerObj = await db.users.findOne({
                where: {
                    id: worker_id,
                    company_id: company_id,
                }
            });

            return helper.success(res, "Worker detail updated successfully", workerObj);

        } catch (error) {
            console.log(error);
            return helper.error(res, error);
        }
    },


    addProjectWorker: async (req, res) => {
        try {
            console.log('✌️rdddddddeq --->', req.body);

            let workerIds = req.body.worker_id.split(',')
            await Promise.all(workerIds.map(async (worker) => {
                console.log(worker, ">>>>>>>>>>>>>>>>>>");
                let obj = {
                    project_id: req.body.project_id,
                    worker_id: worker,
                    job_type: 0
                };
                let data = await db.project_workers.create(obj);


                let projectOjt = await db.project_details.findOne({ where: { id: req.body.project_id } })
                let senderDtails = await db.users.findOne({ where: { id: req.user.id } })
                let workerObj = await db.users.findOne({ where: { id: worker } })

                let createnotification = await db.notifications.create({
                    user_by: req.user.id,
                    user_to: data.id,
                    message: `${senderDtails.first_name} ${senderDtails.last_name} Added you in ${projectOjt?.project_name} project`,
                    type: 1,
                    is_read: 0
                });
                var notification_data = {
                    message: `${senderDtails.first_name} ${senderDtails.last_name} added you in the ${projectOjt?.project_name} project`,
                    body: `${senderDtails.first_name} ${senderDtails.last_name} added you in the ${projectOjt?.project_name} project`,
                    title: projectOjt?.project_name,
                    // group_id: createGroups.id,
                    name: workerObj.first_name,
                    type: 1,
                    device_token: workerObj.device_token,
                    device_type: workerObj.device_type,
                };
                if (workerObj.device_type == 1) {
                    helper.sendPushToIos(notification_data);
                } else {
                    helper.sendPushToAndroid(notification_data);
                }

            }));
            return helper.success(res, "Workers add")
        } catch (error) {
            return helper.error(res, error)
        }
    },

    projectWorkerList: async (req, res) => {
        try {
            let projectWorkers = await db.project_workers.findAll({
                where: {
                    project_id: req.body.project_id
                }
            });
            const userIds = projectWorkers.map(worker => worker.worker_id);
            let WorkerData = await db.users.findAll({
                attributes: {
                    include: [
                        [
                            sequelize.literal(`COALESCE((SELECT job_type FROM project_workers WHERE users.id = project_workers.worker_id AND project_workers.project_id = ${req.body.project_id} LIMIT 1), '')`),
                            "is_assigned",
                        ],
                    ]
                },

                where: {
                    id: userIds,
                    role: 2
                },
                order: [['id', 'DESC']]
            });
            return helper.success(res, "Worker Listing", WorkerData)
        } catch (error) {
            console.log(error);
            return helper.error(res, error)
        }
    },

    companyworkerList: async (req, res) => {
        try {


            if (req.body.type == 1) {
                let WorkerData = await db.users.findAll({
                    // attributes: {
                    //     include: [
                    //         [
                    //             sequelize.literal(`COALESCE((SELECT job_type FROM project_workers WHERE users.id = project_workers.worker_id AND project_workers.project_id = ${req.body.project_id} LIMIT 1), '')`),
                    //             "is_assigned",
                    //         ],
                    //     ]
                    // },
                    where: {
                        company_id: req.body.company_id,
                        role: 2
                    },
                    order: [['id', 'DESC']]
                })
                return helper.success(res, "Worker Listing", WorkerData)

            } else if (req.body.type == 2) {
                let projectWorkers = await db.project_workers.findAll({
                    where: {
                        project_id: req.body.project_id
                    }
                });

                // console.log(projectWorkers,"ssssssssssssssss");return
                const userIds = projectWorkers.map(worker => worker.worker_id);
                let WorkerData = await db.users.findAll({

                    where: {
                        company_id: req.body.company_id,
                        id: {
                            [Op.notIn]: userIds
                        },
                        role: 2
                    },
                    order: [['id', 'DESC']]
                })
                return helper.success(res, "Worker Listing", WorkerData)
            }

        } catch (error) {
            console.log(error);
            return helper.error(res, error)
        }
    },

    deleteWorker: async (req, res) => {
        try {
            if (req.body.company_id) {
                let deleteData = await db.users.destroy({
                    where: {
                        company_id: req.body.company_id,
                        id: req.body.worker_id,
                        role: 2
                    }
                })
                await db.workers.destroy({
                    where: {
                        company_id: req.body.company_id,
                        worker_id: req.body.worker_id,
                    }
                })
                return helper.success(res, "Worker Delete successfully")
            }

            let deleteData1 = await db.project_workers.destroy({
                where: {
                    project_id: req.body.project_id,
                    worker_id: req.body.worker_id
                }
            })
            return helper.success(res, "Worker Delete successfully", {})
        } catch (error) {
            console.log(error);
            return helper.error(res, error)
        }
    },

    addMedia: async (req, res) => {
        try {
            let mediaData = await helper.fileUploded(req.files);
            let savedMedia = [];

            if (req.files.images && Array.isArray(mediaData)) {
                for (const media of mediaData) {

                    let mediaEntry = await db.project_gallery.create({
                        project_id: req.body.project_id,
                        name: req.body.name,
                        description: req.body.description,
                        media: media,
                        media_type: req.body.media_type,
                        type_name: req.body.type_name
                    });
                    savedMedia.push(mediaEntry);
                }
                return helper.success(res, "File uploaded", savedMedia);
            }


        } catch (error) {
            console.log(error);
            return helper.error(res, "Error uploading media");
        }
    },

    gallery_old: async (req, res) => {
        try {
            const { project_id } = req.body;
            let projectData = await db.project_details.findOne({ where: { id: project_id } })
            const [mediaData, findReport] = await Promise.all([
                db.project_gallery.findAll({
                    attributes: ['id', 'name', 'type_name', 'description', 'created_at', 'media_type', ['media', 'media']],
                    where: { project_id },
                    order: [
                        ['id', 'DESC']
                    ],
                }),
                db.daily_reports.findAll({
                    attributes: ['id'],
                    where: { project_id }
                })
            ]);



            const reportIds = findReport.map(report => report.id);
            if (!reportIds.length) {
                // If no reports are available, return only mediaData
                const response = [
                    { title: "Site Safety", imageList: [] },
                    { title: "Work Progress", imageList: [] },
                    { title: "Delay images", imageList: [] },
                    { title: "Extra Work", imageList: [] },
                    { title: "Material Delivery", imageList: [] },
                    { title: "Rental Items", imageList: [] },
                    { title: "Quality Control", imageList: [] },
                    { title: "General Notes", imageList: [] },
                    { title: "Others", imageList: mediaData },

                ];
                return helper.success(res, "Get Gallery Data", response);
            }

            // Fetch data concurrently for all categories
            const [
                siteSafetyData, workprogressData, delaysData, extraWorkData, generalnotesData,
                materialDeliveryData, rentalItemsData, qualityControlData
            ] = await Promise.all([
                db.site_safety.findAll({ attributes: ['id', 'description'], where: { daily_reports_id: reportIds } }),
                db.work_progress.findAll({
                    attributes: ['id', 'area_name', 'description'], where: { daily_reports_id: reportIds }, order: [
                        ['id', 'DESC']
                    ],
                }),
                db.delays.findAll({ attributes: ['id', 'description'], where: { daily_reports_id: reportIds } }),
                db.extra_work.findAll({ attributes: ['id', 'description'], where: { daily_reports_id: reportIds } }),
                db.general_notes.findAll({ attributes: ['id', 'description'], where: { daily_reports_id: reportIds } }),
                db.material_delivery.findAll({ attributes: ['id', 'materal_type', 'description'], where: { daily_reports_id: reportIds } }),
                db.rental_items.findAll({
                    attributes: ['id', 'item', 'description'], where: { daily_reports_id: reportIds }, order: [
                        ['id', 'DESC']
                    ],
                }),
                db.quality_control.findAll({ attributes: ['id', 'qc_item', 'description'], where: { daily_reports_id: reportIds } })
            ]);

            // Extract IDs and descriptions for media queries
            const siteSafetyIds = siteSafetyData.map(item => item.id);
            const siteSafetyDescriptions = siteSafetyData.map(item => item.description);

            const workprogressIds = workprogressData.map(item => item.id);
            const workprogressDescriptions = workprogressData.map(item => item.description);
            const workprogressReeaName = workprogressData.map(item => item.area_name);

            const delaysIds = delaysData.map(item => item.id);
            const delaysDescriptions = delaysData.map(item => item.description);

            const extraWorkIds = extraWorkData.map(item => item.id);
            const extraWorkDescriptions = extraWorkData.map(item => item.description);

            const generalNotesIds = generalnotesData.map(item => item.id);
            const generalNotesDescriptions = generalnotesData.map(item => item.description);

            const materialDeliveryIds = materialDeliveryData.map(item => item.id);
            const materialDeliveryDescriptions = materialDeliveryData.map(item => item.description);

            const rentalItemsIds = rentalItemsData.map(item => item.id);
            const rentalItemsDescriptions = rentalItemsData.map(item => item.description);

            const qualityControlIds = qualityControlData.map(item => item.id);
            const qualityControlDescriptions = qualityControlData.map(item => item.description);

            // Fetch media concurrently using the helper function
            const [
                siteSafetyMedia, workprogressMedia, delaysMedia, extraWorkMedia, generalNotesMedia,
                materialDeliveryMedia, rentalItemsMedia, qualityControlMedia
            ] = await Promise.all([
                fetchMedia(db.safety_images, 'site_safety_id', siteSafetyIds, siteSafetyDescriptions, projectData),
                fetchMedia(db.work_progress_images, 'work_progress_id', workprogressIds, workprogressDescriptions, workprogressReeaName),
                fetchMedia(db.delay_images, 'delay_id', delaysIds, delaysDescriptions),
                fetchMedia(db.extra_work_images, 'extra_work_id', extraWorkIds, extraWorkDescriptions),
                fetchMedia(db.general_notes_images, 'general_notes_id', generalNotesIds, generalNotesDescriptions),
                fetchMedia(db.materail_delivery_images, 'material_delivery_id', materialDeliveryIds, materialDeliveryDescriptions),
                fetchMedia(db.rental_items_image, 'rental_items_id', rentalItemsIds, rentalItemsDescriptions),
                fetchMedia(db.quality_control_image, 'quality_control_id', qualityControlIds, qualityControlDescriptions)
            ]);



            // Structure the response with 'media' and 'description'
            const response = [
                { title: "Site Safety", imageList: siteSafetyMedia, },
                { title: "Work Progress", imageList: workprogressMedia },
                { title: "Delay images", imageList: delaysMedia },
                { title: "Extra Work", imageList: extraWorkMedia },
                { title: "Material Delivery", imageList: materialDeliveryMedia },
                { title: "Rental Items", imageList: rentalItemsMedia },
                { title: "Quality Control", imageList: qualityControlMedia },
                { title: "General Notes", imageList: generalNotesMedia },
                { title: "Others", imageList: mediaData },

            ];

            // Return the response
            return helper.success(res, "Get Gallery Data", response);

        } catch (error) {
            console.error(error);
            return helper.error(res, error);
        }
    },

    gallery: async (req, res) => {
        try {
            const { project_id } = req.body;

            const projectData = await db.project_details.findOne({
                where: { id: project_id },
                order: [['id', 'DESC']]
            });

            const [mediaData, findReport] = await Promise.all([
                db.project_gallery.findAll({
                    attributes: ['id', 'name', 'type_name', 'description', 'created_at', 'media_type', ['media', 'media']],
                    where: { project_id },
                    order: [['id', 'DESC']]
                }),
                db.daily_reports.findAll({
                    attributes: ['id'],
                    where: { project_id },
                    order: [['id', 'DESC']]
                })
            ]);

            const reportIds = findReport.map(report => report.id);

            if (!reportIds.length) {
                const response = [
                    { title: "Site Safety", imageList: [] },
                    { title: "Work Progress", imageList: [] },
                    { title: "Delay", imageList: [] },
                    { title: "Extra Work", imageList: [] },
                    { title: "Material Delivery", imageList: [] },
                    { title: "Rental Items", imageList: [] },
                    { title: "Quality Control", imageList: [] },
                    { title: "Site Visit", imageList: [] },
                    { title: "Others", imageList: mediaData }
                ];
                return helper.success(res, "Get Gallery Data", response);
            }

            const [
                siteSafetyData, workprogressData, delaysData, extraWorkData, generalnotesData,
                materialDeliveryData, rentalItemsData, qualityControlData
            ] = await Promise.all([
                db.site_safety.findAll({ attributes: ['id', 'description'], where: { daily_reports_id: reportIds } }),
                db.work_progress.findAll({ attributes: ['id', 'area_name', 'description'], where: { daily_reports_id: reportIds } }),
                db.delays.findAll({ attributes: ['id', 'description'], where: { daily_reports_id: reportIds } }),
                db.extra_work.findAll({ attributes: ['id', 'description'], where: { daily_reports_id: reportIds } }),
                db.general_notes.findAll({ attributes: ['id', 'description'], where: { daily_reports_id: reportIds } }),
                db.material_delivery.findAll({ attributes: ['id', 'materal_type', 'description'], where: { daily_reports_id: reportIds } }),
                db.rental_items.findAll({ attributes: ['id', 'item', 'description'], where: { daily_reports_id: reportIds }, order: [['id', 'DESC']] }),
                db.quality_control.findAll({ attributes: ['id', 'qc_item', 'description'], where: { daily_reports_id: reportIds } })
            ]);

            const extractData = (data, idKey, descKey, nameKey = null) => {
                const ids = data.map(item => item[idKey]);
                const descriptions = data.map(item => item[descKey]);
                const names = nameKey ? data.map(item => item[nameKey]) : [];
                return [ids, descriptions, names];
            };

            const [
                [siteSafetyIds, siteSafetyDescriptions],
                [workprogressIds, workprogressDescriptions, workprogressAreaNames],
                [delaysIds, delaysDescriptions],
                [extraWorkIds, extraWorkDescriptions],
                [generalNotesIds, generalNotesDescriptions],
                [materialDeliveryIds, materialDeliveryDescriptions, materialTypes],
                [rentalItemsIds, rentalItemsDescriptions, rentalItemsNames],
                [qualityControlIds, qualityControlDescriptions, qualityItems]
            ] = [
                    extractData(siteSafetyData, 'id', 'description'),
                    extractData(workprogressData, 'id', 'description', 'area_name'),
                    extractData(delaysData, 'id', 'description'),
                    extractData(extraWorkData, 'id', 'description'),
                    extractData(generalnotesData, 'id', 'description'),
                    extractData(materialDeliveryData, 'id', 'description', 'materal_type'),
                    extractData(rentalItemsData, 'id', 'description', 'item'),
                    extractData(qualityControlData, 'id', 'description', 'qc_item')
                ];

            const [
                siteSafetyMedia,
                workprogressMedia,
                delaysMedia,
                extraWorkMedia,
                generalNotesMedia,
                materialDeliveryMedia,
                rentalItemsMedia,
                qualityControlMedia
            ] = await Promise.all([
                fetchMedia(db.safety_images, 'site_safety_id', siteSafetyIds, siteSafetyDescriptions),
                fetchMedia(db.work_progress_images, 'work_progress_id', workprogressIds, workprogressDescriptions, workprogressAreaNames),
                fetchMedia(db.delay_images, 'delay_id', delaysIds, delaysDescriptions),
                fetchMedia(db.extra_work_images, 'extra_work_id', extraWorkIds, extraWorkDescriptions),
                fetchMedia(db.general_notes_images, 'general_notes_id', generalNotesIds, generalNotesDescriptions),
                fetchMedia(db.materail_delivery_images, 'material_delivery_id', materialDeliveryIds, materialDeliveryDescriptions, materialTypes),
                fetchMedia(db.rental_items_image, 'rental_items_id', rentalItemsIds, rentalItemsDescriptions, rentalItemsNames),
                fetchMedia(db.quality_control_image, 'quality_control_id', qualityControlIds, qualityControlDescriptions, qualityItems)
            ]);

            const response = [
                { title: "Site Safety", imageList: siteSafetyMedia },
                { title: "Work Progress", imageList: workprogressMedia },
                { title: "Delay", imageList: delaysMedia },
                { title: "Extra Work", imageList: extraWorkMedia },
                { title: "Material Delivery", imageList: materialDeliveryMedia },
                { title: "Rental Items", imageList: rentalItemsMedia },
                { title: "Quality Control", imageList: qualityControlMedia },
                { title: "Site Visit", imageList: generalNotesMedia },
                { title: "Others", imageList: mediaData }
            ];

            return helper.success(res, "Get Gallery Data", response);
        } catch (error) {
            console.error(error);
            return helper.error(res, error);
        }
    },

    delayCause: async (req, res) => {
        try {
            let data = await db.delay_check.findAll()
            return helper.success(res, "Delay Cause List", data)
        } catch (error) {
            console.log(error);
        }
    },

    assignjobs: async (req, res) => {
        try {
            if (req.body.job == 1) {
                let updateData = await db.project_workers.update({
                    job_type: req.body.job

                }, {
                    where: {
                        worker_id: req.body.worker_id,
                        project_id: req.body.project_id
                    }
                })
                let projectOjt = await db.project_details.findOne({ where: { id: req.body.project_id } })
                let senderDtails = await db.users.findOne({ where: { id: req.user.id } })
                let workerObj = await db.users.findOne({ where: { id: req.body.worker_id } })


                let createnotification = await db.notifications.create({
                    user_by: req.user.id,
                    user_to: req.body.worker_id,
                    project_id: projectOjt.id,
                    message: `${senderDtails.first_name} ${senderDtails.last_name} Added you in ${projectOjt?.project_name} project`,
                    type: 2,
                    is_read: 0
                });
                var notification_data = {
                    message: `${senderDtails.first_name} ${senderDtails.last_name} added you in the ${projectOjt?.project_name} project`,
                    body: `${senderDtails.first_name} ${senderDtails.last_name} added you in the ${projectOjt?.project_name} project`,
                    title: projectOjt?.project_name,
                    project_name: projectOjt?.project_name,
                    projectImage: projectOjt?.project_image,
                    project_number: projectOjt?.project_number,
                    project_id: projectOjt?.id,
                    project_address: projectOjt?.project_address,
                    name: workerObj.first_name,
                    type: 2,
                    device_token: workerObj.device_token,
                    device_type: workerObj.device_type,
                };
                // console.log(notification_data,'==================================================>>>>>>>>>>>>>>>>>>>');return
                if (workerObj.device_type == 1) {
                    await helper.sendPushToIos(notification_data);
                } else {
                    await helper.sendPushToAndroid(notification_data);
                }

                return helper.success(res, "Worker assign SuccessFully", createnotification)
            } else if (req.body.job == 0) {
                let updateData = await db.project_workers.update({
                    job_type: req.body.job

                }, {
                    where: {
                        worker_id: req.body.worker_id,
                        project_id: req.body.project_id
                    }
                })
                let projectOjt = await db.project_details.findOne({ where: { id: req.body.project_id } })
                let senderDtails = await db.users.findOne({ where: { id: req.user.id } })
                let workerObj = await db.users.findOne({ where: { id: req.body.worker_id } })

                let createnotification = await db.notifications.create({
                    user_by: req.user.id,
                    user_to: req.body.worker_id,
                    project_id: projectOjt.id,
                    message: `${senderDtails.first_name} ${senderDtails.last_name} removed you from ${projectOjt?.project_name} project`,
                    type: 2,
                    is_read: 0
                });
                var notification_data = {
                    message: `${senderDtails.first_name} ${senderDtails.last_name} removed you from ${projectOjt?.project_name} project`,
                    body: `${senderDtails.first_name} ${senderDtails.last_name} removed you from ${projectOjt?.project_name} project`,
                    title: projectOjt?.project_name,
                    project_name: projectOjt?.project_name,
                    projectImage: projectOjt?.project_image,
                    project_number: projectOjt?.project_number,
                    project_id: projectOjt?.id,
                    project_address: projectOjt?.project_address,
                    name: workerObj.first_name,
                    type: 2,
                    device_token: workerObj.device_token,
                    device_type: workerObj.device_type,
                };
                // console.log(notification_data,'==================================================>>>>>>>>>>>>>>>>>>>');return
                if (workerObj.device_type == 1) {
                    await helper.sendPushToIos(notification_data);
                } else {
                    await helper.sendPushToAndroid(notification_data);
                }

                return helper.success(res, "Worker dis-assign SuccessFully")
            }
        } catch (error) {
            return helper.error(res, error)
        }
    },

    editProject: async (req, res) => {
        try {
            const image = await helper.fileUplodeds(req.files)
            //  const checkProjectName = await db.project_details.findOne({
            // where:{
            //     project_name: req.body.project_name
            // }
            // })
            // if(checkProjectName){
            //     return helper.failed(res, "Project name already exist use another name")
            // }
            let projectDetailUpdate = await db.project_details.update({
                workers: req.body.workers,
                project_name: req.body.project_name,
                project_number: req.body.project_number,
                project_address: req.body.project_address,
                project_latitude: req.body.project_latitude,
                project_longitude: req.body.project_longitude,
                project_country: req.body.project_country,
                project_city: req.body.project_city,
                province: req.body.province,
                start_date: req.body.start_date,
                postal_code: req.body.postal_code,
                end_date: req.body.end_date,
                project_status: req.body.project_status,
                project_image: image
            }, {
                where: {
                    id: req.body.project_id,
                    company_id: req.body.company_id,
                }
            })
            let projectObj = await db.project_details.findOne({
                where: {
                    id: req.body.project_id,
                }
            })
            return helper.success(res, "Project  Detail Updated SuccessFully", projectObj);
        } catch (error) {
            console.log(error);
            return helper.error(res, error)
        }
    },
    deleteAccount: async (req, res) => {
        try {
            const id = req.user.id;
            // Permanently delete the user
            const deleted = await db.users.destroy({
                where: { id }
            });

            if (!deleted) {
                return res.status(404).send({
                    message: 'User not found',
                    success: false,
                });
            }

            return res.status(200).send({
                message: 'User account deleted permanently',
                success: true,
            });

        } catch (error) {
            return res.status(500).send({
                message: 'Internal server error',
                success: false,
                error: error.message,
            });
        }
    },


    deleteProject: async (req, res) => {
        try {
            let deleteProject = await db.project_details.destroy({
                where: {
                    id: req.body.project_id,
                    company_id: req.body.company_id,
                }
            })
            return helper.success(res, "Project deleted successfully", {})
        } catch (error) {
            console.log(error);
            return helper.error(res, error)
        }
    },

    /*---------------------------------Daily-Report---------------------------------------------*/

    saveReport: async (req, res) => {
        try {
            let saveData = await db.daily_reports.update({
                status: 1
            }, {
                where: {
                    id: req.body.id
                }
            })
            let data = await db.daily_reports.findOne({
                where: {
                    id: req.body.id
                }
            })
            return helper.success(res, "Add report successFully", data)
        } catch (error) {

        }
    },

    listDailyReport: async (req, res) => {
        try {
            var timezone = req.body.timezone;
            var today = new Date().toLocaleString("en-US", { timeZone: timezone });

            var date = new Date(today);
            var dd = String(date.getDate()).padStart(2, '0');
            var mm = String(date.getMonth() + 1).padStart(2, '0'); // January is 0!
            var yyyy = date.getFullYear();

            today = mm + '/' + dd + '/' + yyyy;

            var filterDate = req.body.date

            if (filterDate) {
                // filterDate = moment.tz(filterDate, 'America/Vancouver').format('YYYY-MM-DD');
                let findREportToday = await db.daily_reports.findOne({
                    attributes: {
                        include: [
                            [
                                sequelize.literal(`COALESCE((SELECT end_date FROM project_details WHERE project_details.id = daily_reports.project_id LIMIT 1), '')`),
                                "end_date",
                            ],
                        ]
                    },
                    where: {
                        date: today,
                        project_id: req.body.project_id,
                    }
                })
                let findReport = await db.daily_reports.findAll({
                    include: [{
                        model: db.site_safety,
                        include: [{
                            model: db.safety_images
                        }]
                    }, {
                        model: db.worker_on_site,
                        include: [{
                            model: db.users
                        }]
                    }, {
                        model: db.work_progress,
                        include: [{
                            model: db.work_progress_images
                        }]
                    },
                    {
                        model: db.delays,
                        as: 'delay',
                        include: [
                            {
                                model: db.delay_images
                            },
                            {
                                model: db.daily_causes,
                                include: [
                                    {
                                        model: db.delay_check
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        model: db.extra_work,
                        include: [{
                            model: db.extra_work_images
                        }]
                    },
                    {
                        model: db.material_delivery,
                        include: [{
                            model: db.materail_delivery_images
                        }]
                    },
                    {
                        model: db.quality_control,
                        include: [{
                            model: db.quality_control_image
                        }]
                    },
                    {
                        model: db.general_notes,
                        as: 'generalNotes',
                        include: [{
                            model: db.general_notes_images,

                        }]
                    },
                    {
                        model: db.rental_items,
                        include: [{
                            model: db.rental_items_image
                        }]
                    },
                    ],
                    where: {
                        date: filterDate,
                        project_id: req.body.project_id,
                        status: 1,
                        addToList: 1
                    },
                    order: [['id', 'DESC']]
                })
                let data = {
                    findREportToday: {},
                    findReport: findReport
                }
                return helper.success(res, "Daiely Report Listing", data)
            } else {
                let findREportToday = await db.daily_reports.findOne({
                    attributes: {
                        include: [
                            [
                                sequelize.literal(`COALESCE((SELECT end_date FROM project_details WHERE project_details.id = daily_reports.project_id LIMIT 1), '')`),
                                "end_date",
                            ],
                        ]
                    },
                    where: {
                        date: today,
                        project_id: req.body.project_id,
                    }
                })
                let findReport = await db.daily_reports.findAll({

                    // attributes:[

                    //     [sequelize.literal("CONVERT_TZ(daily_reports.created_at, '+00:00', 'America/Vancouver')"), 'created_at_vancouver']

                    // ],
                    include: [{
                        model: db.site_safety,
                        include: [{
                            model: db.safety_images
                        }]
                    }, {
                        model: db.worker_on_site,
                        include: [{
                            model: db.users
                        }]
                    }, {
                        model: db.work_progress,
                        include: [{
                            model: db.work_progress_images
                        }]
                    },
                    {
                        model: db.delays,
                        as: 'delay',
                        include: [
                            {
                                model: db.delay_images
                            },
                            {
                                model: db.daily_causes,
                                include: [
                                    {
                                        model: db.delay_check
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        model: db.extra_work,
                        include: [{
                            model: db.extra_work_images
                        }]
                    },
                    {
                        model: db.material_delivery,
                        include: [{
                            model: db.materail_delivery_images
                        }]
                    },
                    {
                        model: db.quality_control,
                        include: [{
                            model: db.quality_control_image
                        }]
                    },
                    {
                        model: db.general_notes,
                        as: 'generalNotes',
                        include: [{
                            model: db.general_notes_images,

                        }]
                    },
                    {
                        model: db.rental_items,
                        include: [{
                            model: db.rental_items_image
                        }]
                    },
                    ],
                    where: {
                        // user_id: req.user.id,
                        project_id: req.body.project_id,
                        status: 1,
                        addToList: 1
                    },
                    order: [['id', 'DESC']]
                })

                let data = {
                    findREportToday: findREportToday || {},
                    findReport: findReport
                }
                return helper.success(res, "Daiely Report Listing", data)
            }


        } catch (error) {
            console.log(error);
            return helper.error(res, error)
        }
    },

    viewDailyReport: async (req, res) => {
        try {

            console.log(req.body, ">>>>>>>>>>>>>>>>>>>>..body....");

            let report_details = await db.daily_reports.findOne({
                include: [{
                    model: db.site_safety,
                    include: [{
                        model: db.safety_images
                    }]
                }, {
                    model: db.worker_on_site,
                    include: [{
                        model: db.users
                    }]
                }, {
                    model: db.work_progress,
                    include: [{
                        model: db.work_progress_images
                    }]
                },
                {
                    model: db.delays,
                    as: 'delay',
                    include: [
                        {
                            model: db.delay_images
                        },
                        {
                            model: db.daily_causes,
                            include: [
                                {
                                    model: db.delay_check
                                }
                            ]
                        }
                    ]
                },
                {
                    model: db.extra_work,
                    include: [{
                        model: db.extra_work_images
                    }]
                },
                {
                    model: db.material_delivery,
                    include: [{
                        model: db.materail_delivery_images
                    }]
                },
                {
                    model: db.quality_control,
                    include: [{
                        model: db.quality_control_image
                    }]
                },
                {
                    model: db.general_notes,
                    as: 'generalNotes',
                    include: [{
                        model: db.general_notes_images,

                    }]
                },
                {
                    model: db.rental_items,
                    include: [{
                        model: db.rental_items_image
                    }]
                },
                ],
                where: {
                    id: req.body.report_id,
                    project_id: req.body.project_id,
                    status: 1
                }
            })
            return helper.success(res, "Daiely Report Listing", report_details)


        } catch (error) {
            console.log(error);
            return helper.error(res, error)
        }
    },

    insightsFilters: async (req, res) => {
        try {
            let start_date = '2024-05-20'; // Make sure these are strings
            let end_date = '2024-05-28';

            let filters = {};

            // if (req.body.start_date) {
            //     filters.date = req.body.start_date;
            // }
            general_notes
            quality_control
            extra_work
            delays
            work_progress
            site_safety
            workers_on_site
            material_delivery
            rentals
            if (req.body.workers_on_site == 1) {
                let findData = await db.daily_reports.findAll({
                    include: [{
                        model: db.site_safety,
                        include: [{
                            model: db.safety_images
                        }]
                    }, {
                        model: db.worker_on_site,
                        include: [{
                            model: db.users
                        }]
                    },
                    ],
                    where: {
                        date: {
                            [Op.between]: [start_date, end_date]
                        },
                        workers_on_site: 1
                    }
                });
                return helper.success(res, "Daily Report Listing", findData);
            }

            // let findData = await db.daily_reports.findAll({
            //     include: [{
            //         model: db.site_safety,
            //         include: [{
            //             model: db.safety_images
            //         }]
            //     }, {
            //         model: db.worker_on_site,
            //         include: [{
            //             model: db.workers
            //         }]
            //     }, {
            //         model: db.work_progress,
            //         include: [{
            //             model: db.work_progress_images
            //         }]
            //     },
            //     {
            //         model: db.delays,
            //         as: 'delay',
            //         include: [{
            //             model: db.delay_images
            //         }]
            //     },
            //     {
            //         model: db.extra_work,
            //         include: [{
            //             model: db.extra_work_images
            //         }]
            //     },
            //     {
            //         model: db.material_delivery,
            //         include: [{
            //             model: db.materail_delivery_images
            //         }]
            //     },
            //     {
            //         model: db.quality_control,
            //         include: [{
            //             model: db.quality_control_image
            //         }]
            //     },
            //     {
            //         model: db.general_notes,
            //         as: 'generalNotes',
            //         include: [{
            //             model: db.general_notes_images,
            //         }]
            //     }
            //     ],
            //     where: {
            //         date: {
            //             [Op.between]: [start_date, end_date]
            //         }
            //     }
            // });
            return helper.success(res, "Daily Report Listing", findData);
        } catch (error) {
            // Handle error
        }
    },

    insightsFilter: async (req, res) => {
        try {
            let start_date = req.body.start_date
            let end_date = req.body.end_date;

            let include = [];

            if (req.body.site_safety == 1) {
                include.push({
                    model: db.site_safety,
                    include: [{
                        model: db.safety_images
                    }]
                });
            }

            if (req.body.workers_on_site == 1) {
                include.push({
                    model: db.worker_on_site,
                    include: [{
                        model: db.users
                    }]
                });
            }

            if (req.body.work_progress == 1) {
                include.push({
                    model: db.work_progress,
                    include: [{
                        model: db.work_progress_images
                    }]
                });
            }

            if (req.body.delays == 1) {
                include.push({
                    model: db.delays,
                    as: 'delay',
                    include: [
                        {
                            model: db.delay_images
                        },
                        {
                            model: db.daily_causes,
                            include: [
                                {
                                    model: db.delay_check
                                }
                            ]
                        }
                    ]
                });
            }

            if (req.body.extra_work == 1) {
                include.push({
                    model: db.extra_work,
                    include: [{
                        model: db.extra_work_images
                    }]
                });
            }

            if (req.body.material_delivery == 1) {
                include.push({
                    model: db.material_delivery,
                    include: [{
                        model: db.materail_delivery_images
                    }]
                });
            }

            if (req.body.quality_control == 1) {
                include.push({
                    model: db.quality_control,
                    include: [{
                        model: db.quality_control_image
                    }]
                });
            }

            if (req.body.general_notes == 1) {
                include.push({
                    model: db.general_notes,
                    as: 'generalNotes',
                    include: [{
                        model: db.general_notes_images,
                    }]
                });
            }
            if (req.body.rentals == 1) {
                include.push({
                    model: db.rental_items,
                    // as: 'rental',
                    include: [{
                        model: db.rental_items_image,
                    }]
                });
            }

            let findData = await db.daily_reports.findAll({
                include: include,
                where: {
                    date: {
                        [Op.between]: [start_date, end_date]
                    },

                    project_id: req.body.project_id,
                    status: 1

                }
            });

            return helper.success(res, "Daily Report Listing", findData);
        } catch (error) {

            console.log(error, "hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh");
            // return helper.error(res, "Error fetching data", error);
        }
    },

    uploded_files: async (req, res) => {
        var folder = "users";
        var image = await helper.fileUplodeds(req.files);
        let data = {
            image: image,
            // folder: folder
        }
        return helper.success(res, "file upload succesfully", data)
    },

    deleteImg: async (req, res) => {
        try {
            const Model = {
                1: "safety_images",
                2: "work_progress_images",
                3: "general_notes_images",
                4: "delay_images",
                5: "materail_delivery_images",
                6: "extra_work_images",
                7: "quality_control_image",
                8: "rental_items_image"
            };

            const type = req.body.type;
            const modelName = Model[type];


            if (!modelName) {
                return helper.error(res, "Invalid type provided");
            }

            const deleteImage = await db[modelName].destroy({ where: { id: req.body.id } });

            if (deleteImage) {
                return helper.success(res, "Image deleted", deleteImage);
            } else {
                return helper.error(res, "Image not found");
            }
        } catch (error) {
            console.log(error);
            return helper.error(res, "An error occurred", error);
        }
    },

    demoo: async (req, res) => {
        try {
            let today = new Date();
            today.setHours(0, 0, 0, 0); // Set the time to the start of the da
            let projectObj = await db.project_details.findOne({ where: { id: req.body.project_id } });
            if (!projectObj) {
                return res.status(404).send("Project not found");
            }
            let startDate = new Date(projectObj.start_date);
            startDate.setHours(0, 0, 0, 0);
            let currentDate = new Date(startDate);
            while (currentDate < today) {
                let dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(currentDate.getDate()).padStart(2, '0')}`;
                let reportObj = await db.daily_reports.findOne({
                    where: {
                        project_id: req.body.project_id,
                        date: dateStr
                    }
                });
                if (!reportObj) {
                    await db.daily_reports.create({
                        user_id: req.user.id,
                        project_id: req.body.project_id,
                        user_name: "user",
                        weatherToday: "",
                        temperature: 0,
                        date: dateStr,
                        is_work_today: 0,
                        site_safety: 0,
                        workers_on_site: 0,
                        work_progress: 0,
                        delays: 0,
                        extra_work: 0,
                        material_delivery: 0,
                        rentals: 0,
                        quality_control: 0,
                        general_notes: 0,
                    });
                }
                currentDate.setDate(currentDate.getDate() + 1);
            }

            res.status(200).send("Report created successfully");
        } catch (error) {
            console.log(error);
            res.status(500).send("An error occurred");
        }
    },

    workStatus: async (req, res) => {
        try {
            // console.log(req.body, ">>>>>>>>>>>>>>>>>>>>bodyyy, workStatusworkStatus");

            var today = new Date();
            var dd = String(today.getDate()).padStart(2, '0');
            var mm = String(today.getMonth() + 1).padStart(2, '0');
            var yyyy = today.getFullYear();
            today = mm + '/' + dd + '/' + yyyy;

            var timeZones = req.body.timezone;
            today = req.body.date ? req.body.date : today;

            let projectOjt = await db.project_details.findOne({ where: { id: req.body.project_id } })
            let senderDtails = await db.users.findOne({ where: { id: req.user.id } })
            let userData = await db.users.findOne({ where: { id: projectOjt.user_id } })
            let projectdata = await db.daily_reports.findOne({ where: { project_id: req.body.project_id } })

            const projectWorkerDetails = await db.project_workers.findAll({
                where: { project_id: req.body.project_id, job_type: 1 },
                raw: true
            });

            const workerIds = projectWorkerDetails.map(w => w.worker_id);

            var workers = await db.users.findAll({ where: { id: { [Op.in]: workerIds } } });



            if (req.body.work_status == 1) {

                let findUser = await db.users.findOne({ where: { id: req.user.id } });

                if (findUser.subscription_type == 0) {
                    let existingReport = await db.daily_reports.count({
                        where: { user_id: req.user.id }
                    });

                    if (existingReport >= 10) {
                        return helper.failed(res, "Subscription plan allows only Ten Report add.");
                    }
                }

                let addData = await db.daily_reports.create({
                    user_id: req.user.id,
                    project_id: req.body.project_id,
                    user_name: "user",
                    start_time: req.body.start_time,
                    finish_time: req.body.finish_time || 0,
                    weatherToday: req.body.weatherToday || "xzcZc",
                    temperature: req.body.temperature || '45',
                    date: today,
                    work_status: req.body.work_status,
                    is_work_today: req.body.is_work_today,
                    site_safety: req.body.site_safety || 0,
                    workers_on_site: req.body.workers_on_site || 0,
                    work_progress: req.body.work_progress || 0,
                    delays: req.body.delays || 0,
                    extra_work: req.body.extra_work || 0,
                    material_delivery: req.body.material_delivery || 0,
                    rentals: req.body.rentals || 0,
                    quality_control: req.body.quality_control || 0,
                    general_notes: req.body.general_notes || 0,
                    timeZone: timeZones,
                    status: 1,
                    // addToList : 1
                });

                if (req.body.is_work_today == 1) {

                    if (senderDtails && senderDtails.role == 1) {
                        for (let worker of workers) {
                            if (worker.id != senderDtails.id) {

                                await db.notifications.create({
                                    user_by: senderDtails.id,
                                    user_to: worker.id,
                                    project_id: projectOjt.id,
                                    message: `${senderDtails.first_name} ${senderDtails?.last_name} work starts at ${projectOjt?.project_name} project at ${req.body.start_time}`,
                                    type: 4,
                                    is_read: 0
                                });
                            }
                        }

                    } else {
                        await db.notifications.create({
                            user_by: senderDtails.id,
                            user_to: projectOjt.user_id,
                            project_id: projectOjt.id,
                            message: `${senderDtails.first_name} ${senderDtails?.last_name} work starts at ${projectOjt?.project_name} project at ${req.body.start_time}`,
                            type: 4,
                            is_read: 0
                        });
                    }

                    var notification_data = {
                        message: `${senderDtails.first_name} ${senderDtails?.last_name} work starts at ${projectOjt?.project_name} project at ${req.body.start_time}`,
                        body: `${senderDtails.first_name} ${senderDtails?.last_name} work starts at ${projectOjt?.project_name} project at ${req.body.start_time}`,
                        title: projectOjt?.project_name,
                        project_name: projectOjt?.project_name,
                        projectImage: projectOjt?.project_image,
                        project_number: projectOjt?.project_number,
                        project_id: projectOjt?.id,
                        project_address: projectOjt?.project_address,
                        name: userData.first_name,
                        type: 4
                    };

                    // ---------- NOTIFICATION RECEIVER LOGIC ----------
                    if (senderDtails && senderDtails.role == 1) {
                        // OWNER → SEND TO ALL WORKERS (excluding sender if sender is a worker)
                        for (let worker of workers) {
                            if (worker.id != senderDtails.id) {
                                notification_data.device_token = worker.device_token;
                                notification_data.device_type = worker.device_type;

                                if (worker.device_type == 1) {
                                    await helper.sendPushToIos(notification_data);
                                } else {
                                    await helper.sendPushToAndroid(notification_data);
                                }
                            }
                        }

                    } else {
                        // WORKER → SEND TO OWNER ONLY (excluding sender)
                        if (senderDtails && senderDtails.role == 2) {
                            notification_data.device_token = userData.device_token;
                            notification_data.device_type = userData.device_type;

                            if (userData.device_type == 1) {
                                await helper.sendPushToIos(notification_data);
                            } else {
                                await helper.sendPushToAndroid(notification_data);
                            }
                        }
                    }

                } else {

                    if (senderDtails && senderDtails.role == 1) {
                        for (let worker of workers) {
                            if (worker.id != senderDtails.id) {


                                await db.notifications.create({
                                    user_by: senderDtails.id,
                                    user_to: worker.id,
                                    project_id: projectOjt.id,
                                    message: `${senderDtails.first_name} ${senderDtails?.last_name} added report for ${projectOjt?.project_name} project at ${req.body.start_time} "No work done today" `,
                                    // message: 'No work is done today',
                                    type: 4,
                                    is_read: 0
                                });
                            }
                        }

                    } else {
                        await db.notifications.create({
                            user_by: senderDtails.id,
                            user_to: projectOjt.user_id,
                            project_id: projectOjt.id,
                            message: `${senderDtails.first_name} ${senderDtails?.last_name} work starts at ${projectOjt?.project_name} project at ${req.body.start_time}`,
                            type: 4,
                            is_read: 0
                        });
                    }

                    var notification_data = {
                        // message: 'No work is done today',
                        message: `${senderDtails.first_name} ${senderDtails?.last_name} added report for ${projectOjt?.project_name} project at ${req.body.start_time} "No work done today" `,
                        body: `${senderDtails.first_name} ${senderDtails?.last_name} work starts at ${projectOjt?.project_name} project at ${req.body.start_time}`,
                        title: projectOjt?.project_name,
                        project_name: projectOjt?.project_name,
                        projectImage: projectOjt?.project_image,
                        project_number: projectOjt?.project_number,
                        project_id: projectOjt?.id,
                        project_address: projectOjt?.project_address,
                        name: userData.first_name,
                        type: 4
                    };

                    // ---------- NOTIFICATION RECEIVER LOGIC ----------
                    if (senderDtails && senderDtails.role == 1) {
                        console.log("==============>if condition if case");

                        // OWNER → SEND TO ALL WORKERS (excluding sender if sender is a worker)
                        for (let worker of workers) {
                            if (worker.id != senderDtails.id) {
                                console.log(worker.id, ">>>>>>>>>>???????workerid");
                                console.log(senderDtails, ">>>>>>>>>>?????senderid");

                                notification_data.device_token = worker.device_token;
                                notification_data.device_type = worker.device_type;

                                if (worker.device_type == 1) {
                                    await helper.sendPushToIos(notification_data);
                                } else {
                                    await helper.sendPushToAndroid(notification_data);
                                }
                            }
                        }

                    } else {
                        console.log("==============>if condition else case");

                        // WORKER → SEND TO OWNER ONLY (excluding sender)
                        if (senderDtails && senderDtails.role == 2) {
                            notification_data.device_token = userData.device_token;
                            notification_data.device_type = userData.device_type;

                            if (userData.device_type == 1) {
                                await helper.sendPushToIos(notification_data);
                            } else {
                                await helper.sendPushToAndroid(notification_data);
                            }
                        }
                    }

                }
                // let addData = await db.daily_reports.findOne({ where: { project_id: req.body.project_id } })


                return helper.success(res, "Work started successfully", projectOjt);

            } else {

                if (req.body.is_work_today == 1) {

                    // console.log(req.body, ">>>>>>>>>>>>>>>>>>>>>>>>>>in is_work_today == 1");
                    
                    await db.daily_reports.update({
                        work_status: req.body.work_status,
                        finish_time: req.body.finish_time,
                        is_work_today: req.body.is_work_today
                        // start_time: req.body.start_time ? req.body.start_time : projectdata?.start_time,
                        // addToList: 1
                    }, {
                        where: { project_id: req.body.project_id, date: req.body.date }
                    });
                    // }

                    // let projectreport = await db.daily_reports.findOne({ where: { id: req.body.report_id } })  

                    // let addDataa = await db.daily_reports.create({
                    // user_id: req.user.id,
                    // project_id: req.body.project_id,
                    // user_name: "user",
                    // start_time:req.body.start_time,
                    // finish_time: req.body.finish_time ? req.body.finish_time : "00-00-00" ,
                    // weatherToday: req.body.weatherToday || "xzcZc",
                    // temperature: req.body.temperature || '45',
                    // date: today,
                    // work_status: req.body.work_status,
                    // is_work_today: req.body.is_work_today,
                    // site_safety: req.body.site_safety || 0,
                    // workers_on_site: req.body.workers_on_site || 0,
                    // work_progress: req.body.work_progress || 0,
                    // delays: req.body.delays || 0,
                    // extra_work: req.body.extra_work || 0,
                    // material_delivery: req.body.material_delivery || 0,
                    // rentals: req.body.rentals || 0,
                    // quality_control: req.body.quality_control || 0,
                    // general_notes: req.body.general_notes || 0,
                    // timeZone: timeZones,
                    // status: 1,
                    // // addToList: 1
                    // });


                    const isFinished = req.body.work_status == 2;

                    // Dynamic text
                    const workText = isFinished ? "work finished at" : "work starts at";

                    // Dynamic time
                    const workTime = isFinished
                        ? req.body.finish_time
                        : req.body.start_time;

                    // Final message
                    const dynamicMessage = `${senderDtails.first_name} ${senderDtails?.last_name} ${workText} ${projectOjt?.project_name} project at ${workTime}`;

                    await db.notifications.create({
                        user_by: req.user.id,
                        user_to: projectOjt.user_id,
                        project_id: projectOjt.id,
                        message: dynamicMessage,
                        type: 4,
                        is_read: 0
                    });

                    var notification_data = {
                        message: dynamicMessage,
                        body: dynamicMessage,
                        title: projectOjt?.project_name,
                        project_name: projectOjt?.project_name,
                        projectImage: projectOjt?.project_image,
                        project_number: projectOjt?.project_number,
                        project_id: projectOjt?.id,
                        project_address: projectOjt?.project_address,
                        name: userData.first_name,
                        type: 4
                    };
                    // await db.notifications.create({
                    //     user_by: req.user.id,
                    //     user_to: projectOjt.user_id,
                    //     project_id: projectOjt.id,
                    //     // message: `${senderDtails.first_name} ${senderDtails?.last_name} work starts at ${projectOjt?.project_name} project at ${req.body.start_time}`,
                    //    message: dynamicMessage,
                    //     type: 4,
                    //     is_read: 0
                    // });

                    // var notification_data = {
                    //      message: dynamicMessage,
                    //      body: dynamicMessage,
                    //     // message: `${senderDtails.first_name} ${senderDtails?.last_name} work starts at ${projectOjt?.project_name} project at ${req.body.start_time}`,
                    //     // body: `${senderDtails.first_name} ${senderDtails?.last_name} work starts at ${projectOjt?.project_name} project at ${req.body.start_time}`,
                    //     title: projectOjt?.project_name,
                    //     project_name: projectOjt?.project_name,
                    //     projectImage: projectOjt?.project_image,
                    //     project_number: projectOjt?.project_number,
                    //     project_id: projectOjt?.id,
                    //     project_address: projectOjt?.project_address,
                    //     name: userData.first_name,
                    //     type: 4
                    // };

                    // ---------- NOTIFICATION RECEIVER LOGIC ----------
                    if (senderDtails && senderDtails.role == 1) {

                        // OWNER → SEND TO ALL WORKERS (excluding sender if sender is a worker)
                        for (let worker of workers) {
                            if (worker.id != senderDtails.id) {
                                notification_data.device_token = worker.device_token;
                                notification_data.device_type = worker.device_type;

                                if (worker.device_type == 1) {
                                    await helper.sendPushToIos(notification_data);
                                } else {
                                    await helper.sendPushToAndroid(notification_data);
                                }
                            }
                        }



                    } else {

                        // WORKER → SEND TO OWNER ONLY (excluding sender)
                        if (senderDtails && senderDtails.role == 2) {
                            notification_data.device_token = userData.device_token;
                            notification_data.device_type = userData.device_type;

                            if (userData.device_type == 1) {
                                await helper.sendPushToIos(notification_data);
                            } else {
                                await helper.sendPushToAndroid(notification_data);
                            }
                        }
                    }

                } else {
                    console.log(req.body, ">>>>>>>>>>>>>>>>>>>>>>>>>>in is_work_today == else");

                    await db.daily_reports.update({
                        work_status: req.body.work_status,
                        finish_time: req.body.finish_time,
                        is_work_today: req.body.is_work_today,
                    }, {
                        where: { project_id: req.body.project_id, date: req.body.date  }
                    });

                    await db.notifications.create({
                        user_by: req.user.id,
                        user_to: projectOjt.user_id,
                        project_id: projectOjt.id,
                        // message: `${senderDtails.first_name} ${senderDtails?.last_name} work finished at ${projectOjt?.project_name} project at ${req.body.finish_time}`,
                        message: 'No work is done today',
                        type: 4,
                        is_read: 0
                    });

                    var notification_data = {
                        // message: 'No work is done today',
                        message: `${senderDtails.first_name} ${senderDtails?.last_name} work finished at ${projectOjt?.project_name} project at ${req.body.finish_time}`,
                        body: `${senderDtails.first_name} ${senderDtails?.last_name} work finished at ${projectOjt?.project_name} project at ${req.body.finish_time}`,
                        title: projectOjt?.project_name,
                        project_name: projectOjt?.project_name,
                        projectImage: projectOjt?.project_image,
                        project_number: projectOjt?.project_number,
                        project_id: projectOjt?.id,
                        project_address: projectOjt?.project_address,
                        name: userData.first_name,
                        type: 4
                    };

                    // ---------- NOTIFICATION RECEIVER LOGIC ----------
                    if (senderDtails && senderDtails.role == 1) {
                        console.log(senderDtails.role, "==============>senderDtails.role =1 in if case");
                        // OWNER → SEND TO ALL WORKERS (excluding sender if sender is a worker)
                        for (let worker of workers) {
                            if (worker.id != senderDtails.id) {
                                notification_data.device_token = worker.device_token;
                                notification_data.device_type = worker.device_type;

                                if (worker.device_type == 1) {
                                    await helper.sendPushToIos(notification_data);
                                } else {
                                    await helper.sendPushToAndroid(notification_data);
                                }
                            }
                        }

                    } else {
                        console.log(senderDtails.role, "==============>senderDtails.role = 2 in else case");
                        // WORKER → SEND TO OWNER ONLY (excluding sender)
                        if (senderDtails && senderDtails.role == 2) {
                            notification_data.device_token = userData.device_token;
                            notification_data.device_type = userData.device_type;

                            if (userData.device_type == 1) {
                                await helper.sendPushToIos(notification_data);
                            } else {
                                await helper.sendPushToAndroid(notification_data);
                            }
                        }
                    }

                }

                let dataReport = await db.daily_reports.findOne({ where: { project_id: req.body.project_id, } });

                return helper.success(res, "Work finished successfully", dataReport);
            }

        } catch (error) {
            console.log(error);
            return helper.error(res, error);
        }
    },


    addDailyReport: async (req, res) => {
        try {

            console.log(req.body, ">>>>>>>>>>>>>>>>>>>req.body addDailyReport");

            var today = new Date();
            var dd = String(today.getDate()).padStart(2, '0');
            var mm = String(today.getMonth() + 1).padStart(2, '0');
            var yyyy = today.getFullYear();
            var currentDate = mm + '/' + dd + '/' + yyyy;
            var timeZones = req.body.timezone
            today = req.body.date ? req.body.date : currentDate;

            let projectOjt = await db.daily_reports.findOne({ where: { project_id: req.body.project_id } })


            if (req.body.is_work_today == 1) {
                let reportId = req.body.report_id

                // let reportId = req.body.project_id
                // console.log(reportId, ">>>>>>>>>>>>>>>>>>>>>>>>>>>>>>reportId");
                if (reportId) {

                    let AddDailyReport = await db.daily_reports.update({
                        site_safety: req.body.site_safety || 0,
                        workers_on_site: req.body.workers_on_site || 0,
                        work_progress: req.body.work_progress || 0,
                        delays: req.body.delays || 0,
                        extra_work: req.body.extra_work || 0,
                        material_delivery: req.body.material_delivery || 0,
                        rentals: req.body.rentals || 0,
                        quality_control: req.body.quality_control || 0,
                        general_notes: req.body.general_notes || 0,
                        status: 1,
                        timeZone: timeZones,
                        finish_time: req.body.finish_time,
                        start_time: req.body.start_time ? req.body.start_time : projectOjt?.start_time,
                        addToList: 1
                    }, {
                        where: { id: reportId }
                    })

                    await db.daily_reports.update({
                        addToList: 1
                    }, {
                        where: { project_id: req.body.project_id }
                    })

                    if (req.body.site_safety == 1) {
                        let str = req.body.accessWorkingArea.split(',')
                        let trimmedArray = str.map(item => item.trim());
                        let accessWorkingAreaString = trimmedArray.join(',');
                        let siteSafety = await db.site_safety.create({
                            project_id: req.body.project_id,
                            daily_reports_id: reportId,
                            date: today,
                            is_accident_today: req.body.is_accident_today,
                            description: req.body.site_description || '',
                            accessWorkingArea: accessWorkingAreaString
                        })

                        // let imgData = await helper.handleImageUpload(req);
                        if (req.body.site_image) {
                            let site_images = JSON.parse(req.body.site_image)
                            site_images.map(async (img) => {
                                await db.safety_images.create({
                                    site_safety_id: siteSafety.id,
                                    image: img.image
                                });

                            })
                        }

                    }

                    if (req.body.userIds) {

                        let user_ids = req.body.userIds.split(',')
                        let working_hours = req.body.workerWorkingHours.split(',')

                        let workersData = user_ids.map((user_id, index) => {
                            let uid = parseInt(user_id);
                            let wh = parseFloat(working_hours[index]);
                            return {
                                daily_reports_id: reportId,
                                user_id: isNaN(uid) ? 0 : uid,
                                working_hours: isNaN(wh) ? 0 : wh,
                                date: today
                            };
                        });
                        let addWorkerOnSite = await db.worker_on_site.bulkCreate(workersData);
                    }

                    if (req.body.work_progress == 1) {


                        let workProgressData = JSON.parse(req.body.workProgressData)

                        for (const item of workProgressData) {
                            let workProgressData = await db.work_progress.create({
                                daily_reports_id: reportId,
                                description: item.description,
                                area_name: item.area,
                            });
                            if (item.images) {
                                for (const image of item.images) {
                                    await db.work_progress_images.create({
                                        work_progress_id: workProgressData.id,
                                        image: image
                                    });
                                }
                            }
                        }


                        // let str = req.body.area_name.split(',')
                        // let trimmedArray = str.map(item => item.trim());
                        // let accessNameString = trimmedArray.join(',');
                        // let workProgress = await db.work_progress.create({
                        //     daily_reports_id: reportId,
                        //     area_name: accessNameString,
                        //     description: req.body.work_description
                        // })
                        // if (req.body.work_images) {
                        //     let work_images = JSON.parse(req.body.work_images)

                        //     work_images.map(async (img) => {
                        //         await db.work_progress_images.create({
                        //             work_progress_id: workProgress.id,
                        //             image: img.image
                        //         });
                        //     })
                        // }

                    }
                    if (req.body.delays == 1) {
                        var delay_cause_ids = req.body.delay_cause_id.split(',') // 1,2,3,4
                        let addDelays = await db.delays.create({
                            daily_reports_id: reportId,
                            delay_hour: req.body.delay_hour || 0,
                            description: req.body.delay_description || '',
                            delay_days: req.body.delay_days || 0
                        })
                        for (let cause_id of delay_cause_ids) {
                            await db.daily_causes.create({
                                delays_id: addDelays.id,
                                delay_cause_id: cause_id.trim() // trim to remove any extra whitespace
                            });
                        }
                        if (req.body.delay_image) {
                            let delay_image = JSON.parse(req.body.delay_image)
                            delay_image.map(async (img) => {
                                await db.delay_images.create({
                                    delay_id: addDelays.id,
                                    image: img.image
                                });
                            })
                        }

                    }
                    if (req.body.extra_work == 1) {
                        let addExtraWork = await db.extra_work.create({
                            daily_reports_id: reportId,
                            description: req.body.extra_description || '',
                        })
                        if (req.body.extra_image) {
                            let extra_image = JSON.parse(req.body.extra_image)

                            extra_image.map(async (img) => {
                                await db.extra_work_images.create({
                                    extra_work_id: addExtraWork.id,
                                    image: img.image
                                });

                            })
                        }


                    }
                    if (req.body.material_delivery == 1) {
                        let addmaterial = await db.material_delivery.create({
                            daily_reports_id: reportId,
                            materal_type: req.body.materal_type,
                            description: req.body.materail_description
                        })
                        if (req.body.materail_image) {
                            let materail_image = JSON.parse(req.body.materail_image)
                            materail_image.map(async (img) => {
                                await db.materail_delivery_images.create({
                                    material_delivery_id: addmaterial.id,
                                    image: img.image
                                });

                            })
                        }

                    }
                    if (req.body.rentals == 1) {

                        let RentalData = JSON.parse(req.body.RentalData)

                        for (const item of RentalData) {
                            let rentalData = await db.rental_items.create({
                                daily_reports_id: reportId,
                                description: item.description,
                                item: item.item,
                                is_item_on_rent: item.is_item_on_rent
                            });
                            if (item.images) {
                                for (const image of item.images) {
                                    await db.rental_items_image.create({
                                        rental_items_id: rentalData.id,
                                        image: image
                                    });
                                }
                            }
                        }

                    }
                    if (req.body.quality_control == 1) {
                        let addDuality_control = await db.quality_control.create({
                            daily_reports_id: reportId,
                            qc_item: req.body.qc_item,
                            description: req.body.quality_description || '',
                        })
                        if (req.body.quality_image) {
                            let quality_image = JSON.parse(req.body.quality_image)
                            quality_image.map(async (img) => {
                                await db.quality_control_image.create({
                                    quality_control_id: addDuality_control.id,
                                    image: img.image
                                });

                            })
                        }

                    }
                    if (req.body.general_notes == 1) {
                        let addGeneralNotes = await db.general_notes.create({
                            daily_reports_id: reportId,
                            description: req.body.general_description || '',
                        })
                        if (req.body.general_image) {
                            let general_image = JSON.parse(req.body.general_image)
                            general_image.map(async (img) => {
                                await db.general_notes_images.create({
                                    general_notes_id: addGeneralNotes.id,
                                    image: img.image
                                });
                            })
                        }

                    }
                    let findReport = await db.daily_reports.findOne({ where: { project_id: req.body.project_id } })

                    return helper.success(res, "Report Added successfully", findReport)
                } else {
                    console.log(">>>>>>>>>>>>>>>>>>>>>>>>>>>>>>if report id not found");


                    let AddDailyReport = await db.daily_reports.create({
                        user_id: req.user.id,
                        project_id: req.body.project_id,
                        user_name: "user",
                        weatherToday: req.body.weatherToday,
                        temperature: req.body.temperature,
                        date: today,
                        is_work_today: req.body.is_work_today,
                        site_safety: req.body.site_safety || 0,
                        workers_on_site: req.body.workers_on_site || 0,
                        work_progress: req.body.work_progress || 0,
                        delays: req.body.delays || 0,
                        extra_work: req.body.extra_work || 0,
                        material_delivery: req.body.material_delivery || 0,
                        rentals: req.body.rentals || 0,
                        quality_control: req.body.quality_control || 0,
                        general_notes: req.body.general_notes || 0,
                        status: 1,
                        timeZone: timeZones,
                        addToList: 1,
                        finish_time: req.body.finish_time,
                        start_time: req.body.start_time ? req.body.start_time : projectOjt?.start_time,
                        // finish_time: req.body.finish_time
                    })

                    if (req.body.site_safety == 1) {
                        let str = req.body.accessWorkingArea.split(',')
                        let trimmedArray = str.map(item => item.trim());
                        let accessWorkingAreaString = trimmedArray.join(',');
                        let siteSafety = await db.site_safety.create({
                            project_id: req.body.project_id,
                            daily_reports_id: AddDailyReport.id,
                            date: today,
                            is_accident_today: req.body.is_accident_today,
                            description: req.body.site_description || '',
                            accessWorkingArea: accessWorkingAreaString
                        })

                        // let imgData = await helper.handleImageUpload(req);
                        if (req.body.site_image) {
                            let site_images = JSON.parse(req.body.site_image)

                            site_images.map(async (img) => {
                                await db.safety_images.create({
                                    site_safety_id: siteSafety.id,
                                    image: img.image
                                });

                            })
                        }

                    }

                    let user_ids = req.body.userIds.split(',')
                    let working_hours = req.body.workerWorkingHours.split(',')

                    let workersData = user_ids.map((user_id, index) => {
                        let uid = parseInt(user_id);
                        let wh = parseFloat(working_hours[index]);
                        return {
                            daily_reports_id: AddDailyReport.id,
                            user_id: isNaN(uid) ? 0 : uid,
                            working_hours: isNaN(wh) ? 0 : wh
                        };
                    });
                    let addWorkerOnSite = await db.worker_on_site.bulkCreate(workersData);

                    if (req.body.work_progress == 1) {
                        let workProgressData = JSON.parse(req.body.workProgressData)

                        for (const item of workProgressData) {
                            let workProgressData = await db.work_progress.create({
                                daily_reports_id: AddDailyReport.id,
                                description: item.description,
                                area_name: item.area,
                            });
                            if (item.images) {
                                for (const image of item.images) {
                                    await db.work_progress_images.create({
                                        work_progress_id: workProgressData.id,
                                        image: image
                                    });
                                }
                            }
                        }

                        // let workProgress = await db.work_progress.create({
                        //     daily_reports_id: AddDailyReport.id,
                        //     area_name: req.body.area_name,
                        //     description: req.body.work_description
                        // })
                        // if (req.body.work_images) {
                        //     let work_images = JSON.parse(req.body.work_images)

                        //     work_images.map(async (img) => {
                        //         await db.work_progress_images.create({
                        //             work_progress_id: workProgress.id,
                        //             image: img.image
                        //         });
                        //     })
                        // }

                    }
                    if (req.body.delays == 1) {
                        var delay_cause_ids = req.body.delay_cause_id.split(',') // 1,2,3,4
                        let addDelays = await db.delays.create({
                            daily_reports_id: AddDailyReport.id,
                            delay_hour: req.body.delay_hour || 0,
                            description: req.body.delay_description || '',
                            delay_days: req.body.delay_days || 0
                        })
                        for (let cause_id of delay_cause_ids) {
                            await db.daily_causes.create({
                                delays_id: addDelays.id,
                                delay_cause_id: cause_id.trim() // trim to remove any extra whitespace
                            });
                        }
                        if (req.body.delay_image) {
                            let delay_image = JSON.parse(req.body.delay_image)
                            delay_image.map(async (img) => {
                                await db.delay_images.create({
                                    delay_id: addDelays.id,
                                    image: img.image
                                });
                            })
                        }

                    }
                    if (req.body.extra_work == 1) {
                        let addExtraWork = await db.extra_work.create({
                            daily_reports_id: AddDailyReport.id,
                            description: req.body.extra_description || '',
                        })
                        if (req.body.extra_image) {
                            let extra_image = JSON.parse(req.body.extra_image)

                            extra_image.map(async (img) => {
                                await db.extra_work_images.create({
                                    extra_work_id: addExtraWork.id,
                                    image: img.image
                                });

                            })
                        }

                    }
                    if (req.body.material_delivery == 1) {
                        let addmaterial = await db.material_delivery.create({
                            daily_reports_id: AddDailyReport.id,
                            materal_type: req.body.materal_type,
                            description: req.body.materail_description
                        })
                        if (req.body.materail_image) {
                            let materail_image = JSON.parse(req.body.materail_image)
                            materail_image.map(async (img) => {
                                await db.materail_delivery_images.create({
                                    material_delivery_id: addmaterial.id,
                                    image: img.image
                                });

                            })
                        }

                    }
                    if (req.body.rentals == 1) {

                        let RentalData = JSON.parse(req.body.RentalData)

                        for (const item of RentalData) {
                            let rentalData = await db.rental_items.create({
                                daily_reports_id: AddDailyReport.id,
                                description: item.description,
                                item: item.item,
                                is_item_on_rent: item.is_item_on_rent
                            });
                            if (item.images) {
                                for (const image of item.images) {
                                    await db.rental_items_image.create({
                                        rental_items_id: rentalData.id,
                                        image: image
                                    });
                                }
                            }
                        }


                    }
                    if (req.body.quality_control == 1) {
                        let addDuality_control = await db.quality_control.create({
                            daily_reports_id: AddDailyReport.id,
                            qc_item: req.body.qc_item,
                            description: req.body.quality_description || '',
                        })
                        if (req.body.quality_image) {
                            let quality_image = JSON.parse(req.body.quality_image)
                            quality_image.map(async (img) => {
                                await db.quality_control_image.create({
                                    quality_control_id: addDuality_control.id,
                                    image: img.image
                                });

                            })
                        }

                    }
                    if (req.body.general_notes == 1) {
                        let addGeneralNotes = await db.general_notes.create({
                            daily_reports_id: AddDailyReport.id,
                            description: req.body.general_description || '',
                        })
                        if (req.body.general_image) {
                            let general_image = JSON.parse(req.body.general_image)
                            general_image.map(async (img) => {
                                await db.general_notes_images.create({
                                    general_notes_id: addGeneralNotes.id,
                                    image: img.image
                                });
                            })
                        }

                    }

                    return helper.success(res, "Report Added successfully", AddDailyReport)
                }
            } else {

                let findUser = await db.users.findOne({ where: { id: req.user.id } });
                if (findUser.subscription_type == 0) {
                    let existingReport = await db.daily_reports.count({
                        where: { user_id: req.user.id }
                    });

                    if (existingReport >= 10) {
                        return helper.failed(res, "Subscription plan allows only Ten Report add.");
                    }
                }

                let AddDailyReport = await db.daily_reports.create({
                    user_id: req.user.id,
                    project_id: req.body.project_id,
                    user_name: "user",
                    weatherToday: req.body.weatherToday,
                    temperature: req.body.temperature,
                    date: today,
                    is_work_today: req.body.is_work_today,
                    site_safety: req.body.site_safety || 0,
                    workers_on_site: req.body.workers_on_site || 0,
                    work_progress: req.body.work_progress || 0,
                    delays: req.body.delays || 0,
                    extra_work: req.body.extra_work || 0,
                    material_delivery: req.body.material_delivery || 0,
                    rentals: req.body.rentals || 0,
                    quality_control: req.body.quality_control || 0,
                    general_notes: req.body.general_notes || 0,
                    status: 1,
                    timeZone: timeZones,
                    addToList: 1,
                    finish_time: req.body.finish_time,
                    start_time: req.body.start_time ? req.body.start_time : projectOjt?.start_time,
                    // finish_time: req.body.finish_time
                })

                return helper.success(res, "Report Added successfully", AddDailyReport)
            }
        } catch (error) {
            console.log(error);
            return helper.error(res, error)
        }
    },

    projectReport: async (req, res) => {
        try {

            const v = new Validator(req.body, {
                date: "required",
                projectId: "required",
            });

            let errorsResponse = await helper.checkValidation(v);
            if (errorsResponse) {
                return helper.failed(res, errorsResponse);
            }

            let projectReport = await db.daily_reports.findOne({
                include: [
                    {
                        model: db.company_details,
                        as: 'userdata',
                        // attributes: ['user_id', 'workers', 'company_id', 'project_image', 'project_name', 'project_number', 'project_address', 'start_date', 'end_date']

                    },
                    {
                        model: db.project_details,
                        as: 'project',
                        attributes: ['user_id', 'workers', 'company_id', 'project_image', 'project_name', 'project_number', 'project_address', 'start_date', 'end_date']

                    },
                ],
                where:
                {
                    project_id: req.body.projectId,
                    Date: req.body.date
                }
            });

            if (!projectReport) {
                return helper.success(res, "No project report found", {})
            }

            return helper.success(res, "project report fetched", projectReport)

        } catch (error) {
            console.log(error);
            return helper.error(res, error)
        }
    },


    check_push: async (req, res) => {
        let deviceToken = req.body.deviceToken


        let data = {
            deviceToken: deviceToken,
            type: 1,
            name: "vikasaini",
            device_type: 2
        }

        // let adata = await helper.sendPushToIos(data)
        res.send('ok')
        jwtClient.authorize(function (err, tokens) {
            if (err) {
                console.log(err);
                return;
            }
            const token = tokens.access_token;
            const apiUrl = `https://fcm.googleapis.com/v1/projects/${push_projectName}/messages:send`;
            const data = {
                "message": {
                    "token": deviceToken,
                    "data": {
                        "body": "my name is vikas",
                        "title": "Drubi Eats"
                    }
                }
            };
            const headers = {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            };
            axios.post(apiUrl, data, { headers })
                .then(response => {
                    console.log('Push Send Succssfully:', response.data);
                    return helper.success(res, "push send done ", response.data)
                }).catch(error => {
                    console.log(error);
                    // return helper.error(res,error)
                });
        });

    },

    editDaiely_report: async (req, res) => {
        try {

            var today = new Date();
            var dd = String(today.getDate()).padStart(2, '0');
            var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
            var yyyy = today.getFullYear();
            today = mm + '/' + dd + '/' + yyyy;
            var reportId = req.body.report_id
            if (reportId) {
                let AddDailyReport = await db.daily_reports.update({
                    site_safety: req.body.site_safety,
                    workers_on_site: req.body.workers_on_site,
                    work_progress: req.body.work_progress,
                    delays: req.body.delays,
                    extra_work: req.body.extra_work,
                    material_delivery: req.body.material_delivery,
                    rentals: req.body.rentals,
                    quality_control: req.body.quality_control,
                    general_notes: req.body.general_notes,
                    finish_time: req.body.finish_time,
                    status: 1
                }, {
                    where: { id: reportId }
                })


                if (req.body.site_safety == 1) {
                    let trimmedArray = req.body.accessWorkingArea.split(',').map(item => item.trim());
                    let accessWorkingAreaString = trimmedArray.join(',');
                    let [siteSafety, created] = await db.site_safety.findOrCreate({
                        where: { daily_reports_id: reportId },
                        defaults: {
                            project_id: req.body.project_id,
                            daily_reports_id: reportId,
                            date: today,
                            is_accident_today: req.body.is_accident_today,
                            description: req.body.site_description || '',
                            accessWorkingArea: accessWorkingAreaString
                        }
                    });
                    if (!created) {
                        await siteSafety.update({
                            project_id: req.body.project_id,
                            date: today,
                            is_accident_today: req.body.is_accident_today,
                            description: req.body.site_description || '',
                            accessWorkingArea: accessWorkingAreaString
                        });
                    }

                    if (req.body.site_image) {
                        await db.safety_images.destroy({
                            where: { site_safety_id: siteSafety.id }
                        });

                        let site_images = JSON.parse(req.body.site_image);
                        for (const img of site_images) {
                            await db.safety_images.create({
                                site_safety_id: siteSafety.id,
                                image: img.image
                            });
                        }
                    } else {
                        await db.safety_images.destroy({
                            where: { site_safety_id: siteSafety.id }
                        });
                    }

                } else {
                    let siteSafety = await db.site_safety.findOne({
                        where: { daily_reports_id: reportId },
                    });
                    if (siteSafety) {
                        await db.site_safety.destroy({
                            where: { id: siteSafety.id }
                        });

                        await db.safety_images.destroy({
                            where: { site_safety_id: siteSafety.id }
                        });
                    }

                }

                let user_ids = req.body.userIds.split(',');
                let working_hours = req.body.workerWorkingHours.split(',');

                await db.worker_on_site.destroy({
                    where: {
                        daily_reports_id: reportId
                    }
                });

                let workersData = user_ids.map((user_id, index) => {
                    let uid = parseInt(user_id);
                    let wh = parseFloat(working_hours[index]);
                    return {
                        daily_reports_id: reportId,
                        user_id: isNaN(uid) ? 0 : uid,
                        working_hours: isNaN(wh) ? 0 : wh,
                        date: req.body.date
                    };
                });
                await db.worker_on_site.bulkCreate(workersData);



                if (req.body.work_progress == 1) {
                    let workProgressData = JSON.parse(req.body.workProgressData);
                    await db.work_progress_images.destroy({
                        where: {
                            work_progress_id: {
                                [db.Sequelize.Op.in]: db.Sequelize.literal(
                                    `(SELECT id FROM work_progress WHERE daily_reports_id = ${reportId})`
                                )
                            }
                        }
                    });

                    await db.work_progress.destroy({
                        where: { daily_reports_id: reportId }
                    });

                    for (const item of workProgressData) {
                        let newWorkProgress = await db.work_progress.create({
                            daily_reports_id: reportId,
                            description: item.description,
                            area_name: item.area
                        });
                        if (item.images && item.images.length > 0) {
                            for (const image of item.images) {
                                await db.work_progress_images.create({
                                    work_progress_id: newWorkProgress.id,
                                    image: image
                                });
                            }
                        }
                    }
                } else {

                    let work_progressdata = await db.work_progress.findOne({
                        where: { daily_reports_id: reportId }
                    });
                    if (work_progressdata) {
                        await db.work_progress_images.destroy({
                            where: {
                                work_progress_id: {
                                    [db.Sequelize.Op.in]: db.Sequelize.literal(
                                        `(SELECT id FROM work_progress WHERE daily_reports_id = ${reportId})`
                                    )
                                }
                            }
                        });

                        await db.work_progress.destroy({
                            where: { daily_reports_id: reportId }
                        });
                    }


                }


                if (req.body.delays == 1) {
                    const delay_cause_ids = req.body.delay_cause_id.split(',').map(id => id.trim());
                    const [delay, created] = await db.delays.findOrCreate({
                        where: { daily_reports_id: reportId },
                        defaults: {
                            daily_reports_id: reportId,
                            delay_hour: req.body.delay_hour || 0,
                            description: req.body.delay_description || '',
                            delay_days: req.body.delay_days || 0
                        }
                    });
                    if (!created) {
                        await delay.update({
                            delay_hour: req.body.delay_hour || 0,
                            description: req.body.delay_description || '',
                            delay_days: req.body.delay_days || 0
                        });
                    }

                    const delayId = delay.id;
                    await db.daily_causes.destroy({ where: { delays_id: delayId } });
                    const dailyCausesData = delay_cause_ids.map(cause_id => ({
                        delays_id: delayId,
                        delay_cause_id: cause_id
                    }));
                    if (dailyCausesData.length) {
                        await db.daily_causes.bulkCreate(dailyCausesData);
                    }

                    if (req.body.delay_image) {
                        const delay_images = JSON.parse(req.body.delay_image);
                        await db.delay_images.destroy({ where: { delay_id: delayId } });
                        const delayImagesData = delay_images.map(img => ({
                            delay_id: delayId,
                            image: img.image
                        }));
                        if (delayImagesData.length) {
                            await db.delay_images.bulkCreate(delayImagesData);
                        }
                    }
                } else {
                    const delaydata = await db.delays.findOne({
                        where: { daily_reports_id: reportId },
                        raw: true
                    });
                    if (delaydata) {
                        const delayId = delaydata.id;
                        await db.delays.destroy({ where: { id: delayId } });
                        await db.daily_causes.destroy({ where: { delays_id: delayId } });
                        await db.delay_images.destroy({ where: { delay_id: delayId } });
                    }

                }

                if (req.body.extra_work == 1) {
                    const [extraWork, created] = await db.extra_work.findOrCreate({
                        where: { daily_reports_id: reportId },
                        defaults: {
                            daily_reports_id: reportId,
                            description: req.body.extra_description || '',
                        }
                    });

                    if (!created) {
                        await extraWork.update({
                            description: req.body.extra_description || '',
                        });
                    }
                    if (req.body.extra_image) {
                        const extra_image = JSON.parse(req.body.extra_image);
                        await db.extra_work_images.destroy({ where: { extra_work_id: extraWork.id } });

                        for (const img of extra_image) {
                            await db.extra_work_images.create({
                                extra_work_id: extraWork.id,
                                image: img.image
                            });
                        }
                    } else {
                        await db.extra_work_images.destroy({ where: { extra_work_id: extraWork.id } });
                    }

                } else {
                    const extraWork = await db.extra_work.findOne({
                        where: { daily_reports_id: reportId },
                    })

                    if (extraWork) {
                        await db.extra_work.destroy({ where: { id: extraWork.id } });
                        await db.extra_work_images.destroy({ where: { extra_work_id: extraWork.id } });
                    }




                }


                if (req.body.material_delivery == 1) {
                    const [materialDelivery, created] = await db.material_delivery.findOrCreate({
                        where: { daily_reports_id: reportId },
                        defaults: {
                            daily_reports_id: reportId,
                            materal_type: req.body.materal_type,
                            description: req.body.materail_description || '',
                        }
                    });
                    if (!created) {
                        await materialDelivery.update({
                            materal_type: req.body.materal_type,
                            description: req.body.materail_description || '',
                        });
                    }
                    if (req.body.materail_image) {
                        const materail_image = JSON.parse(req.body.materail_image);
                        await db.materail_delivery_images.destroy({ where: { material_delivery_id: materialDelivery.id } });


                        for (const img of materail_image) {
                            await db.materail_delivery_images.create({
                                material_delivery_id: materialDelivery.id,
                                image: img.image
                            });
                        }
                    } else {
                        await db.materail_delivery_images.destroy({ where: { material_delivery_id: materialDelivery.id } });
                    }

                } else {

                    const materialDelivery = await db.material_delivery.findOne({
                        where: { daily_reports_id: reportId },

                    });


                    if (materialDelivery) {
                        await db.material_delivery.destroy({ where: { id: materialDelivery.id } });

                        await db.materail_delivery_images.destroy({ where: { material_delivery_id: materialDelivery.id } });
                    }


                }


                if (req.body.rentals == 1) {
                    let RentalData = JSON.parse(req.body.RentalData);
                    await db.rental_items_image.destroy({
                        where: {
                            rental_items_id: {
                                [Op.in]: db.Sequelize.literal(
                                    `(SELECT id FROM rental_items WHERE daily_reports_id = ${reportId})`
                                )
                            }
                        }
                    });

                    await db.rental_items.destroy({
                        where: { daily_reports_id: reportId }
                    });

                    for (const item of RentalData) {
                        let newRentalItem = await db.rental_items.create({
                            daily_reports_id: reportId,
                            description: item.description,
                            item: item.item,
                            is_item_on_rent: item.is_item_on_rent
                        });
                        if (item.images && item.images.length > 0) {
                            for (const image of item.images) {
                                await db.rental_items_image.create({
                                    rental_items_id: newRentalItem.id,
                                    image: image
                                });
                            }
                        }
                    }
                } else {


                    let findrental = await db.rental_items.findOne({
                        where: { daily_reports_id: reportId }
                    })
                    if (findrental) {
                        await db.rental_items_image.destroy({
                            where: {
                                rental_items_id: {
                                    [Op.in]: db.Sequelize.literal(
                                        `(SELECT id FROM rental_items WHERE daily_reports_id = ${reportId})`
                                    )
                                }
                            }
                        });

                        await db.rental_items.destroy({
                            where: { daily_reports_id: reportId }
                        });
                    }


                }





                if (req.body.quality_control == 1) {
                    const [qualityControl, created] = await db.quality_control.findOrCreate({
                        where: { daily_reports_id: reportId },
                        defaults: {
                            daily_reports_id: reportId,
                            qc_item: req.body.qc_item,
                            description: req.body.quality_description || '',
                        }
                    });
                    if (!created) {
                        await qualityControl.update({
                            qc_item: req.body.qc_item,
                            description: req.body.quality_description || '',
                        });
                    }
                    if (req.body.quality_image) {
                        const quality_image = JSON.parse(req.body.quality_image);
                        await db.quality_control_image.destroy({ where: { quality_control_id: qualityControl.id } });


                        for (const img of quality_image) {
                            await db.quality_control_image.create({
                                quality_control_id: qualityControl.id,
                                image: img.image
                            });
                        }
                    } else {
                        await db.quality_control_image.destroy({ where: { quality_control_id: qualityControl.id } });
                    }
                } else {
                    const qualityControl = await db.quality_control.findOne({
                        where: { daily_reports_id: reportId },
                    });

                    if (qualityControl) {
                        await db.quality_control.destroy({ where: { id: qualityControl.id } });
                        await db.quality_control_image.destroy({ where: { quality_control_id: qualityControl.id } });
                    }



                }

                if (req.body.general_notes == 1) {
                    const [generalNotes, created] = await db.general_notes.findOrCreate({
                        where: { daily_reports_id: reportId },
                        defaults: {
                            daily_reports_id: reportId,
                            description: req.body.general_description || '',
                        }
                    });

                    if (!created) {
                        await generalNotes.update({
                            description: req.body.general_description || '',
                        });
                    }
                    if (req.body.general_image) {
                        const general_image = JSON.parse(req.body.general_image);

                        await db.general_notes_images.destroy({ where: { general_notes_id: generalNotes.id } });
                        for (const img of general_image) {
                            await db.general_notes_images.create({
                                general_notes_id: generalNotes.id,
                                image: img.image
                            });
                        }
                    } else {
                        await db.general_notes_images.destroy({ where: { general_notes_id: generalNotes.id } });
                    }
                } else {

                    const general = await db.general_notes.findOne({
                        where: { daily_reports_id: reportId },
                        raw: true, nest: true
                    });
                    if (general) {
                        await db.general_notes_images.destroy({ where: { general_notes_id: general.id } });

                        const generalNotes = await db.general_notes.destroy({
                            where: { daily_reports_id: reportId },
                        });
                    }

                }

                let findReport = await db.daily_reports.findOne({ where: { id: req.body.report_id } })

                return helper.success(res, "Report Edit successfully", findReport)
            }
        } catch (error) {
            console.log(error);
            return helper.error(res, error)
        }
    },

    subscription_buy: async (req, res) => {
        try {


            const v = new Validator(req.body, {
                start_date: "required",
                end_date: "required",
                subscription_type: "required",
            });

            let errorsResponse = await helper.checkValidation(v);
            if (errorsResponse) {
                return helper.failed(res, errorsResponse);
            }

            const updateData = {
                is_subscription: 1,
                start_date: req.body.start_date,
                end_date: req.body.end_date,
                subscription_type: req.body.subscription_type,
            };

            await db.users.update(updateData, {
                where: {
                    id: req.user.id
                }
            });

            // Update All Users subscription Under This Company
            await db.users.update(updateData, {
                where: {
                    company_id: req.body.Id
                }
            });

            let user = await db.users.findOne({ where: { id: req.user.id } });

            return helper.success(res, "Subscription bought successfully", user);
        } catch (error) {
            console.error(error);
            return helper.failed(res, "Something went wrong");
        }
    },

    user_working_hours_old: async (req, res) => {
        try {
            const { worker_id, start_date, project_id, end_date } = req.body;
            const workerProjects = await db.project_workers.findAll({
                where: { worker_id },
                attributes: ['project_id']
            });
            const projectIds = workerProjects.map(item => item.project_id);
            const reports = await db.daily_reports.findAll({
                where: { project_id: { [Op.in]: projectIds } },
                attributes: ['id']
            });
            const reportIds = reports.map(item => item.id);
            const workingHours = await db.worker_on_site.findAll({
                where: {
                    user_id: worker_id,
                    daily_reports_id: { [Op.in]: reportIds },
                    date: {
                        [Op.between]: [
                            new Date(start_date),
                            new Date(end_date)
                        ]
                    }
                },
                include: [
                    {
                        model: db.daily_reports,
                        as: 'daily_report',
                        attributes: ['id', 'project_id'],
                        include: [
                            {
                                model: db.project_details,
                                as: 'project',
                                attributes: ['project_name']
                            }
                        ]
                    }
                ]
            });

            return helper.success(res, "Worker Working Hour", workingHours);

        } catch (error) {
            console.error("Error in user_working_hours:", error);
            return helper.failed(res, "Something went wrong");
        }
    },

    user_working_hours: async (req, res) => {
        try {
            const { worker_id, start_date, project_id, end_date } = req.body;
            const workerProjects = await db.project_workers.findAll({
                where: { worker_id },
                attributes: ['project_id']
            });

            const projectIds = workerProjects.map(item => item.project_id);
            let projectCondition = {};

            if (project_id && project_id > 0) {
                projectCondition.project_id = project_id;
            }
            // else {
            // projectCondition.project_id = { [Op.in]: projectIds };
            //  }

            const reports = await db.daily_reports.findAll({
                where: projectCondition,
                attributes: ['id']
            });

            const reportIds = reports.map(item => item.id);
            const workingHours = await db.worker_on_site.findAll({
                where: {
                    user_id: worker_id,
                    daily_reports_id: { [Op.in]: reportIds },
                    date: {
                        [Op.between]: [
                            new Date(start_date),
                            new Date(end_date)
                        ]
                    }
                },

                include: [
                    {
                        model: db.daily_reports,
                        as: 'daily_report',
                        attributes: ['id', 'project_id'],
                        include: [
                            {
                                model: db.project_details,
                                as: 'project',
                                attributes: ['project_name']
                            }
                        ]
                    }
                ],
                order: [['id', 'DESC']]
            });

            return helper.success(res, "Worker Working Hour", workingHours);

        } catch (error) {
            console.error("Error in user_working_hours:", error);
            return helper.failed(res, "Something went wrong");
        }
    },
    forgot_password: async (req, res) => {
        try {

            const find_user = await db.users.findOne({
                where: {
                    email: req.body.email
                }
            })
            if (!find_user) {
                return helper.error(res, "Email not found");
            }
            const resetToken = await helper.randomStringGenerate(req, res);

            await db.users.update({
                resetToken: resetToken,
                resetTokenExpires: new Date(Date.now() + 3600000), // 1 hour
            }, {
                where: {
                    email: req.body.email
                }
            });
            const resetUrl = `http://${await helper.getHost(
                req,
                res
            )}/resetPassword?token=${resetToken}`; // Add your URL
            const transporter = await helper.nodeMailer();
            const emailTamplate = await helper.forgetPasswordLinkHTML(
                find_user,
                resetUrl
            );
            let data = await transporter.sendMail(emailTamplate);
            console.log(data, "Email sent successfully");
            if (find_user) {
                return helper.success(res, "Password reset link sent to your Email");

            } else {
                throw 'user not found'

            }



        } catch (error) {
            console.log(error);
            return helper.error(res, error);
        }
    },
    // resetPassword: async (req, res) => {
    //     try {
    //         // console.log("Reset password request received########################################################");return

    //         let data = req.user;

    //         res.render("changePasswordUser", { data: data, layout: false });
    //     } catch (error) {
    //         console.error("Reset password error:", error);
    //         return helper.error(
    //             res,
    //             Response.error_msg.resetPwdErr,
    //             error.message
    //         );
    //     }
    // },
    // forgotChangePassword: async (req, res) => {
    //     try {
    //         console.log("Change password request received########################################################");

    //         //Destructing the data
    //         const { id, newPassword, confirmPassword } = req.body;

    //         if (newPassword !== confirmPassword) {
    //             return helper.failed(res, "Passwords do not match");
    //         }

    //         const user = await db.users.findOne({
    //             where: { id: id },
    //             raw: true,
    //         });
    //         console.log(user, "-=-==-user");

    //         if (!user) {
    //             return helper.failed(res, "User not found");
    //         }

    //         const hashedNewPassword = await bcrypt.hash(
    //             newPassword,
    //             12
    //         );
    //         console.log(hashedNewPassword, "=-==-=hashedNewPassword");

    //         await db.users.update(
    //             { password: hashedNewPassword },
    //             { where: { id: id } }
    //         );
    //         // res.redirect("/api/forgotChangePassword");

    //         return res.render("successPassword", {
    //             message: "Password changed successfully", layout: false
    //         });
    //     } catch (error) {
    //         console.error("Error while changing the password", error);
    //         return helper.error(
    //             res,
    //             "Error while changing the password",
    //             error.message
    //         );
    //     }
    // },
    resetPassword: async (req, res) => {
        try {
            const token = req.query.token;

            if (!token) {
                return res.send("Invalid reset link.");
            }

            const user = await db.users.findOne({ where: { resetToken: token } });

            if (!user) {
                return res.send("Invalid or expired reset link.");
            }

            if (user.resetTokenExpires < new Date()) {
                return res.send("Reset link has expired. Please request a new one.");
            }

            // Pass user to render page (no other change)
            let data = user;
            res.render("changePasswordUser", { data: data, layout: false });
        } catch (error) {
            console.error("Reset password error:", error);
            return helper.error(
                res,
                Response.error_msg.resetPwdErr,
                error.message
            );
        }
    },
    forgotChangePassword: async (req, res) => {
        try {
            const { id, newPassword, confirmPassword } = req.body;

            if (newPassword !== confirmPassword) {
                return helper.failed(res, "Passwords do not match");
            }

            if (!newPassword || newPassword.trim().length === 0) {
                return helper.failed(res, "Password cannot be empty or only spaces");
            }

            if (newPassword.length > 20) {
                return helper.failed(res, "Password cannot exceed 20 characters");
            }

            const user = await db.users.findOne({ where: { id: id } });

            if (!user) {
                return helper.failed(res, "User not found");
            }

            if (user.resetTokenExpires < new Date()) {
                return helper.failed(res, "Reset link has expired. Please request a new one.");
            }

            const hashedNewPassword = await bcrypt.hash(newPassword, 12);

            await db.users.update(
                { password: hashedNewPassword, resetToken: null, resetTokenExpires: null },
                { where: { id: id } }
            );

            return res.render("successPassword", {
                message: "Password changed successfully",
                layout: false
            });
        } catch (error) {
            console.error("Error while changing the password", error);
            return helper.error(
                res,
                "Error while changing the password",
                error.message
            );
        }
    },



}