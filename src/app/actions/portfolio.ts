"use server";

import dbConnect from "@/lib/mongodb";
import PortfolioProject from "@/models/PortfolioProject";
import { PORTFOLIO_PROJECTS } from "@/constants/portfolio";
import { Project } from "@/types";
import { revalidatePath } from "next/cache";
import { requireActiveSession, getOptionalActiveSession } from "@/lib/session-guard";

export async function getPortfolioProjects(options: {
  includeDrafts?: boolean;
} = {}): Promise<{ success: boolean; data: Project[]; fromDb?: boolean }> {
  try {
    await dbConnect();
    const filter: { publishStatus?: string } = {};

    if (options.includeDrafts) {
      const session = await getOptionalActiveSession();

      if (!session) {
        filter.publishStatus = "published";
      }
    } else {
      filter.publishStatus = "published";
    }

    const docs = await PortfolioProject.find(filter)
      .sort({ order: 1, featured: -1, createdAt: 1 })
      .lean();

    if (!docs || docs.length === 0) {
      // Fallback to static constants if DB hasn't been seeded yet
      return { success: true, data: PORTFOLIO_PROJECTS, fromDb: false };
    }

    return {
      success: true,
      data: JSON.parse(JSON.stringify(docs)),
      fromDb: true,
    };
  } catch (error: unknown) {
    console.error("getPortfolioProjects error:", error);

    return { success: true, data: PORTFOLIO_PROJECTS, fromDb: false };
  }
}

export async function getPortfolioBySlug(
  slug: string
): Promise<{ success: boolean; data: Project | null }> {
  try {
    await dbConnect();
    const doc = await PortfolioProject.findOne({ slug: slug.toLowerCase() }).lean();

    if (doc) {
      return { success: true, data: JSON.parse(JSON.stringify(doc)) };
    }
  } catch (error: unknown) {
    console.error("getPortfolioBySlug error:", error);
  }

  const fallback = PORTFOLIO_PROJECTS.find((p) => p.slug === slug) || null;

  return { success: true, data: fallback };
}

export async function getPortfolioById(
  id: string
): Promise<{ success: boolean; data: Project | null }> {
  try {
    await requireActiveSession();
    await dbConnect();
    const doc = await PortfolioProject.findById(id).lean();

    if (!doc) return { success: false, data: null };

    return { success: true, data: JSON.parse(JSON.stringify(doc)) };
  } catch (error) {
    console.error("getPortfolioById error:", error);

    return { success: false, data: null };
  }
}

export async function createPortfolioProject(data: Partial<Project>) {
  try {
    await requireActiveSession();
    await dbConnect();

    const sanitized = JSON.parse(JSON.stringify(data));

    if (!sanitized.slug && sanitized.title) {
      sanitized.slug = String(sanitized.title)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    }

    const created = await PortfolioProject.create(sanitized);
    revalidatePath("/portfolio");
    revalidatePath(`/portfolio/${created.slug}`);
    revalidatePath("/admin/portfolio");

    return { success: true, id: String(created._id), slug: created.slug };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to create project";

    return { success: false, error: message };
  }
}

export async function updatePortfolioProject(id: string, data: Partial<Project>) {
  try {
    await requireActiveSession();
    await dbConnect();

    const sanitized = JSON.parse(JSON.stringify(data));
    delete sanitized._id;

    const updated = await PortfolioProject.findByIdAndUpdate(id, sanitized, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return { success: false, error: "Portfolio project not found" };
    }

    revalidatePath("/portfolio");
    revalidatePath(`/portfolio/${updated.slug}`);
    revalidatePath("/admin/portfolio");

    return { success: true, slug: updated.slug };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to update project";

    return { success: false, error: message };
  }
}

export async function deletePortfolioProject(id: string) {
  try {
    await requireActiveSession();
    await dbConnect();

    const deleted = await PortfolioProject.findByIdAndDelete(id);

    if (!deleted) {
      return { success: false, error: "Portfolio project not found" };
    }

    revalidatePath("/portfolio");
    revalidatePath(`/portfolio/${deleted.slug}`);
    revalidatePath("/admin/portfolio");

    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to delete project";

    return { success: false, error: message };
  }
}
