
// =============================================================



// let student={
//     name:'AMINA',
//     age:20,
//     course:'computer science'
// }
// console.log(student)


// ==========

// let car={
//     brand:'toyota',
//     model:'Corolla',
//     year:2020

// }
// console.log(car)

// let phone={
//     company:'samsung',
//     storage:"128GB",
//     battery:'85%',

// }
// console.log(phone)

// ======================


// function employee(name,salery,role){
//     this.name=name;
//     this.salery=salery;
//     this.role=role;

   
// }

// let employe1=new employee('khaalid',500,'maneger')
// let employe2=new employee('ahmed',200,'security')

// console.log(employe1)
// console.log(employe2)
// ==========================================

// function productObject(productName,price,insctok){
//     this.productName=productName;
//     this.price=price;
//     this.insctok=insctok;
// }
// let product1=new productObject('laptop',1200,true)
// let product2=new productObject('tv',200,false)
// console.log(product1)
// console.log(product2)
// ==================================

// function book(title,author,pages){
//     this.title=title;
//     this.author=author;
//     this.pages=pages;
// }
// let book1=new book('javaScript basics','john De',250)
// console.log(book1)


// ===============================
// class teacher{
//     constructor(name,subject,experience){
//         this.name=name;
//         this.subject=subject;
//         this.experience=experience;
//     }
// }
// let teacher1=new teacher('fatima','math',5)
// console.log(teacher1)
// =================================


// class Bankacount{
//     constructor(accountNumber,ownerName,balence){
//         this.accountNumber=accountNumber;
//         this.ownerName=ownerName;
//         this.balence=balence;
//     }
// }
// let bank1=new Bankacount('CA2344','AHMED',900)
// console.log(bank1)

// ========================================


// class animal{
//     constructor(type,color,age){
//         this.type=type;
//         this.color=color;
//         this.age=age;
//     }
// }
// let animal1=new animal('cat','white',2)
// console.log(animal1)
// =============================================

// accesing and updating elemnts

// let laptop={
//     brand:'DELL',
//     ram:'8GB',
//     price:700,

// }
// console.log(laptop.brand)
// laptop.ram='16GB'
// console.log(laptop)

// =======================================
// User Profile Update

// let objectUser={
//     userName:'ahmed',
//     email:'ahmedjokar@gmail.com',
//     age:25
// }
// console.log(objectUser.email)
// objectUser.email='mukisa123@gmail.com'
// console.log(objectUser.email)

// =====================================
// . Hotel Room Update


// let object={
//     RoomNumber:'205',
//     price:'$50',
//     tybe:'single'
// }
// console.log(object.price)
// object.price='$100'
// console.log(object.price)

// ===================================
// Adding New Elements (Dot & Bracket)

// let carObject={
//     brand:'honda',
//     model:'civic',
//     year:2020
// }
// carObject.owner='ahmed',
// carObject['lastSrrvice']='2025-1-2'
// console.log(carObject)

// =======================================
// Student Object

// let object={
//     name:'ahmd',
//     grade:'A',
//     school:'Al-MAWAAHIB'
// }
// object.age=20
// object['favorite-subject']='physics'
// console.log(object)
// ============================================
// Shop Item Object
// let object={
//     itemName:'milk',
//     price:'$4',
//     category:"food"

// }
// console.log(object)
// object.quantity=30
// object['discount-precentage']='10%'
// console.log(object)
// ==================================================
// . Restaurant Menu

// let Restaurant={
//     bugger:3,
//     pizza:8,
//     juice:3
    
// }
// for(let key in Restaurant){
//     console.log(key,':',Restaurant[key])
// }

// ===========================
// . City Information

// let country={
//     population:500000000,
//     mayor:'hassan',
//     area:'200 sq km'
// }
// for (let key in country){
//     console.log(key,":",country[key])
// }
// ======================
// Classroom Schedule

// let schedule={
//     math:'8:00 AM',
//     physics:'10:00 AM',
//     science:'12:00 PM',
// }
// for(let key in schedule){
//     console.log(key,':',schedule[key])
// }

// =================================
// Movie Object → JSON

// let student={"name":"ahmed","age":"23","grade":"A"}
// let student1=JSON.stringify(student)
// console.log(student1)
// ===========================================

// Weather Object Round Trip
// let Weather={
//     "tempretue":32,
//     "humidity":'70%',
//     "condition":'sunny',}
// let Weather1=JSON.parse(Weather)
// console.log(Weather1)
// =========================================






