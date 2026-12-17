// ამ პროგრამით ვანაწიებთ გადახდის ქვითარს მეგობრებს შორის

const billText = "137";
const friends = 4;
const wallet = 150;

const bill = Number(billText);
const remainder = bill % friends;
const share = (bill - remainder) / friends;
const isEven = friends % 2 === 0;
const canPay = wallet >= bill && bill > 0;

// ქვითრის გამოტანა

console.log(`
    
    BILL SPLIT
==============================
Total bill: ${bill} GEL
Friends: ${friends}
Share per friend: ${share} GEL
Remainder: ${remainder} GEL
------------------------------
Even number of friends: ${isEven}
Wallet: ${wallet} GEL
Can pay full bill: ${canPay}
==============================
`)

console.log(Number("ten"));