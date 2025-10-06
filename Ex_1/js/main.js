class Device{
    constructor(brand){
        this.brand = brand;
    }
}

class Laptop extends Device{
    constructor(brand){
        super(brand);
    }

    runProgram(){
        console.log("Програму запущено!");
    }
}

class Smartphone extends Device{
    constructor(brand){
        super(brand);
    }

    makeCall(){
        console.log("Здійснюється набір номера!");
    }
}

const laptor = new Laptop("Lenovo");
const smartphone = new Smartphone("Apple");

laptor.runProgram();
smartphone.makeCall();