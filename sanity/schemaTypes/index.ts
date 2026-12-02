
import { type SchemaTypeDefinition } from "sanity";
import { project } from "./project";
import { testimonial } from "./testimonial";
import { pricing } from "./pricing";
import { blogPost } from "./blogPost";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [project, testimonial, pricing, blogPost],
};
