const db = require("../models")
const helper = require("../helpers/helper");

module.exports = {
    support_listing: async (req, res) => {
        try {
            const support = await db.support.findAll({});
            console.log(support,"DDDDd");
            return res.status(200).send({
                message: 'get support list successfully',
                data: support,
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

    support_view: async (req, res) => {
        try {
            const support = await db.support.findOne({
                where:{
                    id:req.params.id
                }
            });

            return res.status(200).send({
                message: 'get support list successfully',
                data: support,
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
  

    add_support:async(req, res)=>{
        try {
            console.log(req.body,";ddddddddddddddddddd");
            const {name, email, phone, country_code, message} = req.body
            const response = await db.support.create({
                name, email, country_code, phone, message
            })
            console.log(response,"responseresponse");

            if(response){
                return res.status(200).send({
                    message:"Support added successfully",
                    data: response,
                    success:true
                })
            }
        } catch (error) {
            console.log(error);
            return res.status(500).send({
                message: 'Internal server error',
                success: false,
                error: error.message,
            });
        }
    }

}