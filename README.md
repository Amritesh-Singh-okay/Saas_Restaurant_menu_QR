# DineQR

DineQR is a menu and ordering app for cafés and restaurants with a pickup counter. You scan a QR code, pick your food and place the order from your phone. Only the restaurant needs an account.

The part I wanted to get right was what happens after you tap **Place order**. The kitchen should see the order without having to refresh the page, and you should know which number to listen for at the counter.

## Demo

![A guest scans the menu QR code and orders a Margherita pizza and lemonade. Pickup number 1 appears on both the phone and the kitchen dashboard.](docs/dineqr-demo.gif)

Watch for **#1** on both screens when Asha places her ₹328 order. This was recorded locally in two browser sessions, with the guest window set to phone size. To try it yourself, use the QR code from [your own dashboard](#try-it-out).

## Features

- **One QR code per restaurant.** The code points to the menu URL. If a price changes, you can edit it without printing a new code.
- **Menu management.** Staff can add, edit and remove dishes. If something runs out, they can mark it as sold out without deleting it.
- **Search and filters.** Guests can browse by category and sort by price or name. Both guest and staff search use Fuse.js, so typing `piza` still finds pizza.
- **Favourites and cart.** The browser saves your favourites and cart separately for each restaurant, even after a refresh.
- **Kitchen dashboard.** Staff see the items, quantities, total and pickup number. They can mark an order as preparing and then complete it to remove it from the queue.

## How an order reaches the kitchen

1. The QR code opens `/menu/:restaurantId`. At checkout, the React app sends the dish IDs, quantities and an optional pickup name to `POST /api/orders`.
2. The Express API looks up the prices in MongoDB and calculates the total. This way, even if someone changes a price in the browser, the server still uses the restaurant's price.
3. The server saves the order and sends a `new_order` event to that restaurant's Socket.IO room. The kitchen dashboard fetches the updated queue, and the guest gets the pickup number in the API response.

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

## Try it out

For a quick look, open the [demo menu](http://localhost:5173/). It runs with just the frontend. Demo checkout gives you a sample pickup number and skips the kitchen.

To try the full flow shown in the GIF, run both servers.

1. [Register a restaurant](http://localhost:5173/register), log in and add a couple of dishes.
2. Click **View menu** to open the guest menu in a new tab. In the staff tab, switch to **Orders**.
3. Place an order in the guest tab. Check that the pickup number matches the ticket in the staff tab.

**Testing with a phone.** Connect the phone and computer to the same Wi-Fi. Replace `localhost` in `FRONTEND_URL`, `VITE_APP_URL`, and `VITE_API_URL` with the computer's LAN IP, keeping the ports shown above. Restart the API and run `npm --prefix Frontend run dev -- --host 0.0.0.0` so the phone can reach the menu and API. Open the dashboard and scan its QR code.
