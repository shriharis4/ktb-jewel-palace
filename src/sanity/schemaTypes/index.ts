import type { SchemaTypeDefinition } from "sanity";
import { product } from "./product";
import { category } from "./category";
import { banner } from "./banner";
import { goldRate } from "./goldRate";
import { testimonial } from "./testimonial";
import { scheme } from "./scheme";
import { order } from "./order";
import { enquiry } from "./enquiry";
import { instagramPost } from "./instagramPost";
import { siteSettings } from "./siteSettings";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    product,
    category,
    banner,
    goldRate,
    testimonial,
    scheme,
    order,
    enquiry,
    instagramPost,
    siteSettings,
  ],
};
