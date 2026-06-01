import { z } from 'zod'

export const validate = ({ body, params, query }) => (req, res, next) => {
    try {
        if (body)   body.parse(req.body)
        if (params) params.parse(req.params)
        if (query)  query.parse(req.query)
        next()
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: error.issues.map(e => ({   // ✅ dùng .issues
                    field:   e.path.join('.'),
                    message: e.message,
                }))
            })
        }
        next(error) // ✅ lỗi không phải Zod thì đẩy xuống error handler
    }
}