# 🍔 Online Food Ordering & Kitchen Management System

A Node.js application that simulates an online food ordering and kitchen management system using only Node.js built-in modules. The application allows customers to place food orders, stores order details in files, generates unique order IDs, creates reports, performs domain lookups, displays system information, demonstrates Buffer, Assert, Util, Timers, Events, and includes a Readline CLI utility.

---

## 🚀 Features

- Create an HTTP server
- Place food orders
- Generate unique Order IDs using Crypto
- Store orders in files
- View all orders
- Search orders by Order ID
- Download order reports using Streams
- Display system information
- Verify domain names using DNS lookup
- Buffer encoding and decoding
- Utility module demonstration
- Assertion validation
- Custom events using EventEmitter
- Delayed and repeated timers
- Readline CLI utility
- Automatic order backup
- Activity logging
- Proper error handling

---

## 📁 Project Structure

```
FoodOrderingSystem/
│
├── app.js
│
├── routes/
│   ├── orders.js
│   ├── system.js
│   └── utility.js
│
├── services/
│   ├── orderServices.js
│   ├── dnsService.js
│   └── reportService.js
│
├── data/
│   ├── orders.txt
│   └── reports.txt
│
├── logs/
│   └── activity.log
│
├── backups/
│   └── orders-backup.txt
│
├── readline.js
├── package.json
└── README.md
```

---

## 🛠 Built With

- Node.js
- JavaScript (ES Modules)

### Node.js Built-in Modules Used

- http
- url
- path
- fs
- stream
- events
- os
- dns
- timers
- crypto
- buffer
- assert
- util
- readline

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/FoodOrderingSystem.git
```

Go to the project folder:

```bash
cd FoodOrderingSystem
```

Install dependencies:

```bash
npm install
```

Run the application:

```bash
node app.js
```

Server:

```
http://localhost:3000
```

---

## 🌐 Available Routes

### Home

```
GET /
```

Returns the welcome message.

---

### Place Order

```
GET /order?customer=Harika&item=Pizza&quantity=2
```

Generates a unique Order ID and stores the order.

---

### View Orders

```
GET /orders
```

Displays all stored orders.

---

### Search Order

```
GET /search?id=<OrderID>
```

Searches an order using its Order ID.

---

### Download Report

```
GET /report
```

Streams the report file to the browser.

---

### System Information

```
GET /system
```

Displays:

- Operating System
- Architecture
- Hostname
- Home Directory
- Total Memory
- Free Memory
- CPU Information

---

### Domain Lookup

```
GET /verify-domain?domain=google.com
```

Returns the IP address of the domain.

---

### Buffer Demonstration

```
GET /buffer?text=Pizza
```

Converts text into a Buffer and back into text.

---

### Utility Demonstration

```
GET /utility
```

Demonstrates:

- util.format()
- util.inspect()

---

### Assertion Demonstration

```
GET /assert
```

Demonstrates:

- assert.ok()
- assert.strictEqual()
- assert.notStrictEqual()
- assert.deepStrictEqual()

---

## 🖥 Readline CLI

Run:

```bash
node readline.js
```

Example:

```
Enter Customer Name: Harika
Enter Food Item: Burger
Enter Quantity: 2

------------------------
Customer : Harika
Food Item: Burger
Quantity : 2

Thank you for your order!
```

---

## 📂 Files Generated

The application automatically creates:

```
data/orders.txt
data/reports.txt
logs/activity.log
backups/orders-backup.txt
```

---

## 🏗 Concepts Implemented

- HTTP Server
- Routing
- URL Query Parameters
- File Handling
- Streams
- EventEmitter
- OS Module
- DNS Lookup
- Timers
- Crypto UUID
- Buffer
- Assertions
- Util Module
- Readline
- Async/Await
- Error Handling
- Modular Architecture

---

## 📸 Sample Output

### Place Order

```
Order Placed Successfully!

Order ID:
ef21de7f-b01b-4f6f-aaf7-5fb5fca3d678
```

---

### View Orders

```
Order ID: ef21de7f-b01b-4f6f-aaf7-5fb5fca3d678
Customer: Harika
Food Item: Pizza
Quantity: 2
```

---

### Buffer

```
Original Text : Pizza

Buffer : <Buffer 50 69 7a 7a 61>

Decoded Text : Pizza
```

---

## 👩‍💻 Author

**Harika Neela**

- B.Tech – Computer Science & Engineering

**LinkedIn**

https://www.linkedin.com/in/harika-neela-1452b5237/
