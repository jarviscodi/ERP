import React, { useEffect, useState } from "react";
import axios from "axios";

const Search = () => {
  const [searchName, setSearchName] = useState("");
  const [allData, setAllData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  // Fetch attendance once
  const fetchAttendance = async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/attendance/getAttendance`);
      setAllData(res.data);
      setFilteredData(res.data);
    } catch (err) {
      console.error("Error fetching attendance", err);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  // Filter by name
  const handleSearch = () => {
    const filtered = allData.filter((entry) =>
      entry.name.toLowerCase().includes(searchName.toLowerCase())
    );
    setFilteredData(filtered);
  };

  return (
    <div className="p-4">
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Search by name"
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          className="border p-2 rounded"
        />
        <button onClick={handleSearch} className="bg-blue-500 text-white px-4 py-2 rounded">
          Search
        </button>
      </div>

      {/* Attendance Table */}
      <table className="w-full border">
        <thead>
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Date</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((entry, idx) => (
            <tr key={idx}>
              <td className="border p-2">{entry.name}</td>
              <td className="border p-2">{entry.date}</td>
              <td className="border p-2">{entry.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Search;
