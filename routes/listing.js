const express = require('express');
const router = express.Router();
const wrapAsync=require("../utils/wrapasync.js");
const {listingSchema } = require("../schemas.js");
const ExpressError=require("../utils/expresserror.js");
const listing=require("../models.js/listings.js");
const {isloggedin}=require("../middlewares.js")



const validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    let msg = error.details.map(el => el.message).join(",");
    throw new ExpressError(400, msg);
  } else {
    next();
  }
};



router.get("/",wrapAsync(async(req,res)=>{
  let alllistings= await listing.find({})
  res.render("./listings/index.ejs",{alllistings})
}))

router.get("/new",isloggedin,(req,res)=>{
  console.log(req.user);


  res.render("./listings/new.ejs");
})

router.get("/:id", wrapAsync(async(req, res) => {
  let {id} = req.params;
  const listings = await listing.findById(id).populate("reviews").populate("owner");

  if (!listings) {
    req.flash("error", "Your requested listing doesn't exist");
    return res.redirect("/listings"); // ✅ use return to stop execution
  }
  console.log(listings);

  res.render("./listings/show.ejs", { listings }); // ✅ only called once
}));
router.post("/",validateListing, wrapAsync (async(req,res,next)=>{

const newlisting=new listing(req.body.listing);
newlisting.owner=req.user._id;
 await  newlisting.save()
 req.flash("success","New listing added");
 res.redirect("/listings")}

)
)
router.get("/:id/edit",isloggedin,wrapAsync(async(req,res)=>{

       let {id}=req.params;
  const listings= await listing.findById(id);
  if (!listings) {
    req.flash("error", "Your requested listing doesn't exist");
    return res.redirect("/listings"); // ✅ use return to stop execution
  }
  res.render("./listings/edit.ejs",{listings});

}))

router.put("/:id",validateListing,wrapAsync(async(req,res,next)=>{


  let {id}=req.params;

  await listing.findByIdAndUpdate(id, {...req.body.listing})
   req.flash("success","listing updated");
  
    res.redirect("/listings");

  }
  
))

router.delete("/:id",isloggedin,wrapAsync(async(req,res)=>{
    let {id}=req.params;

    await listing.findByIdAndDelete(id);
     req.flash("success","Listing Deleted");
    res.redirect("/listings");
  

}))
module.exports=router