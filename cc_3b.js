let inventory =[{sku: "SKU-100",name: "Ham",price: 15.99,stock:20},
    {sku: "SKU-1122",name: "Blueberry",price: 5.99,stock:12},
    {sku: "SKU-350",name: "Potatoes",price: 3.99,stock:90},
    {sku: "SKU-450",name: "Cheese",price: 3.50,stock:13}];
inventory.forEach(inventory =>{console.log(`${inventory.name} | $${inventory.price}|${inventory.stock}`)});

inventory.push({sku: "SKU-3340",name: "Yogurt",price: 4.69,stock:36});
inventory[3].pop({sku: "SKU-450",name: "Cheese",price: 3.50,stock:13})

inventory.find(inventory =>inventory.sku === "SKU-100").price = 7.99;
inventory.find(inventory => inventory.sku === "SKU-1122").stock +=30;
 
let orders =[{orderId: "H-e001",item: [{sku:"SKU-100",qty:2}] },
{orderId: "P-o690",item: [{sku:"SKU-350",qty:1}] }];
function processOrder(orders){
    for(const item of orders.item){
        inventory = inventory[item.sku];
        if(!inventory|| inventory.stock < item.qty) {
            return `Order ${orders.orderId} insufficient stock for Item ${item.sku}`
        }
    }
    let Total = 0;
    for(const item of orders.item){
        const inventory = inventory[item.sku];
        inventory.stock -= item.qty;
        Total += inventory.price * item.qty;
    }
    return Total.toFixed(3)
}
const order = [
{
    orderId: 'H-e001', item:[{sku: 'SKU-100',qty: 2},{sku:'SKU-350',qty: 1}]},
    
    
];
orders.forEach(order =>{
    const result = processOrder(orders);
    if(typeof result === 'string'){
        console.log(result);
    }else {
        console.log(`Order${orders.orderId} processed successfully. Total: $${result}`);
    }
});
TotalInventory = inventory.reduce((currentInventory)=>
{inventoryValue = currentinventory.price*currentInventory.stock;
    return inventoryValue;
});
console.log("Total Inventory Value: ", inventoryValue);
const lowstokitems = inventory.filter(inventory => inventory.stock <= 10);
console.log("Low stock items: ",lowstokitems);
const pricelist = inventory.map(inventory => {
    return `${inventory.sku}-$${inventory.price}`;
});
console.log("Price list: ",pricelist);
