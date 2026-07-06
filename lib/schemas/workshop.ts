import { z } from "zod";

const futureDate = z
  .string()
  .min(1, "La date de l&rsquo;atelier est requise")
  .refine((value: string) => {
    const parsed = new Date(value);
    return !Number.isNaN(parsed.getTime());
  }, "Date invalide")
  .refine((value: string) => {
    return new Date(value).getTime() > Date.now();
  }, "La date doit &ecirc;tre dans le futur");

export const workshopCreateSchema = z.object({
  title: z.string().min(1, "Le titre est requis"),
  description: z.string().optional(),
  event_date: futureDate,
  price_cents: z
    .number()
    .int("Le prix doit &ecirc;tre un entier")
    .min(0, "Le prix doit &ecirc;tre positif"),
  video_link: z.string().url("Le lien de la vid&eacute;o est invalide"),
  max_seats: z
    .number()
    .int("Le nombre de places doit &ecirc;tre un entier")
    .min(1, "Il faut au moins une place")
    .optional(),
});

export const workshopUpdateSchema = z.object({
  title: z.string().min(1, "Le titre est requis").optional(),
  description: z.string().optional(),
  event_date: futureDate.optional(),
  price_cents: z
    .number()
    .int("Le prix doit &ecirc;tre un entier")
    .min(0, "Le prix doit &ecirc;tre positif")
    .optional(),
  video_link: z.string().url("Le lien de la vid&eacute;o est invalide").optional(),
  max_seats: z
    .number()
    .int("Le nombre de places doit &ecirc;tre un entier")
    .min(1, "Il faut au moins une place")
    .optional(),
});

export type WorkshopCreate = z.infer<typeof workshopCreateSchema>;
export type WorkshopUpdate = z.infer<typeof workshopUpdateSchema>;
