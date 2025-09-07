const express = require('express');
const router = express.Router();
const User=require("../models.js/user");
const wrapasync = require('../utils/wrapasync');
const passport = require('passport');
const { saveRedirectUrl } = require('../middlewares');

router.get("/signup", (req, res) => {
    res.render("users/signupform"); // no .ejs needed
});

router.post("/signup",wrapasync(async(req,res,next)=>{
   try{
    let {username,email,password}=req.body;
    newUser=({email,username});
   const registeredUser= await User.register(newUser,password);
   console.log(registeredUser);
   req.login(registeredUser, (err)=>{
    if (err){
        return next(err);
    }
       req.flash("success","User registration successfull");
   res.redirect("/listings");
   })
  
}
catch(e){
    req.flash("error",e.message);
    res.redirect("/signup");
}


}))

router.get("/login",(req,res)=>{
    res.render("users/loginform");
})

router.post("/login",saveRedirectUrl,passport.authenticate("local",{failureRedirect:"/login",failureFlash:true}),(req,res)=>{

        req.flash("success","Welcome to Globehopper ;)")
        let redirectUrl=res.locals.redirectUrl || "/listings" ;
        res.redirect(redirectUrl);
    
})

router.get("/logout",(req,res,next)=>{
    req.logout((err)=>{
        if(err){
            next(err);
        }
        else{
            req.flash("success","logged out successully");
            res.redirect("/listings")
        }
    })
    

})

module.exports = router;
