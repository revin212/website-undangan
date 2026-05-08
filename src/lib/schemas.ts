import { z } from "zod";

import { DEFAULT_THEME_PRESET, themePresetSchema } from "@/lib/theme-presets";

export { themePresetSchema };
export type { ThemePresetId } from "@/lib/theme-presets";

const coverSchema = z.object({
  headline: z.string().min(1),
  names: z.string().min(1),
  dateText: z.string().min(1),
  backgroundImage: z.string().min(1),
  portraitImage: z.string().min(1),
  ctaText: z.string().min(1),
  ctaHref: z.string().min(1).default("#content"),
});

const personSchema = z.object({
  fullName: z.string().min(1),
  nickname: z.string().min(1),
  parents: z.string().min(1),
});

const scheduleSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  dateText: z.string().min(1),
  timeText: z.string().min(1),
  venueName: z.string().min(1),
  venueCity: z.string().min(1),
  accent: z.enum(["primary", "accent", "secondary"]).default("primary"),
});

const locationSchema = z.object({
  title: z.string().min(1),
  address: z.string().min(1),
  googleMapsEmbedUrl: z.string().url(),
  mapsLinkUrl: z.string().url(),
});

const dressCodeSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  palette: z
    .array(
      z.object({
        label: z.string().min(1),
        hex: z.string().regex(/^#([0-9a-fA-F]{6})$/, "Invalid hex color"),
      }),
    )
    .default([]),
});

const ourStoryItemSchema = z.object({
  year: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
});

const galleryItemSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
});

const rsvpConfigSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  fields: z.object({
    phone: z.boolean().default(false),
    guestCount: z.boolean().default(true),
    message: z.boolean().default(true),
  }),
});

const guestbookConfigSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  fields: z.object({
    phone: z.boolean().default(false),
  }),
});

const digitalEnvelopeMethodSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("bank"),
    bankName: z.string().min(1),
    accountName: z.string().min(1),
    accountNumber: z.string().min(1),
  }),
  z.object({
    type: z.literal("qris"),
    label: z.string().min(1),
    image: z.string().min(1),
  }),
  z.object({
    type: z.literal("ewallet"),
    provider: z.enum(["DANA", "OVO", "GoPay", "ShopeePay", "LinkAja"]),
    account: z.string().min(1),
    accountName: z.string().min(1),
  }),
]);

const faqItemSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

export const sectionIdSchema = z.enum([
  "hero",
  "countdown",
  "opening",
  "schedule",
  "location",
  "dressCode",
  "ourStory",
  "gallery",
  "rsvp",
  "guestbook",
  "digitalEnvelope",
  "faq",
]);

export type SectionId = z.infer<typeof sectionIdSchema>;

export const sectionsSchema = z.object({
  order: z.array(sectionIdSchema),
  enabled: z.record(sectionIdSchema, z.boolean()),
});

export type SectionsConfig = z.infer<typeof sectionsSchema>;

export const navigationSchema = z.object({
  maxItems: z.number().int().min(0).max(12).default(6),
  labels: z
    .record(
      z.string(),
      z.string().min(1),
    )
    .superRefine((labels, ctx) => {
      for (const key of Object.keys(labels)) {
        if (!sectionIdSchema.safeParse(key).success) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: [key],
            message: `Unknown sectionId: ${key}`,
          });
        }
      }
    })
    .optional(),
});

export const invitationSchema = z.object({
  meta: z.object({
    title: z.string().min(1),
    slug: z.string().min(1),
    timezone: z.string().min(1).default("Asia/Jakarta"),
  }),
  navigation: navigationSchema.optional(),
  theme: z.object({
    preset: themePresetSchema.default(DEFAULT_THEME_PRESET),
    /** Set `enabled: false` to lock one palette for a client build and hide the navbar picker. */
    paletteSwitcher: z
      .object({
        enabled: z.boolean().default(true),
      })
      .optional(),
  }),
  couple: z.object({
    groom: personSchema,
    bride: personSchema,
    cover: coverSchema,
  }),
  event: z.object({
    weddingDateTime: z.string().min(1),
  }),
  openingMessage: z.object({
    title: z.string().min(1),
    quote: z.string().min(1),
    quoteSource: z.string().min(1),
    message: z.string().min(1),
  }),
  schedules: z.array(scheduleSchema).default([]),
  location: locationSchema,
  dressCode: dressCodeSchema,
  ourStory: z.array(ourStoryItemSchema).default([]),
  gallery: z.array(galleryItemSchema).default([]),
  rsvp: rsvpConfigSchema,
  guestbook: guestbookConfigSchema,
  digitalEnvelope: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    methods: z.array(digitalEnvelopeMethodSchema).default([]),
  }),
  faq: z.array(faqItemSchema).default([]),
  email: z.object({
    to: z.string().email(),
    subjectPrefix: z.string().min(1).default("[Undangan]"),
  }),
});

export type InvitationConfig = z.infer<typeof invitationSchema>;

