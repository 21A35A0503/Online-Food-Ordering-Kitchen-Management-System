import { URL } from "node:url";
import crypto from "node:crypto";
import assert from "node:assert";
import{
    saveOrder,getOrders,searchOrder
} from "../services/orderServices.js";
import { downloadReport } from "../services/reportService.js";
export async function orderRoutes(request,response,orderFile,reportFile,logFile,backupFile,emitter){
    if(request.url.startsWith("/order")){
        const myURL=new URL(request.url,`http://${request.headers.host}`);
        const customer=myURL.searchParams.get("customer");
        const item=myURL.searchParams.get("item");
        const quantity=myURL.searchParams.get("quantity");
        try{
            assert.ok(customer,"Customer is required");
            assert.ok(item,"Food item is required");
            assert.ok(quantity,"Quantity is required");
            assert.ok(Number(quantity)>0,"Quantity must be greater than zero");
        }
        catch(err){
            response.statusCode=400;
            return response.end(err.message);
        }
        const orderId=crypto.randomUUID();
        const orderData=`Order ID: ${orderId}
        Customer: ${customer}
        Food Item: ${item}
        Quantity: ${quantity}
        `;
        try{
            await saveOrder(
                orderFile,
                reportFile,
                logFile,
                backupFile,
                orderData,
                customer,
                quantity,
                item
            );
            emitter.emit("orderPlaced",customer,item);
            response.end(`Order placed successfully!Order ID: ${orderId}`);
        }
        catch{
            response.statusCode=500;
            response.end("Unable to save order");
        }
        return true;
    }
    if(request.url==="/orders"){
        try{
            const data=await getOrders(orderFile);
            response.end(data);
        }
        catch{
            response.statusCode=404;
            response.end("No orders found");
        }
        return true;
    }
    if(request.url.startsWith("/search")){
        const myURL=new URL(request.url,`http://${request.headers.host}`);
        const id=myURL.searchParams.get("id");  
        if(!id){
            response.statusCode=400;
            response.end("Please provide Order ID");
            return true;
        }
        try{
            const order=await searchOrder(orderFile,id);
            if(order){
                response.end(order);
            }
            else{
                response.statusCode=404;
                response.end("Order not found");
            }      
        }
        catch{
            response.statusCode=500;
            response.end("Unable to search order");
        }
        return true;
    }
    if(request.url==="/report"){
        downloadReport(reportFile,response);
        return true;
    }
    return false;
}
