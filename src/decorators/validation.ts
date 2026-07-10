import {Request, Response, NextFunction} from 'express';

export const ValidateBody = (requiredFields: string[]) => {
    return function (_target: any, propetyKey: string, descriptor: PropertyDescriptor){
        const ogMethod = descriptor.value;

        descriptor.value = function(req: Request, res: Response, next: NextFunction){
            const missingFields = requiredFields.filter(field => !(field in req.body));

            if(missingFields.length > 0) {
                return res.status(400).json({
                    success: false,
                    error : `Validation failed. Missing Parameters: ${missingFields.join(', ')}`
                });
            }

            return ogMethod.apply(this, [req, res, next ])
        }
    }
}
