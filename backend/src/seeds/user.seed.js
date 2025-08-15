import { config } from "dotenv";
import { connectDB } from "../lib/db.js";
import User from "../models/user.model.js";
config();

const seedUsers = [
    // female users
    {
        email:"emma.thompson@example.com",
        fullName: "Emma Thompson",
        password:"123456",
        profilePic: "https://randomuser.me/api/portraits/women/1.jpg"
    },
    {
        email:"aya.hemdan@example.com",
        fullName: "Aya Hemdsn",
        password:"123456",
        profilePic: "https://randomuser.me/api/portraits/women/2.jpg"
    },
    {
        email:"riyad.abdeen@example.com",
        fullName: "Riyad Abdeen",
        password:"123456",
        profilePic: "https://randomuser.me/api/portraits/women/2.jpg"
    },
    {
        email:"fatenanter@example.com",
        fullName: "Faten Anter",
        password:"123456",
        profilePic: "https://randomuser.me/api/portraits/women/3.jpg"
    },
    {
        email:"hanan@example.com",
        fullName: "Hanan Said",
        password:"123456",
        profilePic: "https://randomuser.me/api/portraits/women/4.jpg"
    },
    {
        email:"khadija@example.com",
        fullName: "Khadija Riyad",
        password:"123456",
        profilePic: "https://randomuser.me/api/portraits/women/5.jpg"
    },
    {
        email:"rehab@example.com",
        fullName: "Rehab Said",
        password:"123456",
        profilePic: "https://randomuser.me/api/portraits/women/6.jpg"
    },
    {
        email:"wessam@example.com",
        fullName: "Wessam Mohammed",
        password:"123456",
        profilePic: "https://randomuser.me/api/portraits/women/7.jpg"
    },
];
const seedDatabase = async()=>{
    try {
        await connectDB();
        await User.insertMany(seedUsers)
        console.log("Database seeded successfully");
    } catch (error) {
        console.error("Error seedig database", error)
    }
};

// call the function
seedDatabase();