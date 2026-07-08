export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export interface ContactApiResponse {
  ok: boolean;
  message: string;
}
