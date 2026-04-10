const db = require("../models")
const helper = require("../helpers/helper");

module.exports = {
    get_categories: async (req, res) => {
        try {
            const category = await db.category.findAll({});
            return res.status(200).send({
                message: 'All user get successfully',
                data: category,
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

    category_add: async (req, res) => {
        try {

            const category = await db.category.create({ name: req.body.name });

            return res.status(201).send({
                message: 'Category Created Successfully',
                data: category,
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
    category_update: async (req, res) => {
        try {
            const id = req.params.id;

            const category = await db.category.update(
                { name: req.body.name },
                {
                    where: {
                        id: id
                    }
                }
            );

            return res.status(200).send({
                message: 'Category Updated Successfully',
                data: category,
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

    delete_category: async (req, res) => {
        try {
            const id = req.params.id;

            const category = await db.category.destroy(
                {
                    where: {
                        id: id
                    }
                }
            );

            return res.status(200).send({
                message: 'Category Deleted Successfully',
                data: category,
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