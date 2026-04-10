const Sequelize = require('sequelize');
module.exports = function (sequelize, DataTypes) {
  return sequelize.define('daily_reports', {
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
    project_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },

    start_time: {
      type: DataTypes.TIME,
      allowNull: false,
      defaultValue:0
    },
    finish_time: {
      type: DataTypes.TIME,
      allowNull: false,
      defaultValue:0
    },

    user_name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    weatherToday: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    temperature: {
      type: DataTypes.STRING(100),
      allowNull: false,
      defaultValue:""
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    is_work_today: {
      type: DataTypes.TINYINT,
      allowNull: false,
      comment: "0=>no,\r\n1=>yes"
    },
    site_safety: {
      type: DataTypes.TINYINT,
      allowNull: false,
      comment: "0=>no,\r\n1=>yes"
    },
    workers_on_site: {
      type: DataTypes.TINYINT,
      allowNull: false,
      comment: "0=>no,\r\n1=>yes"
    },
    work_progress: {
      type: DataTypes.TINYINT,
      allowNull: false,
      comment: "0=>no,\r\n1=>yes"
    },
    delays: {
      type: DataTypes.TINYINT,
      allowNull: false,
      comment: "0=>no,\r\n1=>yes"
    },
    extra_work: {
      type: DataTypes.TINYINT,
      allowNull: false,
      comment: "0=>no,\r\n1=>yes"
    },
    material_delivery: {
      type: DataTypes.TINYINT,
      allowNull: false,
      comment: "0=>no,\r\n1=>yes"
    },
    rentals: {
      type: DataTypes.TINYINT,
      allowNull: false,
      comment: "0=>no,\r\n1=>yes"
    },
    quality_control: {
      type: DataTypes.TINYINT,
      allowNull: false,
      comment: "0=>no,\r\n1=>yes"
    },
    general_notes: {
      type: DataTypes.TINYINT,
      allowNull: false,
      comment: "0=>no,\r\n1=>yes"
    },
    status: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    addToList: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    work_status:{
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    timeZone:{
      type: DataTypes.STRING(100),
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
    tableName: 'daily_reports',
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
