const NodeGeocoder=require('node-geocoder');
require('dotenv').config({ path: './config/config.env' });

const colors=require('colors');
if(!process.env.GEOCODER_API_KEY){
    console.log('errrrrrr'.red);
}
const options={
    provider :'locationiq',
    apiKey :process.env.GEOCODER_API_KEY,
    httpAdapter:'http',
    formatter:null
};

const geocoder= NodeGeocoder(options);

module.exports=geocoder;