    export class Employee{

   public  employeeName!:string; // typescript has strict propeties intialization check
   public employeeAge!:number;
   public employeeSalary!:number;

   constructor(name:string,Age:number,Salary:number){
   this.employeeName=name;
   this.employeeAge=Age;
   this.employeeSalary=Salary;
   }

   public static isEmployee : boolean;

   static{
    Employee.isEmployee=true;

   }
public work ():void{
    console.log(`${this.employeeName}is working.`);
}


}

export function greeting():void{
    console.log("hello,Typescript!");
}