const Sequelize = require('sequelize');
module.exports = function (sequelize, DataTypes) {
    return sequelize.define('company_details', {
        id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true
        },
        industry_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        role_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        role_type: {
            type: DataTypes.STRING(255),
            allowNull: false,
            defaultValue: ''
        },
        company_name: {
            type: DataTypes.STRING(255),
            allowNull: false,
            defaultValue: ''
        },
        company_size: {
            type: DataTypes.STRING(255),
            allowNull: false,
            defaultValue: ''
            ,
        },
        industry_type: {
            type: DataTypes.STRING(255),
            allowNull: false,
            defaultValue: ""
        },
        logo: {
            type: DataTypes.STRING(255),
            allowNull: false,
            defaultValue: ""
        },
        createdAt: {
            field: 'created_at',
            type: Sequelize.DATE,
        },
        updatedAt: {
            field: 'updated_at',
            type: Sequelize.DATE,
        },
    }, {
        sequelize,
        tableName: 'company_details',
        timestamps: true,
        indexes: [
            {
                name: "PRIMARY",
                unique: true,
                using: "BTREE",
                fields: [
                    { name: "id" },
                ]
            },
        ]
    });
};
