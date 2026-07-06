import readline from "node:readline";
const line=readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
line.question("Enter Cutomer Name: ",(customer)=>{
    line.question("Enter Item: ",(item)=>{
        line.question("Enter Quantity: ",(quantity)=>{
            console.log("\nOrder Confirmation");
            console.log("------------------------");
            console.log(`Customer : ${customer}`);
            console.log(`Food Item: ${item}`);
            console.log(`Quantity : ${quantity}`);
            console.log("\nThank you for your order!");
            line.close();
        });
    });
});