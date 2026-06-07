require("dotenv").config({ path: "../.env" });
const axios = require("axios");

async function auth() {
 try {
   const response = await axios.post(
     `${process.env.BASE_URL}/auth`,
     {
       email: "sa@gitam.in",
       name: "A Sai Sadana",
       rollNo: "2023003355",
       accessCode: "wgKtgZ",
       clientID: process.env.CLIENT_ID,
       clientSecret: process.env.CLIENT_SECRET
     }
   );

   console.log(response.data);

 } catch (err) {
   console.log(err.response?.data || err.message);
 }
}

auth();