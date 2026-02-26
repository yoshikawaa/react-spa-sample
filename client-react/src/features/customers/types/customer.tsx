import { z } from "zod";

export const CustomerSchema = z.object({
  email: z.string().email(),
  name: z.string().nonempty(),
  password: z.string().nonempty(),
  registrationDate: z.string().date(),
  birthDate: z.string().date(),
  phoneNumber: z.string().nonempty(),
  address: z.string().nonempty(),
  role: z.enum(["USER", "ADMIN"]),
});

export type Customer = z.infer<typeof CustomerSchema>;
