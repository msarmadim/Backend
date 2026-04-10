const Sequelize = require('sequelize');
module.exports = function (sequelize, DataTypes) {
  return sequelize.define('users', {
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    company_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    role: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      comment: "0=>admin 1=>users"
    },
    first_name: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    last_name: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    image: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    phone_number: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    country_code: {
      type: DataTypes.INTEGER,
      allowNull: false,

    },
    device_token: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    job_title: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    device_type: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    status: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1
    },
    social_id: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },
    social_type: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    is_display_offline: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    is_notification: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    // ALTER TABLE `users` CHANGE `otp` `otp` VARCHAR(50) NOT NULL DEFAULT '';
    otp: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: "",
    },
    otp_verified: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      comment: "1 for verified"
    },
    login_time: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: "",
    },
    forgotPasswordHash: {
      type: DataTypes.STRING(255),
      allowNull: true,
      defaultValue: ''

    },
    start_date: {
      type: DataTypes.DATE,
      allowNull: true, // Allows inserting records without a start_date
      defaultValue: null,
    },
    end_date: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: null
    },
    subscription_type: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    is_subscription: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    resetToken: {
      type: DataTypes.STRING(255),
      allowNull: true,
      defaultValue: ""
    },
    resetTokenExpires: {
      type: DataTypes.DATE,
      allowNull: true,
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
    tableName: 'users',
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
