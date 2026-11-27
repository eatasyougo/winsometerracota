export type Category = "sets" | "earrings" | "custom";

export type PlateName =
  | "lotus"
  | "crescent"
  | "royal"
  | "leaf"
  | "ruby"
  | "temple";

export type Product = {
  slug: string;
  name: string;
  price: number;
  category: Category;
  blurb: string;
  description: string;
  details: string[];
  plate: PlateName;
  photo?: string;
  instagram?: string;
  hidden?: boolean;
};

export type Customer = {
  name: string;
  phone: string;
  email: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pincode: string;
  note: string;
};

export type OrderItem = {
  slug: string;
  name: string;
  price: number;
  qty: number;
};

export type Order = {
  id: string;
  createdAt: string;
  status: "pending" | "paid";
  mode: "razorpay" | "preview";
  items: OrderItem[];
  customer: Customer;
  subtotal: number;
  shipping: number;
  total: number;
  payment?: {
    provider: "razorpay" | "sample";
    razorpayOrderId?: string;
    razorpayPaymentId?: string;
  };
};

export type Enquiry = {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  message: string;
};
