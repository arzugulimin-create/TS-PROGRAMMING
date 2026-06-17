class Item{
private itemName!:string;
private itemPrice!:number;


// consctuctor
constructor(name:string,price:number){

    this.itemName=name;
    this.itemPrice=price;
}

public getItemName():string{
    return this.itemName;
}

public setItemName(name:string):void{
    this.itemName=name;

    }
public getItemPrice():number{
    return this.itemPrice;
}


}
let item1=new Item("Pen",10);

console.log(item1.getItemName());
 console.log(item1.getItemPrice());

 console.log("------------");


interface Volume{
    volume():number;
}
 abstract class Shape {

public abstract area():number;

public abstract perimeter():number;
    
}

    class Rectangle extends Shape {
public width!:number;
public length!:number;

constructor(width:number,length:number){
    super();
    this.width=width;
    this.length=length;
}

public area(): number {
    return this.width * this.length;
}

public perimeter(): number {
    return 2 * (this.width + this.length);
}
}

class Square extends Shape {
    public side !:number;

    constructor(side:number){
        super();
        this.side=side;
    }
    public area():number{
        return this.side*this.side;
    }
    public perimeter():number{
        return 4*this.side;
    }
    
    }



 /*
 shape:
 area();
perimeter();


*/