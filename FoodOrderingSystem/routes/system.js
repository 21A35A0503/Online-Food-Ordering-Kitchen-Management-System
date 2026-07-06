import os from "node:os";
export function systemRoute(request,response){
    if(request.url!=="/system"){
        return false;
    }
    const systemInfo=`Operating System: ${os.platform()}
        Architecture: ${os.arch()}
        Hostname: ${os.hostname()}
        Home Directory: ${os.homedir()}
        Total Memory: ${os.totalmem()}
        Free Memory: ${os.freemem()}
        CPU Information:${JSON.stringify(os.cpus(),null, 2)}`;
    response.end(systemInfo);
    return true;
}