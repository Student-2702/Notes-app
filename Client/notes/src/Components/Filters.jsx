function Filters({ filters, setFilters }) {
  return (
    <div className= "font-[Poppins] m-12 flex flex-col md:flex-row gap-4 lg:gap-6">
      <input
      className = "focus:outline-none border-white border rounded-md p-3"
      name = "Title"
        placeholder="Search..."
        onChange={(e) =>
          setFilters({ ...filters, search: e.target.value })
        }
      />

      <input
        className = "focus:outline-none border-white border rounded-md p-3"
        name = "Tag"
        placeholder="Filter by tag"
        onChange={(e) =>
          setFilters({ ...filters, tag: e.target.value })
        }
      />

      <select className = "focus:outline-none border-white border rounded-md p-3"
        name = "sort"
        onChange={(e) =>
          setFilters({ ...filters, sort: e.target.value })
        }
      >
        <option value="">Sort</option>
        <option value="latest" className = "text-black">Latest</option>
        <option value="oldest" className = "text-black">Oldest</option>
      </select>
    </div>
  );
}

export default Filters;