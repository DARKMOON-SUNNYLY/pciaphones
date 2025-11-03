
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();
const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.static('../client'));

// Contact endpoint (placeholder)
app.post('/contact', (req,res)=>{res.send({status:'ok', msg:'Message reçu'});});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log('Server running on port '+PORT));
