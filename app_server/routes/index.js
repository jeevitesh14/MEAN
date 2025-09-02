const express = require('express'); 
const router = express.Router(); 
const crtlLocations = require('../controllers/locations'); 
const ctrlOthers = require('../controllers/others');
/*Locations page.*/ 
router.get('/',crtlLocations.homelist); 
router.get('/location',crtlLocations.locationInfo);
router.get('/location/review/new',crtlLocations.addReview);
/*Other pages.*/
router.get('/about', ctrlOthers.about);
module.exports=router; 