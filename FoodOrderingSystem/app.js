import http from "node:http";
import fs from "fs/promises";
import path from "node:path";
import { createReadStream } from "node:fs";
import os from "node:os";
import dns from "node:dns";
import crypto from "node:crypto";
import EventEmitter  from "node:events";
import {URL} from "node:url";
import { Buffer } from "node:buffer";
import { setTimeout,setInterval } from "node:timers";
import assert from "node:assert";
import util from "node:util";
const lookup = util.promisify(dns.lookup);
const PORT=3000;
const dataFolder=path.join("data");
const logsFolder=path.join("logs");
const backupFolder=path.join("backups");
const orderFile=path.join(dataFolder,"orders.txt");
const reportFile=path.join(dataFolder,"reports.txt");
const logFile=path.join(logsFolder,"activity.log");
const backupFile=path.join(backupFolder,"orders-backup.txt");
await fs.mkdir(dataFolder,{recursive:true});
await fs.mkdir(logsFolder,{recursive:true});
await fs.mkdir(backupFolder,{recursive:true});
await fs.writeFile(orderFile,"",{flag:"a"});
await fs.writeFile(reportFile,"",{flag:"a"});
await fs.writeFile(logFile,"",{flag:"a"});
await fs.writeFile(backupFile,"",{flag:"a"});
const emitter=new EventEmitter();
emitter.on("orderPlaced",(customer,item)=>{
    console.log("New Order");
    console.log(`Customer: ${customer}`);
    console.log(`Food Item: ${item}`);
});
setInterval(()=>{
    console.log("Kitchen Status: Checking pending orders...");
},15000);
const server=http.createServer(async(request,response)=>{
    response.writeHead(200,{
        "Content-Type":"text/plain"
    });
    if(request.url==="/"){
        response.end("Welcome to Online Food Ordering")
    }
    else if(request.url.startsWith("/order")){
        const myURL=new URL(request.url,`http://${request.headers.host}`);
        const customer=myURL.searchParams.get("customer");
        const item=myURL.searchParams.get("item");
        const quantity=myURL.searchParams.get("quantity");
        try{
            assert.ok(customer,"Customer name is required");
            assert.ok(item,"Food item is required");
            assert.ok(Number(quantity)>0,"Quantity must be greater than 0");
        }
        catch(err){
            response.statusCode=400;
            return response.end(err.message);
        }
        const orderID=crypto.randomUUID();
        assert.ok(orderID);
        const orderData=`Order ID: ${orderID}
            Customer: ${customer}
            Food Item: ${item}
            Quantity: ${quantity}

        `;
        try{
            await fs.appendFile(orderFile,orderData);
            await fs.appendFile(reportFile,orderData);
            await fs.appendFile(logFile,`[${new Date().toLocaleString()}] ${customer} ordered ${quantity} ${item}\n`);
            const allOrders=await fs.readFile(orderFile,"utf8");
            await fs.writeFile(backupFile,allOrders);
            emitter.emit("orderPlaced",customer,item);
            setTimeout(()=>{
                console.log(`Order confrimation sent to ${customer}`);
            },3000);
            response.end(`Order Placed Successfully!
                OrderId: ${orderID}`);
        }
        catch(err){
            console.log(err);
            response.statusCode=500;
            response.end("Unable to save order.");  
        }
    }
    else if(request.url==="/orders"){
        try{
            const data = await fs.readFile(orderFile,"utf8");
            response.end(data);
        }
        catch{
            response.statusCode=404;
            response.end("No orders found.");
        }
    }
    else if(request.url.startsWith("/search")){
        const myURL=new URL(request.url,`http://${request.headers.host}`);
        const id=myURL.searchParams.get("id");
        if(!id){
            response.statusCode=400;
            return response.end("Please provide Order ID.");
        }
        try{
            const data=await fs.readFile(orderFile,"utf8");
            const orders=data.split("\n\n");
            const order=orders.find(order => order.includes(id));
            if(order){
                response.end(order);
            }
            else{
                response.statusCode=404;
                response.end("Order not found.");
            }
        }
        catch{
            response.statusCode=500;
            response.end("Unable to search order");
        }
    }
    else if(request.url==="/report"){
        const readStream=createReadStream(reportFile);
        readStream.on("error",()=>{
            response.statusCode = 404;
            response.end("Report not found.");
        });
        readStream.pipe(response);
    }
    else if(request.url==="/system"){
    const systemInfo = `
    Operating System : ${os.platform()}
    Architecture     : ${os.arch()}
    Hostname         : ${os.hostname()} 
    Home Directory   : ${os.homedir()}
    Total Memory     : ${os.totalmem()}
    Free Memory      : ${os.freemem()}
    CPU Information  : ${os.cpus()[0].model}
    `;
    response.end(systemInfo);
   }
   else if (request.url.startsWith("/verify-domain")){
        const myURL = new URL(request.url, `http://${request.headers.host}`);
        const domain = myURL.searchParams.get("domain");
         if (!domain){
            response.statusCode = 400;
            return response.end("Please provide a domain.");
         }
         try{
            const result = await lookup(domain);
            response.end(`Domain : ${domain}
            IP Address : ${result.address}`);
        }
        catch {
            response.statusCode = 404;
            response.end("Invalid domain.");
        }
    }
    else if(request.url.startsWith("/buffer")){
        const myURL = new URL(request.url,`http://${request.headers.host}`);
        const text = myURL.searchParams.get("text");
        if(!text){
            response.statusCode = 400;
            return response.end("Please provide text.");
        }
        const buffer = Buffer.from(text);
        response.end(`Original Text : ${text}
        Buffer : ${util.inspect(buffer)}
        Decoded Text : ${buffer.toString()}`);
    }
    else if (request.url === "/utility") {
        const message = util.format(
        "Customer %s ordered %d Pizza(s)",
        "Harika",2);
        const object = {
            customer: "Harika",
            item: "Pizza",
            quantity: 2
        };
        const formattedObject = util.inspect(object);
        response.end(`${message} ${formattedObject}`);}
    else if(request.url === "/assert"){
        try{
            assert.ok(true);
            assert.strictEqual(10, 10);
            assert.notStrictEqual(10, "10");
            assert.deepStrictEqual(
            { food: "Pizza" },
            { food: "Pizza" });
            response.end("All assertions passed.");
        }
        catch(err){
            response.statusCode = 500;
            response.end(err.message);
        }
    }
    else{
        response.statusCode = 404;
        response.end("404 Page Not Found");
    }
});
server.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);
});