require('dotenv').config();
const jwt = require('jsonwebtoken');

const API_URL = 'http://localhost:3000/api';
let token = '';

const state = {};

async function request(endpoint, method, body = null) {
  const headers = {
    'Content-Type': 'application/json',
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const config = { method, headers };
  if (body) config.body = JSON.stringify(body);

  const res = await fetch(`${API_URL}${endpoint}`, config);
  const data = await res.json().catch(() => null);
  
  if (!res.ok) {
    console.error(`\n❌ [FAILED] ${method} ${endpoint}`);
    console.error('Status:', res.status);
    console.error('Response:', data);
    throw new Error('API Test Failed');
  }

  console.log(`✅ [SUCCESS] ${method} ${endpoint}`);
  return data.data; 
}

async function runTests() {
  console.log('\n🚀 Starting E2E API Tests...\n');

  try {
    const fakeUserId = '64e8e192f1a2b3c4d5e6f7a8'; 
    token = jwt.sign({ _id: fakeUserId, role: 'admin' }, process.env.JWT_SECRET || 'secret123');
    console.log('✅ Generated Test JWT Token');

    // 2. Core Attributes
    const brand = await request('/brand', 'POST', { brandName: 'Test Brand', brandLogo: 'testlogo.png' });
    state.brandId = brand._id;

    const category = await request('/category', 'POST', { categoryName: 'Test Category', categoryImage: 'testcat.png' });
    state.categoryId = category._id;

    const color = await request('/color', 'POST', { productColorName: 'Red', hexCode: '#FF0000' });
    state.colorId = color._id;

    const size = await request('/size', 'POST', { productSize: 'Large', displayOrder: 1 });
    state.sizeId = size._id;

    // 3. Product & Variant
    const product = await request('/product', 'POST', { 
      productName: 'Test Shirt', 
      productDescription: 'A nice shirt',
      productImages: [{ url: 'test.png', isPrimary: true }],
      categoryId: state.categoryId,
      brandId: state.brandId
    });
    state.productId = product._id;

    const variant = await request('/productVariant', 'POST', {
      productId: state.productId,
      colorId: state.colorId,
      sizeId: state.sizeId,
      stockQuantity: 100,
      variantPrice: 29.99,
      sku: 'SHIRT-123-RED-L-' + Math.random().toString(36).substring(7)
    });
    state.variantId = variant._id;

    // 4. Cart
    const cart = await request('/cart', 'POST', {
      userId: fakeUserId,
      products: [{
        productId: state.productId,
        productName: 'Test Shirt',
        productImage: 'test.png',
        colorName: 'Red',
        sizeName: 'Large',
        productVariantStockId: state.variantId,
        quantityOrderedByUser: 2
      }]
    });
    state.cartId = cart._id;

    // 5. Shipping Address
    const address = await request('/shippingAddress', 'POST', {
      userId: fakeUserId,
      phone: '1234567890',
      street: '123 Test St',
      city: 'Test City',
      state: 'TS',
      country: 'Testland',
      zipcode: '12345'
    });
    state.addressId = address._id;

    // 6. Order
    const order = await request('/order', 'POST', {
      userId: fakeUserId,
      cartId: state.cartId,
      shippingAddress: {
        userName: 'Test User',
        phone: '1234567890',
        street: '123 Test St',
        city: 'Test City',
        state: 'TS',
        country: 'Testland',
        zipcode: '12345'
      },
      paymentMethod: 'credit_card',
      orderStatus: 'pending',
      tax: 5,
      shippingFee: 10,
      discountFromSales: 0,
      products: [{
        productId: state.productId,
        productName: 'Test Shirt',
        productImage: 'test.png',
        colorName: 'Red',
        sizeName: 'Large',
        productVariantStockId: state.variantId,
        quantityOrderedByUser: 2
      }]
    });
    state.orderId = order._id;

    // 7. Payment
    const payment = await request('/payment', 'POST', {
      orderId: state.orderId,
      paymentMethod: 'credit_card',
      paymentStatus: 'success',
      currency: 'USD',
      paidAmount: 74.98,
      paymentGateway: 'stripe',
      transactionId: 'txn_123456789'
    });
    
    // 8. Review
    await request('/review', 'POST', {
      userId: fakeUserId,
      productId: state.productId,
      rating: 5,
      reviewDetail: 'Great product!'
    });

    console.log('\n🎉 All APIs tested successfully step-by-step!\n');
    
  } catch (error) {
    console.error('\n💥 Test Suite Aborted due to failure.\n');
  }
}

runTests();
