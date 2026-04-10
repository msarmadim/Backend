const db = require("../models")
const helper = require("../helpers/helper");

module.exports = {
    get_safety: async (req, res) => {
        try {
            const safety = await db.safety_check.findAll({});
            return res.status(200).send({
                message: 'All safety get successfully',
                data: safety,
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

    safety_add: async (req, res) => {
        try {

            const safety = await db.safety_check.create({ name: req.body.name });

            return res.status(201).send({
                message: 'Safety Created Successfully',
                data: safety,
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
    safety_update: async (req, res) => {
        try {
            const id = req.params.id;

            const safety = await db.safety_check.update(
                { name: req.body.name },
                {
                    where: {
                        id: id
                    }
                }
            );

            return res.status(200).send({
                message: 'Safety Updated Successfully',
                data: safety,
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

    delete_safety: async (req, res) => {
        try {
            const id = req.params.id;

            const safety = await db.safety_check.destroy(
                {
                    where: {
                        id: id
                    }
                }
            );

            return res.status(200).send({
                message: 'Safety Deleted Successfully',
                data: safety,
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