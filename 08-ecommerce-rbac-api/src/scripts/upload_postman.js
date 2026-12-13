const fs = require('fs');

async function uploadCollection() {
  const collectionData = JSON.parse(fs.readFileSync('d:/Internship/Ecommerce/E-Commerce_Negative_Tests.postman_collection.json', 'utf8'));

  const payload = {
    collection: collectionData
  };

  const response = await fetch('https://api.postman.com/collections?workspace=72a854fe-ac92-4c52-879d-2c2ff4de5c54', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Api-Key': process.env.POSTMAN_API_KEY || ''
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json();
  if (response.ok) {
    console.log('Successfully uploaded collection to Postman Workspace!');
    console.log('Collection ID:', data.collection.uid);
  } else {
    console.error('Failed to upload collection:', data);
  }
}

uploadCollection();
