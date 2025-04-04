export interface Order {
    id:              number;
    codeName:        string;
    orderDate:       Date;
    buyerEmail:      string;
    shippingAddress: ShippingAddress;
    shippingPrice:   number;
    deliveryMethod:  string;
    paymentSummary:  PaymentSummary;
    orderItems:      OrderItem[];
    subtotal:        number;
    total:           number;
    status:          string;
    paymentIntentId: string;
}

export interface OrderItem {
    productId:   string;
    productName: string;
    pictureUrl:  string;
    price:       number;
    quantity:    number;
}

export interface PaymentSummary {
    last4:    number;
    brand:    string;
    expMonth: number;
    expYear:  number;
}

export interface ShippingAddress {
    name:       string;
    line1:      string;
    line2?:     string;
    city:       string;
    state:      string;
    postalCode: string;
    country:    string;
}

export interface OrderToCreate {
    cartId: string;
    deliveryMethodId: string;
    shippingAddress: ShippingAddress;
    paymentSummary: PaymentSummary;
}
