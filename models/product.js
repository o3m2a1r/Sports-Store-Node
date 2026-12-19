function product() {
    return {
        productId : arguments[0],
        name : arguments[1],
        description : arguments[2],
        price : arguments[3],
        category : arguments[4]
    }
}
exports.product = product;