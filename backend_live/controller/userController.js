const db = require("../models")
const helper = require("../helpers/helper");
const sequelize = require("sequelize");
const { raw } = require("express");
db.project_workers.belongsTo(db.workers, { foreignKey: "worker_id" });

module.exports = {
    get_all_users: async (req, res) => {
        try {
            const user = await db.users.findAll({
                attributes: {
                    include: [
                        // [sequelize.literal(`ifnull((SELECT company_name FROM company_details WHERE user_id=users.id ),'' LIMIT 1)`), 'company_name'],
                        [
                            sequelize.literal(`(SELECT company_name FROM company_details WHERE user_id = users.id LIMIT 1)`),'company_name'
                        ]
                    ],
                },
                where: {
                    role: 1
                },
                order: [
                    ['id', 'DESC']
                ],
            });
            return res.status(200).send({
                message: 'All user get successfully',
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
    user_detail: async (req, res) => {
        try {
            const user = await db.users.findOne({
                attributes: {
                    include: [
                        [sequelize.literal(`ifnull((SELECT company_name FROM company_details WHERE user_id=users.id ),'')`), 'company_name'],
                    ],
                },
                where: {
                    role: 1,
                    id: req.params.id
                }
            });

            const company = await db.company_details.findOne({
                where: {
                    user_id: req.params.id
                },
                raw: true
            })
            let workers = []
            let project = []

            if (company) {

                workers = await db.workers.findAll({
                    where: {
                        company_id: company.id
                    },
                    raw: true
                })

                project = await db.project_details.findAll({
                    where: {
                        company_id: company.id
                    },
                    raw: true
                })
            }


            return res.status(200).send({
                message: 'All user get successfully',
                data: { user, company,workers, project },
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
    status_update: async (req, res) => {
        try {
            const id = req.params.id;

            const user = await db.users.update(
                { status: req.body.status },
                {
                    where: {
                        id: id
                    }
                }
            );
            if (!user) {
                return res.status(404).send('User not Found');
            }
            return res.status(200).send({
                message: 'status Updated Succesfuly',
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

    project_detail: async (req, res) => {
        try {

            let project = await db.project_details.findOne({
                where: {
                    id: req.params.id
                },
                raw: true
            })
            project = project ? project : {};

            let find_workers = await db.project_workers.findAll({
                include: [{
                    model: db.workers
                }],
                where: {
                    project_id: req.params.id,
                },
            })

            let workers = []
            for (let i in find_workers) {
                let worker = find_workers[i]?.dataValues?.worker;
                workers.push(worker)
            }


            return res.status(200).send({
                message: 'Get Project Details successfully',
                data: { project, workers },
                success: true,
            });
        } catch (error) {
            return res.status(400).send({
                message: 'Internal server error',
                success: false,
                error: error.message,
            });
        }
    },

    worker_detail: async (req, res) => {
        try {
    
            let worker = await db.workers.findOne({
                attributes: {
                    include: [
                        [sequelize.literal(`ifnull((SELECT company_name FROM company_details WHERE id=workers.company_id ),'')`), 'company_name'],
                    ],
                },
                where: {
                    id: req.params.id,
                }
            })

            console.log(worker,"DDDDDSSSSSS");

            return res.status(200).send({
                message: 'Get Worker Details successfully',
                data: worker ? worker : {},
                success: true,
            });
        } catch (error) {
            return res.status(400).send({
                message: 'Internal server error',
                success: false,
                error: error.message,
            });
        }
    },

    


}