import { INotifier } from "../Interface";

export class BaseDecorator implements INotifier{
    private wrappee: INotifier;

    constructor(wrappee: INotifier){
        this.wrappee = wrappee;
    }

    send(message: string): void {
        this.wrappee.send(message);
    }
}