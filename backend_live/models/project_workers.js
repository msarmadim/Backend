const Sequelize = require('sequelize');
module.exports = function (sequelize, DataTypes) {
    return sequelize.define('project_workers', {
        id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true
        },
        project_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        worker_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        job_type: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue:0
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
        tableName: 'project_workers',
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
