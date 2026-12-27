// Parcel dev server: answers /api/* with the same code the Vercel functions use.
const { restaurantsResponse, menuResponse } = require("./server/swiggy");

const send = (res, { status, headers, body }) => {
  res.statusCode = status;
  for (const [name, value] of Object.entries(headers)) res.setHeader(name, value);
  res.end(body);
};

module.exports = function (app) {
  app.use("/api/restaurants", async (req, res) => send(res, await restaurantsResponse()));
  app.use("/api/menu", async (req, res) => {
    const id = new URL(req.originalUrl || req.url, "http://localhost").searchParams.get("id");
    send(res, await menuResponse(id));
  });
};
