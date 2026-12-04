# DineQR

DineQR lets restaurant guests scan a QR code, order from their phone, and get a pickup number without creating an account. Staff see each order arrive on a live dashboard and can mark it as preparing or completed.

![DineQR walkthrough showing the restaurant QR code, a guest adding two dishes, and the checkout total changing with quantity](docs/dineqr-demo.gif)

The demo follows a guest from the restaurant's QR menu to checkout. Adding one more ₹131 dish changes the total from ₹344 to ₹475.

## Features

- **One QR code per restaurant.** The code opens the restaurant's current menu, so staff can change dishes and prices without replacing it.
- **Menu management.** Add, edit, or remove dishes, set their prices and categories, and mark items as sold out.
- **Guest checkout.** Guests can change quantities, review their total in rupees, and optionally add a name. The cart survives a page refresh.
- **Live kitchen queue.** Incoming orders appear automatically with their pickup number, item quantities, and total. Completed orders leave the active queue.

## How an order reaches the kitchen

1. The guest scans the QR code to open `/menu/:restaurantId`. Checkout sends item IDs and quantities to `POST /api/orders`.
2. The Express API looks up the menu prices, calculates the total, and saves the order in MongoDB with the restaurant's next pickup number.
3. The API emits a `new_order` event to that restaurant's Socket.IO room. The kitchen dashboard refreshes its queue, and the guest sees the pickup number on their phone.

## Project structure

| Path | Purpose |
| --- | --- |
| [Frontend/src/pages/public/](Frontend/src/pages/public/) | Guest menu, cart, and order confirmation |
| [Frontend/src/pages/Dashboard/](Frontend/src/pages/Dashboard/) | Menu editor, QR code, and live orders |
| [Frontend/src/context/](Frontend/src/context/) | Authentication, cart state, and notifications |
| [Backend/routes/](Backend/routes/) | Restaurant sign-in, menu management, and order handling |
| [Backend/models/](Backend/models/) | Mongoose schemas for restaurants, dishes, and orders |
| [Backend/server.js](Backend/server.js) | Express server, Socket.IO rooms, and database connection |

## Getting started

Use Node.js 22.12 or later, npm, and a running MongoDB instance. A local database or MongoDB Atlas connection will work.

### Install

```bash
git clone https://github.com/Amritesh-Singh-okay/Saas_Restaurant_menu_QR.git
cd Saas_Restaurant_menu_QR
npm --prefix Backend ci
npm --prefix Frontend ci
```

### Configure

Create `Backend/.env`. Replace the JWT placeholder with a random secret.

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/dineqr
JWT_SECRET=replace_with_a_random_secret
PORT=5000
FRONTEND_URL=http://localhost:5173
```

Create `Frontend/.env`. The React app uses `VITE_API_URL` for requests and live updates, and `VITE_APP_URL` for the link inside the QR code.

```dotenv
VITE_API_URL=http://localhost:5000
VITE_APP_URL=http://localhost:5173
```

### Run

Start the API from the repository root.

```bash
npm --prefix Backend start
```

In a second terminal, start the frontend from the same directory.

```bash
npm --prefix Frontend run dev
```

Open [DineQR locally](http://localhost:5173), register a restaurant, sign in, and add a dish. Leave **Orders** open in one window and open the QR code's menu link in another. Place an order and watch the same pickup number appear in both windows.

**Testing with a phone.** Connect the phone and computer to the same Wi-Fi. Replace `localhost` in `FRONTEND_URL`, `VITE_APP_URL`, and `VITE_API_URL` with the computer's LAN IP, keeping the ports shown above. Restart the API and run `npm --prefix Frontend run dev -- --host 0.0.0.0` so the phone can reach the menu and API. Open the dashboard and scan its QR code.
