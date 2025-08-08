import express from 'express';
import connectToMongoDB from './database.config.js';
import Product from './models/productModel.js';


const app = express()


app.use(express.json())

connectToMongoDB()

const products = [
    {
    "id": 1,
    "nombre": "Camiseta",
    "precio": 200.00,
    "descripcion": "Camiseta de algodón suave",
    "categoria": "Ropa",
    "imagen": "camiseta.jpg"
    },
    {
        "id": 2,
        "nombre": "Zapatillas",
        "precio": 500.00,
        "descripcion": "Zapatillas deportivas cómodas",
        "categoria": "Calzado",
        "imagen": "zapatillas.jpg"
    },
    {
        "id": 3,
        "nombre": "Reloj",
        "precio": 750.00,
        "descripcion": "Reloj elegante con correa de cuero",
        "categoria": "Accesorios",
        "imagen": "reloj.jpg"
    }
]

const getAllProducts = () => {
    return products
}

const getProductsById = (product_id) => {
    
    return products.find((product) => {
        return Number(product.id) === Number(product_id)
    })
}

app.get('/products', (req, resp) => {
    const products = getAllProducts()
    const response_to_send = {
        message: "productos obtenidos OK!",
        data: {
            products: products
        }
    }
    return resp.json(response_to_send)
})


app.get('/products/:product_id', (req, resp) => {
    const product_id = req.params.product_id

    const product_found = getProductById(product_id)

    if(!product_found){
        return resp.json({
            message: 'Producto NO encontrado!'
        })
    }
    return resp.json({
        message: 'Producto encontrado',
        data: {
            product: product_found
        }
    })
})

app.post('/products', (req, resp) => {
    const product_nombre = req.body.nombre
    const product_precio = req.body.precio
    const product_descripcion = req.body.descripcion
    const product_categoria = req.body.categoria
    const product_imagen = req.body.imagen

    const new_product = {
        id: products.length + 1,
        nombre: product_nombre,
        precio: product_precio,
        descripcion: product_descripcion,
        categoria: product_categoria,
        imagen: product_imagen
    }

    products.push(new_product)

    resp.json({
        message:'Producto creado OK!',
        data: {
            product: getAllProducts()
        }
    })
})


async function createProduct (nombre,precio,descripcion,categoria,imagen){
    const new_product = new Product({nombre,precio,descripcion,categoria,imagen})
    await new_product.save()
}

async function getProducts () {
    const products = await Product.find()
    console.log(products)
    return products
}

async function getProductById (product_id) {
    const product_found = await Product.findById(product_id)
    console.log(product_found)
    return product_found
}

async function updateProductById (product_id, new_product_data){
    const product = await Product.findByIdAndUpdate(
        product_id, 
        new_product_data, 
        {new: true}
    )
    console.log(product)
    return product
}

async function deleteProductById (product_id){
    await Product.findByIdAndDelete(product_id)
}


app.listen(8080, () => {
    console.log('SERVER WATCH - PORT: ' + 8080)
})

// createProduct("prod-test1","44263", "descripcion gral", "categoria", "imagen3")
// getProducts()
// getProductById('689572871d6a1c6cf2ff2e56')
// updateProductById('689572871d6a1c6cf2ff2e56', {nombre: "nuevo-producto", precio: "34544"})
// deleteProductById('689575761585baea828b0476')