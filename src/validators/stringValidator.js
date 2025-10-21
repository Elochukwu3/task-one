export function validateString(req, res, next) {
    const { stringValue } = req.body;

    if (!stringValue || typeof stringValue !== 'string') {
        return res.status(400).json({ error: 'Invalid input: stringValue is required and must be a string.' });
    }

    next();
}