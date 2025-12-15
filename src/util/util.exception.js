const Exception = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch((err)=>{
        const node_env = process.env.NODE_ENV;
        res.status(err.status || 500).json({message: node_env === 'dev' ? err.message : 'failed , please try again later !'})
    })
}

export default Exception