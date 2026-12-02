export type PageItem = number | "ellipsis";

export function getPageItems(page: number, totalPages: number): PageItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const wanted = new Set([1, totalPages, page - 1, page, page + 1]);
  const pages = [...wanted]
    .filter((value) => value >= 1 && value <= totalPages)
    .sort((a, b) => a - b);

  const items: PageItem[] = [];

  pages.forEach((value, index) => {
    if (index > 0) {
      const gap = value - pages[index - 1];
      if (gap === 2) items.push(value - 1);
      else if (gap > 2) items.push("ellipsis");
    }
    items.push(value);
  });

  return items;
}
