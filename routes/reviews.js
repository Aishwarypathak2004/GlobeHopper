const express = require('express');
const router = express.Router({mergeParams: true});
const listing=require("../models.js/listings.js");
const review=require("../models.js/reviews.js");
const wrapAsync=require("../utils/wrapasync.js");
const { reviewSchema } = require("../schemas.js");
const ExpressError=require("../utils/expresserror.js");



const validateReview=(req,res,next)=>{
  let {error}=reviewSchema.validate(req.body);
  if(error){
    let errormsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errormsg);
  } else{
    next()
  }
  }


router.post("/",validateReview,wrapAsync( async(req,res)=>{
let list= await listing.findById(req.params.id)
let newReview=new review(req.body.review);

list.reviews.push(newReview);
await newReview.save();
await list.save();
 req.flash("success","New review added");
res.redirect(`/listings/${list._id}`);
}
))

router.delete("/:reviewId",wrapAsync(async(req,res)=>{

  let list= await listing.findById(req.params.id)
  let {id, reviewId}=req.params;
  listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}})
  await review.findByIdAndDelete(reviewId);
   req.flash("success","Review Deleted");


  res.redirect(`/listings/${list._id}`);


}))

module.exports=router;