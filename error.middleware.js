function errorHandler(err, _req, res, _next) {
    const status = err.status ? Number(err.status) : 500;
    const message = err.message || "Error interno del servidor";

    res.status(status).json({
        ok: false,
        error: { status, message }
    });
}

module.exports = errorHandler;