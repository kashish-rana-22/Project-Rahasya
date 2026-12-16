import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, Cell } from "recharts";

import { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
const PlayerActivityChart = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetchActivity();
  }, []);

  const fetchActivity = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axiosInstance.get(
        "/api/admin/player-activity",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setData(res.data.last7Days);

    } catch (err) {
      console.log(err);
    }
  };
  return (

    <div className="chart-card">
      <h5 className="chart-title"> New Player Registrations (Last 7 Days)</h5>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} barCategoryGap={25}>
          <CartesianGrid
            stroke="#2a2a2a"
            strokeDasharray="3 3"
            vertical={false}
          />

          <XAxis
            dataKey="day"
            tick={{ fill: "#bdbdbd", fontSize: 13 }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            tick={{ fill: "#bdbdbd", fontSize: 13 }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip
            contentStyle={{
              background: "#5a1313",
              border: "1px solid #655d5d",
              borderRadius: "10px",
              color: "#fff",
            }}
            cursor={{ fill: "rgba(255,255,255,0.05)" }}
          />

          <Bar
            dataKey="players"
            radius={[8, 8, 0, 0]}
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={index === data.length - 1 ? "#932323" : "#5e0303"}
          
              />
            ))}
          </Bar>

        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PlayerActivityChart;