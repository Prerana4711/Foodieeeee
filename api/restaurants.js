// Vercel serverless function: GET /api/restaurants
const { restaurantsResponse } = require("../server/swiggy");

module.exports = async (req, res) => {
  const { status, headers, body } = await restaurantsResponse();
  for (const [name, value] of Object.entries(headers)) res.setHeader(name, value);
  res.status(status).send(body);
};
