
import { client } from "@/sanity/lib/client";
import { PROJECTS_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import type { SanityImageSource } from "@sanity/image-url";
import PortfolioClient, {
  type PortfolioProject,
} from "@/components/PortfolioClient";

type PortfolioProps = {
  limit?: number;
};

type SanityProject = {
  _id: string;
  title?: string;
  slug?: string | null;
  category?: string;
  description?: string;
  image?: SanityImageSource;
  technologies?: string[];
  liveUrl?: string;
  featured?: boolean;
  order?: number;
};

export default async function Portfolio({ limit }: PortfolioProps) {
  const sanityProjects = await client.fetch(PROJECTS_QUERY, {}, {
    cache: "no-store",
  });

  const selectedProjects =
  typeof limit === "number"
    ? sanityProjects.filter(
        (project: SanityProject) => project.featured === true
      )
    : sanityProjects;

  const projects: PortfolioProject[] = selectedProjects.map(
    (project: SanityProject) => ({
      _id: project._id,
      title: project.title ?? "",
      slug: project.slug ?? null,
      category: project.category ?? "",
      description: project.description ?? "",
      
imageUrl: project.image
  ? urlFor(project.image)
      .width(1200)
      .fit("max")
      .url()
  : "",

      imageAlt: project.title ?? "Gambar proyek AHONKA",
      technologies: project.technologies ?? [],
      liveUrl: project.liveUrl ?? null,
      featured: project.featured ?? false,
      order: project.order ?? 0,
    })
  );

  return <PortfolioClient projects={projects} limit={limit} />;
}
