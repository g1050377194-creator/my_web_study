import { INotifier } from "../Interface";
import { BaseDecorator } from "./BaseDecorator";

export class EmailDecorator extends BaseDecorator{
    private emailAddresses: string[] = [];
    constructor(wrappee: INotifier, emailAddresses: string[]){
        super(wrappee);
        this.emailAddresses = emailAddresses;
    }
    send(message: string): void {
        super.send(message);
        this.emailAddresses.forEach(email => {
            console.log(`Sending email to ${email}: ${message}`);
        });
    }
}