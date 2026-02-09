const jwt = require("jsonwebtoken");
const httpError = require("../httpError");

function authRequired(req, _res, next) {
    const header = req.headers.authorization;
    if (!header) return next(httpError(401, "Token requerido"));

    const parts = header.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer") {
        return next(httpError(401, "Formato de token invalido"));
    }

    try {
        const JWT_SECRET = "mi_clave_secreta_123";
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { id: payload.id, email: payload.email };
        next();
    } catch (_e) {
        next(httpError(401, "Token invalido o expirado"));
    }
}

module.exports = { authRequired };

