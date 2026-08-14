import { useRef, useEffect } from "react";
import Chart from "chart.js/auto";

function ChartsPanel() {
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = new Chart(chartRef.current, {
      type: "line",
      data: {
        labels: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        datasets: [
          {
            label: "Temperature (°C)",
            data: [20, 25, 30, 28, 22, 18, 15],
            borderColor: "rgba(0, 209, 209, 0.55)",
            backgroundColor: "rgba(5, 255, 255, 0.2)",
            pointRadius: 4,
            pointHoverRadius: 7,
            tension: 0.4,
          },
        ],
      },
      options: {
        plugins: {
          legend: {
            position: "top",
          },

          title: {
            display: true,
            text: "Weekly Temperature",
          },

          tooltip: {
            backgroundColor: "#5f676e",
            padding: 12,
            cornerRadius: 8,
          },
        },

        scales: {
          x: {
            grid: {
              display: false,
            },
            border: {
              display: false,
            },
            min: 0,
            max: 7,
            ticks: {
              stepSize: 1,
            },
          },
          y: {
            beginAtZero: true,
            grid: {
              color: "rgba(50, 61, 59, 0.25)",
            },
            min: 0,
            max: 40,
            ticks: {
              stepSize: 5,
            },
          },
        },
      },
    });

    return () => {
      chart.destroy();
    };
  }, []);

  return (
    <div className="charts-panel">
      <canvas ref={chartRef}></canvas>

    </div>
  );
}

export default ChartsPanel;
