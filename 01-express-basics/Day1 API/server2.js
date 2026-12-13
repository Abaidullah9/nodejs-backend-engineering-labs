const server = require('express');
const app = server();
app.use(server.json());
const file = require('fs');
let product = [];
product = JSON.parse(file.readFileSync('D:\\Internship\\1st Day\\Day1 API\\product.json', 'utf8'));

app.get('/api/product', (req, res) => {
    res.status(200).json(product);
});
app.get('/api/product/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = product.findIndex(prod => prod.id === id);
    if (index == -1) {
        return res.json({
            message: " Product Not Found"
        })
    }

    res.status(200).json(product[index]);
});
app.post('/api/product/add', (req, res) => {

    const newproduct = {
        id: Number(req.body.id),
        title: req.body.title,
        price: Number(req.body.price),
        inStock: req.body.inStock,
        tags: req.body.tags,
        specifications: req.body.specifications
    }
    const index = product.find(prod => prod.id === newproduct.id)
    if (index) {
        return res.status(409).json({ message: "Duplicate Product Found" })
    }

    product.push(newproduct);
    file.writeFileSync('D:\\Internship\\1st Day\\Day1 API\\product.json', JSON.stringify(product, null, 2), 'utf8');
    res.json(newproduct);
});
app.put('/api/product/update/:id', (req, res) => {
    const id = Number(req.params.id);
    const newproduct = product.find(prod => prod.id === id);
    if (!newproduct) {
        return res.json({
            message: 'Product Not Found'
        })
    }
    newproduct.title = req.body.title;
    newproduct.price = req.body.price;
    newproduct.inStock = req.body.inStock;
    newproduct.tags = req.body.tags;
    newproduct.specifications = req.body.specifications;

    file.writeFileSync(
        'D:\\Internship\\1st Day\\Day1 API\\product.json',
        JSON.stringify(product, null, 2),
        'utf8'
    );
    res.status(200).json({
        message: 'Product Updated Successfully'
    });

})
app.delete('/api/product/delete/:id', (req, res) => {
    const id = Number(req.params.id);
    const i = product.findIndex(prod => prod.id === id);
    if (i == -1) {
        return res.json({
            message: 'Product Not Found'
        })
    }

    product.splice(i, 1);
    file.writeFileSync(
        'D:\\Internship\\1st Day\\Day1 API\\product.json',
        JSON.stringify(product, null, 2),
        'utf8'
    );
    res.status(200).json({
        message: 'Product Deleted Successfully'

    });
})
app.listen(3000, (req, res) => {
    console.log('Server is running on http://localhost:3000');
});