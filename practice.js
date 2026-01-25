function createbankaccount(initialBalance) {
    let balance = initialBalance;
    const transactions = [];
    return{
        deposit(amount){
            balance += amount;
            transactions.push({type: 'deposit',amount, balance});
            console.log('deposited amount: $' + amount + ', current balance: $' + balance);
            return balance;
        },
        widraw(amount){
            if(amount > balance){
                console.log('Insufficient balance!');
                return balance;
            }
            balance -=amount;
            transactions.push({type:'widraw',amount, balance});
            console.log('widraw amount: $' + amount + ', current balance: $' + balance);
            return balance;
        },
        gettransactions(){
            return transactions;
        },
        getbalance(){
            console.log('current balance: ' + balance); 
            return balance;
        }
    };
    } 
    const myaccount = createbankaccount(0);
    myaccount.deposit(100);
    myaccount.widraw(30);
    console.log(myaccount.gettransactions());
      myaccount.getbalance();    