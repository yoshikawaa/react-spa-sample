import { z } from "zod";

export const CustomerSchema = z.object({
  email: z.string().email().default(""),
  name: z.string().nonempty().default(""),
  password: z.string().nonempty().default(""),
  registrationDate: z.string().date().default(() => new Date().toISOString().split("T")[0]),
  birthDate: z.string().date().default(""),
  phoneNumber: z.string().nonempty().default(""),
  address: z.string().nonempty().default(""),
  role: z.enum(["USER", "ADMIN"]).default("USER"),
});

export type Customer = z.infer<typeof CustomerSchema>;
