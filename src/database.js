//CONEXION A LA DB

const mongoose=require('mongoose');

mongoose
    .connect('mongodb://localhost:27017/moviesdb')
    .then(()=>console.log('Conexion exitosa a MONGODB'))
    .catch(err=>console.log('Error de conexion a MONGODB:',err));

module.exports=mongoose;