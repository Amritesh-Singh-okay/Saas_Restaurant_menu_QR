const MenuList = ({ menu }) => {
    return (
        <div>
            {menu.length() === 0 ? (<p>there is not menu item added yet</p>) : (menu.map(item => {
                return <div key={item._id} >
                    <div>{item.name}</div>
                    <div>{item.price}</div>
                    <div>{item.category}</div>
                    <div>Available: {item.isAvailable ? "Yes" : "No"}</div>
                </div>

            }))}

        </div>
    )
}

export default MenuList
