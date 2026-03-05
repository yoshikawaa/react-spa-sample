import { z } from "zod";

export const CustomerSchema = z.object({
  email: z.email(),
  name: z.string().nonempty(),
  password: z.string().nonempty(),
  registrationDate: z.iso.date(),
  birthDate: z.iso.date(),
  phoneNumber: z.string().nonempty(),
  address: z.string().nonempty(),
  role: z.enum(["USER", "ADMIN"]),
});

export type Customer = z.infer<typeof CustomerSchema>;
