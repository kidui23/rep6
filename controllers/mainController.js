const home = (req, res) => {
  res.json({ message: "Welcome to the Express MVC Backend 🚀" });
};

const about = (req, res) => {
  res.json({ message: "This backend uses Express and MVC pattern." });
};

const contact = (req, res) => {
  res.json({
    email: "contact@example.com",
    phone: "+251900000000",
  });
};

const getTime = (req, res) => {
  res.json({ time: new Date().toISOString() });
};

const echoData = (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ message: "No data provided" });
  }

  res.json({ received: req.body });
};

module.exports = {
  home,
  about,
  contact,
  getTime,
  echoData,
};
