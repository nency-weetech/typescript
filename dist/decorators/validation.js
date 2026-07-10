export const ValidateBody = (requiredFields) => {
    return function (_target, propetyKey, descriptor) {
        const ogMethod = descriptor.value;
        descriptor.value = function (req, res, next) {
            const missingFields = requiredFields.filter(field => !(field in req.body));
            if (missingFields.length > 0) {
                return res.status(400).json({
                    success: false,
                    error: `Validation failed. Missing Parameters: ${missingFields.join(', ')}`
                });
            }
            return ogMethod.apply(this, [req, res, next]);
        };
    };
};
//# sourceMappingURL=validation.js.map