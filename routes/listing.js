const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema, reviewSchema} = require("../schema.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, validateListing, isOwner } = require("../middleware.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });

const listingController = require("../controllers/listings.js");

//index route
router.get("/", wrapAsync (listingController.index));

//new route
router.get("/new", isLoggedIn, wrapAsync(listingController.renderNewForm));

router.get("/search", async (req, res) => {
    let { query } = req.query;

    if (!query) {
        return res.redirect("/listings");
    }

    let results = await Listing.find({
        $or: [
            { title: { $regex: query, $options: "i" } },
            { location: { $regex: query, $options: "i" } },
            { country: { $regex: query, $options: "i" } }
        ]
    });

    res.render("listings/index", { allListings: results });
});

//show route
router.get("/:id", wrapAsync (listingController.showListing));

//create route
router.post("", isLoggedIn ,validateListing, upload.single("listing[image]"), wrapAsync(listingController.createListing));

//Edit route
router.get("/:id/edit",isLoggedIn, isOwner , wrapAsync (listingController.renderEditForm));

//update route
router.put("/:id", isLoggedIn ,upload.single("listing[image]"), validateListing, wrapAsync(listingController.updateListing));

//Delete route
router.delete("/:id",isLoggedIn ,wrapAsync (listingController.deleteListing));




module.exports = router;