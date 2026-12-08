import { useState } from "react";
import DashBoard from "../components/DashBoard";
import SearchBar from "../components/SearchBar";

function Home() {
  const [search, setSearch] = useState<string>("");
  return (
    <div>
      <SearchBar search={search} setSearch={setSearch} />
      <DashBoard search={search} setSearch={setSearch} />
    </div>
  );
}

export default Home;
