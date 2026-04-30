const Listing = require("../models/listing.js")
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema, reviewSchema} = require("../schema.js");

module.exports.index = async (req,res) =>{
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", {allListings});
}

module.exports.renderNewForm = async(req,res) =>{
    res.render("listings/new.ejs");
}

module.exports.showListing = async (req, res) =>{
    let {id} = req.params;
    const listing = await Listing.findById(id) .populate({path: "reviews", populate:{path:"author",},}).populate("owner");
    if(!listing){
        req.flash("error", "Listing does not exist");
        return res.redirect("/listings");
    }
    // console.log(listing);  
    res.render("listings/show.ejs", {listing});
}

module.exports.createListing = async(req,res,next) =>{
    let url = req.file.path;
    let filename = req.file.filename;
    let result  = listingSchema.validate(req.body);
    console.log(result);
    if (result.error) {
        throw new ExpressError(400, result.error);
    }
    // if(!req.body.listing) {
    //     throw new ExpressError(400, "Send valid data for listing");
    // }
        //let{title,description,image,price,country,location} = req.body;
        //let listing = req.body.listing;
        const newListing = new Listing(req.body.listing);
        newListing.owner = req.user._id;
        newListing.image = {url, filename};
        await newListing.save();
        req.flash("success" , "New Listing Created!");
        res.redirect("/listings");
}

module.exports.renderEditForm = async(req,res) =>{
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error", "Listing does not exist");
        return res.redirect("/listings");
    }

    let originalimageurl = listing.image.url;
    originalimageurl = originalimageurl.replace("/upload", "/upload/w_250")
    res.render("listings/edit.ejs", {listing, originalimageurl});
}

module.exports.updateListing = async(req,res) =>{
    let { id } = req.params;
    // if(!req.body.listing) {
    //     throw new ExpressError(400, "Send valid data for listing");
    // }
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    if(typeof req.file !== "undefined"){
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url, filename};
        await listing.save();
    }
    req.flash("success" , "Listing Updated!");
    res.redirect(`/listings/${id}`);
}

module.exports.deleteListing = async(req,res) =>{
    let { id } = req.params;
    const deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success" , "Listing Deleted !");
    res.redirect("/listings") 
}