require("dotenv").config({ path: "../.env" });
const axios = require("axios");

async function Log(stack, level, packageName, message) {
  try {
    const response = await axios.post(
      `${process.env.BASE_URL}/logs`,
      {
        stack,
        level,
        package: packageName,
        message
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.TOKEN}`
        }
      }
    );

    console.log(response.data);

  } catch (err) {
    console.log(err.response?.data || err.message);
  }
}

module.exports = Log;