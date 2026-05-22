const API_URL = "http://localhost:8001/api";

export const insertStudent = async (student) => {
  const res = await fetch(`${API_URL}/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  return res.json();
};

export const extractData = async () => {
  const res = await fetch(`${API_URL}/etl/extract`);
  return res.json();
};

export const transformData = async (raw_data) => {
  const res = await fetch(`${API_URL}/etl/transform`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(raw_data),
  });
  return res.json();
};

export const loadData = async (transformed_data) => {
  const res = await fetch(`${API_URL}/etl/load`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(transformed_data),
  });
  return res.json();
};

export const getReports = async () => {
  const res = await fetch(`${API_URL}/dwh/reports`);
  return res.json();
};

export const getSourceAnalytics = async () => {
  const res = await fetch(`${API_URL}/analytics/source`);
  return res.json();
};
