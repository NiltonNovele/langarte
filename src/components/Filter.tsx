"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

const Filter = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const selectedSort = searchParams.get("sort") || "newest";

  const handleFilter = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", value);

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="flex items-center justify-end gap-3 text-sm text-gray-600 my-6">
      <label htmlFor="sort" className="font-medium">
        Ordenar por:
      </label>

      <select
        name="sort"
        id="sort"
        value={selectedSort}
        onChange={(e) => handleFilter(e.target.value)}
        className="ring-1 ring-gray-300 bg-white px-3 py-1.5 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-800 transition-all duration-200 cursor-pointer"
      >
        <option value="newest">Mais recentes</option>
        <option value="oldest">Mais antigos</option>
        <option value="asc">Preço: do mais baixo ao mais alto</option>
        <option value="desc">Preço: do mais alto ao mais baixo</option>
      </select>
    </div>
  );
};

export default Filter;