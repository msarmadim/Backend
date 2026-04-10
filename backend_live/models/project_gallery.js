const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('project_gallery', {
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
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue:''
    },
    type_name:{
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue:''
    },
    description: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue:''
    },
    media: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    media_type: {
      type: DataTypes.TINYINT,
      allowNull: false,
      comment: "1=>image,\r\n2=>video"
    }, createdAt: {
      field: 'created_at',
      type: Sequelize.DATE,
    },
    updatedAt: {
      field: 'updated_at',
      type: Sequelize.DATE,
    },
  }, {
    sequelize,
    tableName: 'project_gallery',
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
