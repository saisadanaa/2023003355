require("dotenv").config();
const axios = require("axios");

async function register() {
  try {
    const response = await axios.post(
      `${process.env.BASE_URL}/register`,
      {
        email: "sa@gitam.in",
        name: "A Sai Sadana",
        mobileNo: "8309429494",
        githubUsername: "saisadanaa",
        rollNo: "2023003355",
        accessCode: "wgKtgZ"
      }
    );
    console.log(response.data);

  } catch (err) {
    console.log(err.response?.data || err.message);
  }
}

register();