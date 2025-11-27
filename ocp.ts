// 开闭原则示例
interface PaymentMethod {
    pay(amount: number): void;
}

class Pay implements PaymentMethod {
    pay(amount: number): void {
        console.log(`支付${amount}元`);
    }
}

class PayByWechat implements PaymentMethod {
    pay(amount: number): void {
        console.log(`微信支付${amount}元`);
    }
}


class PaymentProcessor {
    processPayment(method: PaymentMethod, amount: number): void {
        method.pay(amount);
    }
}

const processor = new PaymentProcessor();

processor.processPayment(new Pay(), 100); 