const server = require('express');
const app = server();
app.use(server.json());
const file = require('fs');
let product =[];
product = JSON.parse(file.readFileSync('./product.json','utf8'));

app.get('/api/product',(req,res)=>{
    res.status(200).json(product);
});

app.post('/api/product/add',(req,res)=>{

    const newproduct= {
     id : Number(req.body.id),
     title :req.body.title,
     price : Number(req.body.price),
     inStock : req.body.inStock,
     tags: req.body.tags,
     specifications: req.body.specifications
    }
    product.push(newproduct);
    file.writeFileSync('./product.json',JSON.stringify(newproduct,null,2));
    res.json(newproduct);
});
app.put('/api/product/update/:id',(req,res)=>{
    const id = req.params.id;
    const newproduct = product.find(prod=>prod.id==id);
    if(!newproduct){
        return res.json({
            message : 'Product Not Found'
        })
    }
    newproduct.title = req.body.title;
    newproduct.price = req.body.price;
    newproduct.inStock = req.body.inStock;
    newproduct.tags = req.body.tags;
    newproduct.specifications = req.body.specifications;

    file.writeFileSync(
        './product.json',
        JSON.stringify(newproduct, null, 2),
        'utf8'
    );
    res.json({
        message : 'Product Updated Successfully'
    });

})
app.delete('/api/product/delete/:id',(req,res)=>{
    const id = req.params.id;
    const i = product.findIndex(prod=>prod.id==id);
    if(i==-1){
        return res.json({
            message : 'Product Not Found'
        })
    }

    const del_product = product.splice(i,1)
    file.writeFileSync(
        './product.json',
        JSON.stringify(newproduct, null, 2),
        'utf8'
    );
    res.json(del_product,{
        message : 'Product Deleted Successfully'
        
    });
})
app.listen(3004,(req,res)=>{
    console.log('Server is running on http://localhost:3004');
});