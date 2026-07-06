import { z } from "zod";

export const registrationCreateSchema = z.object({
  workshop_id: z.string().uuid(),
  full_name: z.string().min(1),
  email: z.string().email(),
});

export type RegistrationCreate = z.infer<typeof registrationCreateSchema>;
