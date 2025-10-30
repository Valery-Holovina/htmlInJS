export class User{
    constructor(name){
        this.name = name || 'User'
    }
    sayHi(){
        console.log(`Hello ${this.name}`)
    }
}