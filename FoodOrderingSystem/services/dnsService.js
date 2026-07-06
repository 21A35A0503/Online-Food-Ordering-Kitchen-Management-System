import dns from "node:dns";
import util from "node:util";
const lookup=util.promisify(dns.lookup);
export async function verifyDomain(domain){
    try{
        const result=await lookup(domain);
        return{
            success:true,
            domain,
            address:result.address
        };
    }
    catch(err){
        return{
            success:false,
            message:"Invalid Domain"
        };
    }
  
}