
import { configDotenv } from "dotenv";
import mongoose from "mongoose"

export const conectDB = async () => {

    try {


        await mongoose.connect(process.env.MONGO_URL!)

        console.log('MOGODB CONNECTED');


    } catch (error) {

        console.error("ERROR CONECTING TO MONGODB", error)

    }

}