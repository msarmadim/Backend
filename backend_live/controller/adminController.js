const db = require("../models")
const bcrypt = require("bcrypt")
const {
    v4: uuidv4
} = require('uuid');

var path = require('path');
const jwt = require('jsonwebtoken')
const helper = require("../helpers/helper");

module.exports = {

    login: async (req, res) => {
        try {
            const admin = await db.users.findOne({
                where: {
                    email: req.body.email,
                    role: 0
                },
                raw: true
            });
            if (!admin) {
                return res.status(400).json({error:'Invalid Email'});
            }
            // compare password with hashed password in database
            const validPass = await bcrypt.compareSync(
                req.body.password,
                admin.password,
            );
            if (!validPass) {
                return res.status(400).json({error:'Invalid password'});
            }
            let token = jwt.sign({ id: admin.id }, process.env.SECRET_KEY, {
                expiresIn: '24h',
            });
            admin.token = token;

            return res.status(200).send({
                message: 'Admin Login Successfully',
                data: admin,
                token: token,
            });
        } catch (error) {
            console.error('Error signing JWT token:', error);
            if (error.name === 'ValidationError') {
                // Handle validation errors
                let validationErrors = {};
                for (const field in error.errors) {
                    validationErrors[field] = error.errors[field].message;
                }
                return res.status(403).send({
                    message: 'Validation error',
                    success: false,
                    errors: validationErrors,
                });
            } else {
                return res.status(500).send({
                    message: 'Failed to sign JWT token',
                    success: false,
                    error: error.message,
                });
            }
        }
    },

    getProfile: async (req, res) => {
        try {
            const user = await db.users.findOne({ role: 0 });
            return res.status(200).send({
                message: 'Admin get successfully',
                data: user,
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

    updateProfile: async (req, res) => {    
        try {
            const id = req.params.id;
            const { first_name, last_name,image, phone_number } = req.body;
            
            const Admin = await db.users.update({
                first_name,
                last_name,
                image,
                phone_number
            }, {
                where: {
                    id: id
                }
            })

            if (!Admin) {
                return res.status(404).send('User not Found');
            }
            return res.status(200).send({
                message: 'Updated Succesfully',
                data: Admin,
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

    changePassword: async (req, res) => {
        try {
            const id = req.params.id;
            const { currentPassword, newPassword, confirmPassword } = req.body;
            const admin = await db.users.findOne({
                where: {
                    id: id
                },
                raw: true
            });

            if (!admin) {
                return res.status(400).send('Admin Not found');
            }
            const isPasswordMatch = await bcrypt.compare(
                currentPassword,
                admin.password,
            );
            if (!isPasswordMatch) {
                return res.status(400).send('Incorrect current password');
            }
            if (newPassword !== confirmPassword) {
                return res
                    .status(400)
                    .send('New Password and Confirm Password are not same');
            }
            const hashedNewPassword = await bcrypt.hash(newPassword, admin.password);
            await db.users.update({
                password: hashedNewPassword
            }, {
                where: {
                    id: id
                }
            })

            return res.status(200).json({
                message: 'Password Updated Successfully',
            });
        } catch (error) {
            return res.status(500).send({
                message: 'Internal server error',
                success: false,
                error: error.message,
            });
        }
    },
    logout: async (req, res) => {
        try {
            if (!req.user) {
                return res.status(401).json({ message: 'Unauthorized' });
            }

            await user.update(
                {
                    device_token: 0,
                    login_time: 0,
                },
                {
                    where: {
                        id: req.user.id,
                    },
                }
            );

            return res.status(200).json({
                success: true,
                message: 'Logout Successfully',
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: 'Internal server error',
                error: error.message,
            });
        }
    },
    upload_file: async (req, res) => {
        try {
            if (!req.user) {
                return res.status(401).json({ message: 'Unauthorized' });
            }

            let file;
            if (req.files && req.files.image) {
                var image = req.files.image;
                if (image) {
                    file = helper.fileUpload(image, "images");
                }
            }

            return res.status(200).json({
                data: file,
                success: true,
                message: 'Logout Successfully',
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: 'Internal server error',
                error: error.message,
            });
        }
    },


}