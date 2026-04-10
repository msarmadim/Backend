const db = require("../models")
const helper = require("../helpers/helper");

module.exports = {
    get_delay: async (req, res) => {
        try {
            const delay = await db.delay_check.findAll({});
            return res.status(200).send({
                message: 'All delay get successfully',
                data: delay,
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

    delay_add: async (req, res) => {
        try {

            const delay = await db.delay_check.create({ name: req.body.name });

            return res.status(201).send({
                message: 'Delay Created Successfully',
                data: delay,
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
    delay_update: async (req, res) => {
        try {
            const id = req.params.id;

            const delay = await db.delay_check.update(
                { name: req.body.name },
                {
                    where: {
                        id: id
                    }
                }
            );

            return res.status(200).send({
                message: 'Delay Updated Successfully',
                data: delay,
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

    delete_delay: async (req, res) => {
        try {
            const id = req.params.id;

            const delay = await db.delay_check.destroy(
                {
                    where: {
                        id: id
                    }
                }
            );

            return res.status(200).send({
                message: 'Delay Deleted Successfully',
                data: delay,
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
}