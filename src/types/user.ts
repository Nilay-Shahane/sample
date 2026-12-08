export interface User {
  _id: string;
  name: string;
  email: string;
  address?: string;
  phone?: string;
  city?: string;
  state?: string;
  pincode?: string;
}

export interface SignupCredentials {
  name: string;
  email: string;
  password: string;
}

export interface UpdateProfileCredentials {
  name: string;
  email: string;
  address: string;
  phone: string;
  city: string;
  state: string;
  pincode: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}
