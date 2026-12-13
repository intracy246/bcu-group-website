import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const DEFAULT_SITE_URL = "https://www.bcugroup.co.tz";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL).replace(/\/$/, "");
  const endOfTodayUtc = new Date();
  endOfTodayUtc.setUTCHours(24, 0, 0, 0);

  const [news, projects, companies, careers, team] = await Promise.all([
    prisma.newsArticle.findMany({
      where: {
        status: "PUBLISHED",
        publishedAt: { lt: endOfTodayUtc },
        OR: [{ companyId: null }, { company: { status: "ACTIVE" } }],
      },
      select: { slug: true, updatedAt: true },
    }),
    prisma.project.findMany({
      where: { status: "PUBLISHED", company: { status: "ACTIVE" } },
      select: { slug: true, updatedAt: true, company: { select: { slug: true } } },
    }),
    prisma.company.findMany({
      where: { status: "ACTIVE" },
      select: { slug: true, updatedAt: true },
    }),
    prisma.career.findMany({
      where: {
        status: "OPEN",
        company: { status: "ACTIVE" },
        OR: [{ applicationDeadline: null }, { applicationDeadline: { gte: endOfTodayUtc } }],
      },
      select: { slug: true, updatedAt: true },
    }),
    prisma.teamMember.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
    }),
  ]);

  const staticRoutes = [
    "",
    "/about",
    "/companies",
    "/projects",
    "/impact",
    "/news",
    "/careers",
    "/contact",
  ].map((route) => ({ url: `${base}${route}`, lastModified: new Date() }));

  return [
    ...staticRoutes,
    { url: `${base}/team`, lastModified: new Date() },
    ...team.map((item) => ({ url: `${base}/team/${item.slug}`, lastModified: item.updatedAt })),
    ...news.map((item) => ({ url: `${base}/news/${item.slug}`, lastModified: item.updatedAt })),
    ...projects.map((item) => ({
      url: `${base}/companies/${item.company.slug}/projects/${item.slug.replace(`${item.company.slug}-`, "")}`,
      lastModified: item.updatedAt,
    })),
    ...companies.map((item) => ({ url: `${base}/companies/${item.slug}`, lastModified: item.updatedAt })),
    ...careers.map((item) => ({ url: `${base}/careers/${item.slug}`, lastModified: item.updatedAt })),
  ];
}
