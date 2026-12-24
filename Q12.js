class InvalidVoucherCode extends Error{
    constructor(message){
        super(message)
        this.name = "InvalidVoucherCode"
    }
    
}

function Voucher(voucher){
    try {
        if(voucher === false){
        throw new InvalidVoucherCode("Voucher is Invalid")
    }
    else{
        console.log("Voucher is valid")
    }
    } catch (error) {
        console.log(error.name+" ,"+error.message);
        
        
    }
}
Voucher(false)