import mongoose from "mongoose";

const MONGO_URI = "mongodb+srv://sebadamisADM:M7ZJviQ66Jn7XIeu@cluster0.8kz2glq.mongodb.net/TP-3-OPT"


async function connectToMongoDB (){
    try{
        await mongoose.connect(MONGO_URI)
        console.log('Conexion con MongoDB establecida')
    }
    catch(error){
        console.error('Error al conectarse con MongoDB', error)
    }
}

export default connectToMongoDB