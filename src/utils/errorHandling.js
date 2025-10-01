export async function errorHandling(error, res) {

    if (error?.name == 'SequlizeValidationError') {
        const errorDetails = error.errors.map(err => {
            return { path: err.path, message: err.message }
        })
        return res.status(400).json({ message: "Validation error", errorDetails })

    } else if (error?.name == "SequelizeUniqueConstraintError") {
        const errorDetails = error.errors.map(err => {
            return { path: err.path, message: err.message }
        })
        return res.status(400).json({ message: "Constraint error", errorDetails })
    }
    return res.status(500).json({ error })

}