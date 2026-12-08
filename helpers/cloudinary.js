const cloudinary = require('cloudinary').v2;


    // Configuration
  cloudinary.config({ 
        cloud_name:process.env.cloudName, 
        api_key: process.env.cloudinaryApikey, 
        api_secret: process.env.cloudinarySecret // Click 'View API Keys' above to copy your API secret
    });
    


module .exports = cloudinary