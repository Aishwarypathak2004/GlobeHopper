const express=require("express");
const app=express();
const mongoose=require("mongoose");
const listing=require("./models.js/listings.js")
const path=require("path");
const ejsMate = require("ejs-mate");  
const methodOverride=require("method-override");
const mongo_url="mongodb://127.0.0.1:27017/globehopper";

 
async function main() {
  await mongoose.connect(mongo_url);

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}
main().then(()=>{console.log("Connected to DB")}).catch((err)=>{console.log(err);})

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname,"/public")))

app.get("/",(req,res)=>{

    res.redirect("/listings")

})
// app.get("/testlisting",async(req,res)=>{

//   let sampleListing = new listing({
//     title:"My New Villa",
//     description:"By the beach",
//     price:1200,
//     location:"calangute, Goa",
//     country:"India",
//   })

//    await sampleListing.save()
//    console.log("success")
//    res.send("successful testing")




//     })

app.get("/listings",async(req,res)=>{
  let alllistings= await listing.find({})
  res.render("./listings/index.ejs",{alllistings})
})

app.get("/listings/new",(req,res)=>{
  res.render("./listings/new.ejs");
})

app.get("/listings/:id",async(req,res)=>{

  let {id}=req.params;
  const listings= await listing.findById(id);
  res.render("./listings/show.ejs",{listings})



})
app.post("/listings",async(req,res)=>{
const newlisting=new listing(req.body.listing);
 await  newlisting.save()
 res.redirect("/listings")
})

app.get("/listings/:id/edit",async(req,res)=>{

       let {id}=req.params;
  const listings= await listing.findById(id);
  res.render("./listings/edit.ejs",{listings});

})

app.put("/listings/:id",async(req,res)=>{


  let {id}=req.params;
  await listing.findByIdAndUpdate(id, {...req.body.listing})
  
    res.redirect("/listings");


})

app.delete("/listings/:id",async(req,res)=>{
    let {id}=req.params;

    await listing.findByIdAndDelete(id);
    res.redirect("/listings");
  

})




app.listen(8080,()=>{
    console.log("listning on port 8080")
})


