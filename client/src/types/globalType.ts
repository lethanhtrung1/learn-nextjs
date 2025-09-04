export type OrderItem = {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
};

export type Order = {
    id: string;
    userId: string;
    username: string;
    orderDate: string;
    orderStatus: string;
    totalPrice: number;
    phone: string;
    shippingAddress: string;
    paymentMethod: string;
    items: OrderItem[];
};
