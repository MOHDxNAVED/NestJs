export class wrongTaskStatusException extends Error{
    constructor(){
        super('Wrong task status transition')
        this.name='wrongTaskStatusException'
    }
}