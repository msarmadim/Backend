var express = require('express');
var router = express.Router();
const { authenticateHeader, authenticateJWT } = require('../helpers/nexthelper');
const adminController = require('../controller/adminController');
const userController = require('../controller/userController');
const categoryController = require("../controller/categoryController")
const cmsController = require("../controller/cmsController")
const dashboardController = require('../controller/dashboardController');
const supportController = require("../controller/supportController")
const rolesController = require("../controller/rolesController")
const safetyController = require("../controller/safetyController")
const delayController = require("../controller/delayController")

router.post('/login', adminController.login);

router.use(authenticateHeader);
router.get('/getProfile', authenticateJWT, adminController.getProfile);
router.post('/updateProfile/:id', authenticateJWT, adminController.updateProfile);
router.post('/changePassword/:id', authenticateJWT, adminController.changePassword);
router.get('/logout', authenticateJWT, adminController.logout);
router.post('/upload_file', authenticateJWT, adminController.upload_file);


/***************************** DashBoard Controller ************************************/

router.get('/dashboard',authenticateJWT,dashboardController.Dashboard);
router.get('/dashboardChart',authenticateJWT,dashboardController.DashboardChart);



/***************************** User Controller ************************************/

router.get('/getAllUsers',authenticateJWT,userController.get_all_users);
router.get('/getUserDetail/:id',authenticateJWT,userController.user_detail);
router.put('/statusUpdate/:id',authenticateJWT,userController.status_update);
router.get('/projectDetail/:id',authenticateJWT,userController.project_detail);
router.get('/workerDetail/:id',authenticateJWT,userController.worker_detail);


/***************************** Category Controller ************************************/

router.get('/getCategories',authenticateJWT,categoryController.get_categories);
router.post('/addCategory',authenticateJWT,categoryController.category_add);
router.put('/updateCategory/:id',authenticateJWT,categoryController.category_update);
router.delete('/deleteCategory/:id',authenticateJWT,categoryController.delete_category);


/***************************** Roles Controller ************************************/

router.get('/getRoles',authenticateJWT,rolesController.get_roles);
router.post('/addRole',authenticateJWT,rolesController.roles_add);
router.put('/updateRole/:id',authenticateJWT,rolesController.roles_update);
router.delete('/deleteRole/:id',authenticateJWT,rolesController.delete_role);


/***************************** Safety Controller ************************************/

router.get('/getSafety',authenticateJWT,safetyController.get_safety);
router.post('/addSafety',authenticateJWT,safetyController.safety_add);
router.put('/updateSafety/:id',authenticateJWT,safetyController.safety_update);
router.delete('/deleteSafety/:id',authenticateJWT,safetyController.delete_safety);

/***************************** Delay Controller ************************************/

router.get('/getDelay',authenticateJWT,delayController.get_delay);
router.post('/addDelay',authenticateJWT,delayController.delay_add);
router.put('/updateDelay/:id',authenticateJWT,delayController.delay_update);
router.delete('/deleteDelay/:id',authenticateJWT,delayController.delete_delay);

/***************************** CMS Controller ************************************/

router.get('/getCms',authenticateJWT,cmsController.getCms);
router.put('/updateCms/:id',authenticateJWT,cmsController.updateCms);


/***************************** Support Controller ************************************/

router.post('/add_support',supportController.add_support);
router.get('/supportListing',authenticateJWT,supportController.support_listing);
router.get('/supportView/:id',authenticateJWT,supportController.support_view);
// router.post("/deleteAccount",authenticateJWT,supportController.deleteAccount);





module.exports = router;
