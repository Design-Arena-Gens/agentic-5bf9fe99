import { collections, guides, projects } from "./data";

export async function getCollections() {
  return collections;
}

export async function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug) ?? null;
}

export async function getProjects() {
  return projects;
}

export async function getProject(slug: string) {
  return projects.find((project) => project.slug === slug) ?? null;
}

export async function getGuides() {
  return guides;
}

export async function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug) ?? null;
}
