import express from 'express'
import authMiddleware from '../middleware/authMiddleware.js'
import menuItem from '../models/menuItem.js'


const route = express.Router()

route.post('/addMenuItem', authMiddleware, async (req, res) => {
    try {
        const { name, price, category } = req.body

        if ((!name || name.trim() === "")) {
            return res.status(400).send("name cant be empty")
        }

        if (price === undefined || price === null) {
            return res.status(400).send("Price is required");
        }

        price = Number(price);

        if (isNaN(price) || price <= 0) {
            return res.status(400).send("Price must be a valid positive number");
        }


        const { id } = req.user

        const instance = new menuItem({
            restaurantId: id,
            name: name,
            price: price,
            category: category
        })
        await instance.save()
        return res.status(201).send("New menuItem created");
    } catch (error) {
        console.error("error => ", error)
        return res.status(500).send("something went wrong")
    }

})

export default route