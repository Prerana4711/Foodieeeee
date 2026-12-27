// Vercel serverless function: GET /api/menu?id=<restaurant id>
const { menuResponse } = require("../server/swiggy");

module.exports = async (req, res) => {
  const { status, headers, body } = await menuResponse(req.query.id);
  for (const [name, value] of Object.entries(headers)) res.setHeader(name, value);
  res.status(status).send(body);
};
