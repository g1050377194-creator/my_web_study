import { Notifier } from "./INotifier";
import { EmailDecorator } from "./Decorator/EmailDecorator";

const notifier = new Notifier(["test@test.com"]);
notifier.send("Hello");
console.log('===============================')