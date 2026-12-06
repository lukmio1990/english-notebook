const mongoose = require('mongoose');

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error('Brak zmiennej środowiskowej MONGODB_URI (zob. .env.example)');
  process.exit(1);
}

mongoose
  .connect(uri)
  .then(() => console.log('DB is connected'))
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
