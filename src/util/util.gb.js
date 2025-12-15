const gb = (value) => {
    if(value < 1000){
        const mb = Number(value, 2)
        const digit = Math.floor(mb, 2)
        return `${digit}MB`
    }

    const num = Number(value/1000, 2)
    const count = Math.floor(num, 2)
    return `${count}GB`
}

export default gb