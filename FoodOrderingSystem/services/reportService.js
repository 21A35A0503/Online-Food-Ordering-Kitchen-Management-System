import { createReadStream } from "node:fs";
export function downloadReport(reportFile,response){
    const readStream=createReadStream(reportFile);
    readStream.on("error",()=>{
        response.statusCode=404;
        response.end("Report not Found");
    });
    readStream.pipe(response);
}