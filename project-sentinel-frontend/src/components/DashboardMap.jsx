import { useEffect, useState } from 'react';
import axios from 'axios';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

export default function DashboardMap() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/reports/`);
        setReports(res.data || []);
      } catch (err) {
        console.error('Failed to fetch reports:', err);
      }
    };
    fetchReports();
  }, []);

  return (
    <div style={{ height: '70vh', width: '100%', borderRadius: 10, overflow: 'hidden' }}>
      <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: '100%', width: '100%' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
        {reports.map((report) => (
          <Marker key={report.id} position={[report.latitude, report.longitude]}>
            <Popup>
              <div style={{ minWidth: 240, lineHeight: 1.4 }}>
                <div><strong>Report ID:</strong> {report.id}</div>
                <div style={{ color: '#47536b' }}><small>{new Date(report.created_at).toLocaleString()}</small></div>
                {report.description ? (
                  <div style={{ marginTop: 6 }}>
                    <strong>Description:</strong> {report.description}
                  </div>
                ) : null}

                <div style={{ marginTop: 6 }}>
                  <strong>Category:</strong> {report.category ?? 'Unknown'}
                </div>
                <div>
                  <strong>Severity:</strong> {report.severity ?? '-'}
                </div>
                {report.gemini_analysis ? (
                  <div style={{ marginTop: 6 }}>
                    <strong>AI Analysis:</strong>
                    <div style={{ whiteSpace: 'pre-wrap', color: '#47536b' }}>{report.gemini_analysis}</div>
                  </div>
                ) : null}

                <div style={{ marginTop: 6 }}>
                  <strong>Upvotes:</strong> {report.upvotes}
                </div>
                {report.image_url ? (
                  <div style={{ marginTop: 8 }}>
                    <a href={report.image_url} target="_blank" rel="noreferrer">View Image</a>
                  </div>
                ) : null}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
