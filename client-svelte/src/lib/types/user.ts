import { z } from "zod";

export const UserSchema = z.object({
  username: z.string().nonempty().default(""),
  password: z.string().nonempty().default(""),
});

export type User = z.infer<typeof UserSchema>;
