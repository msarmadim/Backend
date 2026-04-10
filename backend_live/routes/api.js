var express = require('express');
const routes = express.Router();
const authenticateJWT = require('../middleware/auth').authenticateJWT
const forgotPasswordVerify = require('../helpers/nextHelpers').forgotPasswordVerify;
const apiController = require('../controller/api controller/apiController');
const auth = require('../middleware/auth');
routes.post('/checkEmaiPhone', apiController.checkEmaiPhone);
routes.post('/singup', apiController.sign_up);
routes.post('/login', apiController.login);
routes.post('/logout', authenticateJWT, apiController.logout);
routes.post('/verifyotp', authenticateJWT, apiController.verifyotp);
routes.post('/resendOtp', authenticateJWT, apiController.resendOtp);
routes.post('/editprofile', authenticateJWT, apiController.editprofile);
routes.get('/getprofile', authenticateJWT, apiController.getprofile);
routes.post('/changePassword', authenticateJWT, apiController.changePassword);

routes.post('/forgot_password',apiController.forgot_password)
routes.get("/resetPassword", forgotPasswordVerify, apiController.resetPassword);
routes.post('/forgotChangePassword',apiController.forgotChangePassword)
routes.post('/cms', apiController.cms)
routes.get('/terms-conditions', apiController.termsAndConditions)
routes.get('/privacy-policy', apiController.privacyPolicy)
routes.get('/industryListing', apiController.industryListing);
routes.get('/roleListing', apiController.roleListing);

routes.post('/notificationStatus', authenticateJWT, apiController.notificationStatus);
routes.get('/notificationList', authenticateJWT, apiController.notificationList);
routes.post('/isRead', authenticateJWT, apiController.isRead);


routes.post('/editCompany', authenticateJWT, apiController.editCompany);
routes.get('/getCompany', authenticateJWT, apiController.getCompany);

/*-------------------------addProject------------------*/

routes.post('/addProject', authenticateJWT, apiController.addProject);
routes.get('/projectListing', authenticateJWT, apiController.projectListing);
routes.post('/addMedia', authenticateJWT, apiController.addMedia);
routes.post('/gallery', authenticateJWT, apiController.gallery);
routes.get('/delayCause', apiController.delayCause);
routes.post('/deleteProject', authenticateJWT, apiController.deleteProject);
routes.post('/editProject', authenticateJWT, apiController.editProject);
routes.post("/deleteAccount",authenticateJWT,apiController.deleteAccount);


/*-------------------------Workers----------------------*/

routes.post('/addWorker', authenticateJWT, apiController.addWorker);
routes.post('/editWorker', authenticateJWT, apiController.editWorker);
routes.post('/workerList', authenticateJWT, apiController.projectWorkerList);
routes.post('/companyworkerList', authenticateJWT, apiController.companyworkerList);

routes.post('/addProjectWorker', authenticateJWT, apiController.addProjectWorker);
routes.post('/deleteWorker', authenticateJWT, apiController.deleteWorker);
routes.post('/assignjobs', authenticateJWT, apiController.assignjobs);

routes.post('/workStatus', authenticateJWT, apiController.workStatus);
routes.post('/addDailyReport', authenticateJWT, apiController.addDailyReport);
routes.post('/listDailyReport', authenticateJWT, apiController.listDailyReport);
routes.post('/saveReport', authenticateJWT, apiController.saveReport);
routes.post('/viewDailyReport', authenticateJWT, apiController.viewDailyReport);
routes.post('/insightsFilter', apiController.insightsFilter);
routes.post('/editDaiely_report', authenticateJWT, apiController.editDaiely_report);
routes.post('/projectReport', authenticateJWT, apiController.projectReport);


routes.post('/deleteImg', apiController.deleteImg);
routes.post('/uploded_files', apiController.uploded_files);

routes.post('/demoo', apiController.demoo)
routes.get("/accountDelete", apiController.accountDelete);

routes.post('/check_push', apiController.check_push);


routes.post("/subscription_buy",authenticateJWT, apiController.subscription_buy);
routes.post("/user_working_hours", authenticateJWT,apiController.user_working_hours),

module.exports = routes;

