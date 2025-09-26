const mongoose = require("mongoose");
const initData = require("./data.js")
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
    .then(() => {
        console.log("connected to DB");
    })
    .catch(err => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    // const dataWithImageUrl = initData.data.map(listing => ({
    //     ...listing,
    //     image: listing.image.url // extract only the URL string
    // }));
    // await Listing.insertMany(dataWithImageUrl);
    initData.data = initData.data.map((obj) => ({
        ...obj, 
        owner: "68d14b3b3857df5f44d4bb85"
    }));
    const dataWithImageUrl = initData.data.map(listing => ({
        ...listing,
        // image: listing.image.url // extract only the URL string
        image: {
            url: listing.image.url,
            filename: listing.image.filename, 
        }
    }));
    
    await Listing.insertMany(dataWithImageUrl);
    //await Listing.insertMany(initData.data);
    console.log("data was initialized");
};

initDB();