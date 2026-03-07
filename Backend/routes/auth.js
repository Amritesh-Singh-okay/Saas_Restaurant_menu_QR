import express from 'express'
import bcrypt from 'bcrypt'
import jwt from "jsonwebtoken"
import Restaurant from '../models/Restaurant.js'
import authMiddleware from '../middleware/authMiddleware.js'

const route = express.Router()

// i dont need this because it alredy is in the sever.js 
// route.use(express.json());

route.post('/login', async (req, res) => {
    try {

        const { email, password } = req.body

        if ((!email || email.trim() === "") || (!password || password.trim() === "")) {
            return res.status(400).json({ message: "password or email cant be empty" })
        }

        const users_details = await Restaurant.findOne({ email: email })


        //make it in one 

        // if(!users_details){
        //     return res.status(401).send("Invalid email or password")
        // }
        // if(!(await bcrypt.compare(password,users_details.password))){
        //     return res.status(401).send("Invalid email or password")
        // }
        if (!users_details || !(await bcrypt.compare(password, users_details.password))) {
            return res.status(401).json({"message":"Invalid email or password"});
        }

        const token = jwt.sign({
            id: users_details._id,
            name: users_details.name,
            isOpen:users_details.isOpen
        },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )
        res.status(200).json({token})
    } catch (error) {
        console.error("error => ", error)
        res.status(500).json({ message: "An error occurred during login" })

    }
})



const saltRounds = 10;
const passwordRegex = /^(?=.*\d).{8,12}$/

route.post('/register', async (req, res) => {
    try {
        // res.send("/register is working")
        const { name, email, password } = req.body
        // res.send(email)
        if (!passwordRegex.test(password)) {
            return res.status(400).json({ message: "Password must be 8-12 characters long and contain at least one number" })
        }

        const exists = await Restaurant.exists({ email: email })

        if (exists) {
            // res.send("user already exists")
            // return 0;
            return res.status(400).json({ message: "User already exists" });
        } else {
            const hash_pass = await bcrypt.hash(password, saltRounds)

            const instance = new Restaurant({
                email: email,
                password: hash_pass,
                name: name
            })
            await instance.save()
            return res.status(201).json({ message: "New user created" });

        }
    } catch (error) {
        console.error("Error in /register route: ", error)
        res.status(500).json({ message: "An error occurred during registration" })
    }
})

route.get('/protected',authMiddleware,(req,res)=>{
    res.json({
        message:"You are authenticated",
        user:req.user
    })
})

export default route;