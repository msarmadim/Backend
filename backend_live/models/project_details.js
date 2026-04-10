const Sequelize = require('sequelize');
module.exports = function (sequelize, DataTypes) {
    return sequelize.define('project_details', {
        id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        workers: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        company_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        project_image: {
            type: DataTypes.STRING(255),
            allowNull: false,
            defaultValue:''
        },
        project_name: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        project_number: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        project_address: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        project_latitude: {
            type: DataTypes.DECIMAL(10, 8),
            allowNull: true,
            defaultValue: 0,
        },
        project_longitude: {
            type: DataTypes.DECIMAL(10, 7),
            allowNull: true,
            defaultValue: 0,
        },
        project_country: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        project_city: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        postal_code: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        province: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        start_date: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue:0
        },
        end_date: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue:0
        },
        project_status: {
            type: DataTypes.INTEGER,
            allowNull: false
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
        tableName: 'project_details',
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
