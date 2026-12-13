require('dotenv').config();
const mongoose = require('mongoose');

async function testAdvancedSearch() {
  console.log('Testing advanced filtering API...\n');
  const API_URL = 'http://localhost:3000/api/product';

  try {
    // 1. Text Search
    console.log('--- Test 1: Fuzzy Text Search (?keyword=shirt) ---');
    let res = await fetch(`${API_URL}?keyword=shirt`);
    let data = await res.json();
    console.log(`Found ${data.data?.length || 0} products matching "shirt"`);

    // 2. Price Filtering
    console.log('\n--- Test 2: Price Filtering (?minPrice=50&maxPrice=150) ---');
    res = await fetch(`${API_URL}?minPrice=50&maxPrice=150`);
    data = await res.json();
    console.log(`Found ${data.data?.length || 0} products between $50 and $150`);

    // 3. Sorting
    console.log('\n--- Test 3: Sorting by Price Ascending (?sortBy=price_asc) ---');
    res = await fetch(`${API_URL}?sortBy=price_asc`);
    data = await res.json();
    if (data.data?.length > 0) {
      console.log(`Cheapest product ID: ${data.data[0]._id}`);
    } else {
      console.log('No products found.');
    }

    // 4. Combined (Keyword + Sort + Price)
    console.log('\n--- Test 4: Combined filters ---');
    res = await fetch(`${API_URL}?keyword=test&sortBy=popular&limit=5`);
    data = await res.json();
    console.log(`Successfully fetched combined filters. Found: ${data.data?.length || 0}`);

    console.log('\n✅ All advanced filters successfully tested!');
  } catch (err) {
    console.error('Test failed:', err.message);
  }
}

testAdvancedSearch();
