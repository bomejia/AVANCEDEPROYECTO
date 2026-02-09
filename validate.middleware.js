const httpError = require("../httpError");

function requireFields(fields) {
  return (req, _res, next) => {
    for (let i = 0; i < fields.length; i++) {
      const f = fields[i];
      if (req.body[f] === undefined || req.body[f] === null || req.body[f] === "") {
        return next(httpError(400, `Falta el campo requerido: ${f}`));
      }
    }
    next();
  };
}

module.exports = { requireFields };
