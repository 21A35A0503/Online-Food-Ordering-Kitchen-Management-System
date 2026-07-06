import fs from "node:fs/promises";
export async function saveOrder(orderFile,reportFile,logFile,backupFile,orderData,customer,quantity,item){
    await fs.appendFile(orderFile,orderData);
    await fs.appendFile(reportFile,orderData);
    await fs.appendFile(logFile,`[${new Date().toLocaleString()}] ${customer} ordered ${quantity} ${item}\n`);
    const allOrders=await fs.readFile(orderFile,"utf8");
    await fs.writeFile(backupFile,allOrders);

}
export async function getOrders(orderFile){
    return await fs.readFile(orderFile,"utf8");
}
export async function searchOrder(orderFile,orderId){
    const data=await fs.readFile(orderFile,"utf8");
    const orders=data.split("\n\n");
    for(const order of orders){
        if(order.includes(orderId)){
            return order;
        }
    }
    return null;
}