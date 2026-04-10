const db = require("../models")
const helper = require("../helpers/helper");

module.exports = {
    getCms: async (req, res) => {
        try {
            let get_cms = await db.cms.findAll({
                raw: true,
            });

            return helper.success(res, "Get CMS Successfully.", get_cms);

        } catch (error) {
            console.log(error)
        }
    },
    updateCms: async (req, res) => {

        let data = await db.cms.update(
            { content: req.body.content, title: req.body.title },
            { where: { id: req.params.id } }
        );

        return helper.success(res, "Updated CMS successfully.", data)

    },
}