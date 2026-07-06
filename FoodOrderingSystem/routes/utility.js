import { URL } from "node:url";
import { Buffer } from "node:buffer";
import util from "node:util";
import assert from "node:assert";
import { verifyDomain } from "../services/dnsService.js";
export async function utilityRoutes(request,response){
    if(request.url.startsWith("/verify-domain")){
        const myURL=new URL(request.url,`http://${request.headers.host}`);
        const domain=myURL.searchParams.get("domain");
        if(!domain){
            response.statusCode=400;
            return response.end("Please provide a domain.");
        }
        const result=await verifyDomain(domain);
        if(!result.success){
            response.statusCode=404;
            return response.end(result.message);
        }
        response.end(`Domain: ${result.domain}
            IP Address: ${result.address}`);
        return true;
    }
    if(request.url.startsWith("/buffer")){
        const myURL=new URL(request.url,`http://${request.headers.host}`);
        const text=myURL.searchParams.get("text");
        if(!text){
            response.statusCode=400;
            return response.end("Please provide text.");
        }
        const buffer=Buffer.from(text);
        response.end(`Original Text: ${text} 

            Buffer: ${util.inspect(buffer)}
            
            Decoded Text: ${buffer.toString()}`);
        return true;
    }
    if(request.url==="/utility"){
        const order={
            customer: "Harika",
            item: "Pizza",
            quantity: 2
        };
        const formatted=util.format(
            "Customer %s ordered %d %s",
            order.customer,
            order.quantity,
            order.item
        );
        const inspected = util.inspect(order);
        response.end(`${formatted} ${inspected}`);
        return true;
    }
    if(request.url==="/assert"){
        try{
            assert.ok(true);
            assert.strictEqual(10,10);
            assert.notStrictEqual(10,"10");
            assert.deepStrictEqual(
                { name: "Harika" },
                { name: "Harika" }
            );
            response.end("All assertions passed successfully.");
        }
        catch(err){
            response.statusCode=500;
            response.end(err.message);
        }
        return true;
    }
    return false;
}