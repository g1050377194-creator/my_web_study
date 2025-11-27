import { INotifier } from "./Interface";

export class Notifier implements INotifier{
    private emailAddresses: string[] = [];
    
    constructor(emailAddresses: string[]){
        this.emailAddresses = emailAddresses;
    }
    send(message: string): void {
        this.emailAddresses.forEach(email => {
            console.log(`Sending email to ${email}: ${message}`);
        });
    }

}