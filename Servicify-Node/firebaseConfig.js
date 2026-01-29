const admin = require('firebase-admin');
const serviceAccount = require('./servicify-23c97-firebase-adminsdk-nmzfw-c9b5b136bd.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://servicify-23c97.firebaseio.com"
});

module.exports = admin;
