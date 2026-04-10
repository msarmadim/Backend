const db = require("../models")
const helper = require("../helpers/helper");

module.exports = {
    get_roles: async (req, res) => {
        try {
            const roles = await db.roles.findAll({});
            return res.status(200).send({
                message: 'All roles get successfully',
                data: roles,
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

    roles_add: async (req, res) => {
        try {

            const roles = await db.roles.create({ name: req.body.name });

            return res.status(201).send({
                message: 'Roles Created Successfully',
                data: roles,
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
    roles_update: async (req, res) => {
        try {
            const id = req.params.id;

            const role = await db.roles.update(
                { name: req.body.name },
                {
                    where: {
                        id: id
                    }
                }
            );

            return res.status(200).send({
                message: 'Role Updated Successfully',
                data: role,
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

    delete_role: async (req, res) => {
        try {
            const id = req.params.id;

            const role = await db.roles.destroy(
                {
                    where: {
                        id: id
                    }
                }
            );

            return res.status(200).send({
                message: 'Roles Deleted Successfully',
                data: role,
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