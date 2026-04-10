const db = require("../models")
const helper = require("../helpers/helper");



module.exports = {

    add_faq_post: async (req, res) => {
        try {
            await db.faq.create(req.body)
            return helper.success(res, "FAQ Added Successfully",{})
        } catch (error) {
            console.log(error);
        }
    },
    faq_listing: async (req, res) => {
        try {
            let data = await db.faq.findAll({})
            return helper.success(res, "FAQ listed Successfully",data)
            
        } catch (error) {
            console.log(error);
        }
    },
    update_faq_post: async (req, res) => {
        try {
            if (!req.session.user) return res.redirect("/login");
            await db.faq.update({ question: req.body.question, answer: req.body.answer }, { where: { id: req.params.id } })
            res.redirect('/faq_listing')
        } catch (error) {
            console.log(error);
        }
    },
}