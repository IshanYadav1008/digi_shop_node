const cloudinary                  = require('cloudinary').v2
const { CloudinaryStorage }       = require('multer-storage-cloudinary')
const multer                      = require('multer')

cloudinary.config({
    cloud_name : process.env.CLOUDINARY_CLOUD_NAME,
    api_key    : process.env.CLOUDINARY_API_KEY,
    api_secret : process.env.CLOUDINARY_API_SECRET
})

console.log('Cloudinary Config:', {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key   : process.env.CLOUDINARY_API_KEY,
})

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder        : 'digishop_products',  // Cloudinary mein folder
        allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
        transformation : [{ width: 800, height: 800, crop: 'limit' }]
        // ↑ Image automatically resize hogi
    }
})

const upload = multer({ storage: storage })

module.exports = { cloudinary, upload }