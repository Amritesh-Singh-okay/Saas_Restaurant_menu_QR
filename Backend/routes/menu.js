import express from 'express'
import authMiddleware from '../middleware/authMiddleware.js'
import menuItem from '../models/menuItem.js'


const route = express.Router()

route.post('/addMenuItem', authMiddleware, async (req, res) => {
    try {
        let { name, price, category } = req.body

        if ((!name || name.trim() === "")) {
            return res.status(400).json({ message: "name cant be empty" })
        }

        if (price === undefined || price === null) {
            return res.status(400).json({ message: "Price is required" });
        }

        price = Number(price);

        if (isNaN(price) || price <= 0) {
            return res.status(400).json({ message: "Price must be a valid positive number" });
        }


        const { id } = req.user

        const instance = new menuItem({
            restaurantId: id,
            name: name,
            price: price,
            category: category
        })
        await instance.save()
        return res.status(201).json({
            _id: instance._id,
            name:name,
            price:price,
            category:category,
            isAvailable:true
        });
    } catch (error) {
        console.error("error => ", error)
        return res.status(500).json({ message: "something went wrong" })
    }

})

route.put('/updateMenuItem/:id', authMiddleware, async (req, res) => {
    try {
        const itemId = req.params.id
        let { name, price, category, isAvailable } = req.body

        const item = await menuItem.findById(itemId)

        if (!item) {
            return res.status(404).json({ message: "Not Found" })
        }

        if (req.user.id != item.restaurantId.toString()) {
            return res.status(403).json({ message: "Forbidden" })
        }

        if (name !== undefined) {
            if (name.trim() === "") {
                return res.status(400).json({ message: "Name cannot be empty" });
            }
            item.name = name.trim()
        }

        if (price != undefined) {
            const numericPrice = Number(price);
            if (isNaN(numericPrice) || numericPrice <= 0) {
                return res.status(400).json({ message: "Price must be a valid positive number" });
            }
            item.price = numericPrice
        }

        if (category !== undefined) {
            if(category.trim()===""){
                return res.status(400).json({message:"category cannot be empty"})
            }
            item.category = category
        }

        if (isAvailable !== undefined) {
            item.isAvailable = isAvailable
        }

        await item.save();

        return res.status(200).json({
            message: "Menu item updated successfully",
            item
        });
    } catch (error) {
        console.error("Update error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }

})

route.delete('/deleteMenuItem/:id', authMiddleware, async (req, res) => {

    try {
        const itemId = req.params.id

        const item = await menuItem.findById(itemId)

        if (!item) {
            return res.status(404).json({ message: "not found" })
        }

        if (req.user.id !== item.restaurantId.toString()) {
            return res.status(403).json({ message: "forbidden" })
        }

        await item.deleteOne()

        return res.status(200).json({ message: "Menu item deleted successfully" })

    } catch (error) {
        console.error("Delete error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
})

route.get('/:restaurantId', async (req, res) => {
    try {
        const restaurantId = req.params.restaurantId

        const menu = await menuItem.find({
            restaurantId: restaurantId
        }).select("name price category isAvailable")

        res.status(200).json(menu)

    } catch (error) {
        console.error("Public menu error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
})
route.get('/',authMiddleware, async (req, res) => {
    try {
        const restaurantId = req.user.id

        const menu = await menuItem.find({
            restaurantId: restaurantId
        }).select("name price category isAvailable")

        res.status(200).json(menu)

    } catch (error) {
        console.error("menu error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
})

export default route