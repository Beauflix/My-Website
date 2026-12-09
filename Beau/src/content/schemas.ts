import { z } from 'zod';
export const schemas = {
  home: z.object({
    "hero": z.object({
      "name": z.string(),
      "tagline": z.string(),
      "subtext": z.string()
    }),
    "about": z.object({
      "pullQuote": z.string(),
      "intro": z.string()
    }),
    "moments": z.object({
      "sectionLabel": z.string(),
      "sectionSubtitle": z.string()
    }),
    "video": z.object({
      "sectionLabel": z.string(),
      "description": z.string(),
      "ctaText": z.string()
    }),
    "connect": z.object({
      "heading": z.string(),
      "body": z.string(),
      "ctaText": z.string(),
      "ctaHref": z.string()
    })
  }),
  photos: z.object({
    "hero": z.object({
      "label": z.string(),
      "title": z.string(),
      "subtitle": z.string()
    }),
    "collections": z.array(z.object({
      "id": z.string(),
      "title": z.string(),
      "photos": z.array(z.object({
        "id": z.string(),
        "src": z.string(),
        "caption": z.string(),
        "order": z.number()
      }))
    }))
  }),
  videos: z.object({
    "hero": z.object({
      "label": z.string(),
      "title": z.string(),
      "subtitle": z.string()
    }),
    "clips": z.array(z.object({
      "id": z.string(),
      "title": z.string(),
      "description": z.string(),
      "src": z.string(),
      "thumbnail": z.string(),
      "order": z.number()
    }))
  }),
  about: z.object({
    "hero": z.object({
      "label": z.string(),
      "title": z.string(),
      "quote": z.string()
    }),
    "intro": z.string(),
    "sections": z.array(z.object({
      "id": z.string(),
      "heading": z.string(),
      "body": z.string(),
      "image": z.string()
    })),
    "closing": z.string()
  }),
  memories: z.object({
    "hero": z.object({
      "label": z.string(),
      "title": z.string(),
      "subtitle": z.string()
    }),
    "formHeading": z.string(),
    "formSubtext": z.string(),
    "placeholderMessages": z.array(z.object({
      "id": z.string(),
      "name": z.string(),
      "message": z.string(),
      "date": z.string()
    }))
  })
};
export type Schemas = typeof schemas;