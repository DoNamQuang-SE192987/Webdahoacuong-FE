export type LeadStatus = "NEW" | "CONTACTED" | "COMPLETED";

export interface Lead {
  id: string;
  customerName: string;
  phoneNumber: string;
  status: LeadStatus;
  createdDate: string;
}

export interface Product {
  id: string;
  image: string;
  name: string;
  price: string;
  description: string;
}

export interface Project {
  id: string;
  image: string;
  title: string;
}
