// src/Keywords.jsx
import React, { useMemo, useState } from "react";
import "./Trends.css";
import { Link } from "react-router-dom";

const MOCK_TRENDING = [
  {
    id: 1,
    title: "1",
    date: "มหาลัยน่ารักมาก",
    source: "positive",
    url: "#",
  },
  {
    id: 2,
    title: "2",
    date: "ควาย",
    source: "negative",
    url: "#",
  },
 {
    id: 3,
    title: "3",
    date: "เฉยๆ ไม่ได้ว้าว",
    source: "neutral",
    url: "#",
  },
  {
    id: 4,
    title: "4",
    date: "กาก",
    source: "negative",
    url: "#",
  },
  {
    id: 5,
    title: "5",
    date: "เหี้ย",
    source: "negative",
    url: "#",
  },
];

export default function Keyword() {
  // state สำหรับ search
  const [q, setQ] = useState("");

  // state สำหรับฟอร์มเพิ่มคำ
  const [word, setWord] = useState("");
  const [label, setLabel] = useState("positive");

  // state เก็บคำที่ผู้ใช้เพิ่ม (ฝั่งหน้าบ้านเฉย ๆ)
  const [customKeywords, setCustomKeywords] = useState([]);

  // state สำหรับข้อมูลโพสต์ (ตอนนี้ใช้ mock ก่อน)
  const [trending, setTrending] = useState(MOCK_TRENDING);

  // state สำหรับ error / loading (ไว้รองรับตอนต่อ API จริง)
  const [err] = useState(null);
  const [loading] = useState(false);

  // filter ตาม q
  const filteredTrending = useMemo(() => {
    const needle = q.toLowerCase().trim();
    if (!needle) return trending;
    return trending.filter((p) =>
      (p.title || "").toLowerCase().includes(needle)
    );
  }, [q, trending]);

  // ฟังก์ชันเพิ่มคำ
  const addKeyword = () => {
    const clean = word.trim();
    if (!clean) return;

    const item = {
      id: Date.now(),
      word: clean,
      label,
    };

    setCustomKeywords((prev) => [...prev, item]);
    setWord("");
    setLabel("positive");

    // ตรงนี้อนาคตค่อยไปเรียก API backend
    console.log("เพิ่มคำใหม่สำหรับ sentiment:", item);
  };

  return (
    <div className="trends-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo-container">
          <img
            src="https://upload.wikimedia.org/wikipedia/th/f/f5/%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A5%E0%B8%B1%E0%B8%A2%E0%B8%AB%E0%B8%AD%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%84%E0%B9%89%E0%B8%B2%E0%B9%84%E0%B8%97%E0%B8%A2.svg"
            width="100%"
            alt="UTCC"
          />
          <span className="logo-utcc"> UTCC </span>
          <span className="logo-social"> Social</span>
        </div>

        <nav className="nav-menu">
          <Link to="/dashboard" className="nav-item">
            <i className="far fa-chart-line"></i>
            <span>Dashboard</span>
          </Link>
          <Link to="/mentions" className="nav-item">
            <i className="fas fa-comment-dots"></i>
            <span>Mentions</span>
          </Link>
          <Link to="/trends" className="nav-item">
            <i className="fas fa-stream"></i>
            <span>Trends</span>
          </Link>
          <Link to="/notifications" className="nav-item">
            <i className="fas fa-cog"></i>
            <span>Notifications</span>
          </Link>          
          <Link to="/keywords" className="nav-item active">
            <i className="fas fa-stream"></i>
            <span>Keywords</span>
          </Link>
        </nav>
      </aside>

      {/* Content */}
      <main className="main-content">
        <div className="title-wrap">
          <h1 className="page-title">Keywords</h1>

          {/* Trending Posts */}
          <section className="card">
            <div className="card-head">
              <h3 className="widget-title">Trending Posts</h3>

              {/* ★ Custom Keyword Form */}
              <div className="custom-add-box">
                <input
                  value={word}
                  onChange={(e) => setWord(e.target.value)}
                  placeholder="เพิ่มคำเพื่อใช้ในการประมวลผล Sentiment"
                />

                <select
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                >
                  <option value="positive">positive</option>
                  <option value="neutral">neutral</option>
                  <option value="negative">negative</option>
                </select>

                <button type="button" onClick={addKeyword}>
                  เพิ่มคำ
                </button>
              </div>

              {/* แสดง list คำที่เพิ่มมาแล้ว (optional) */}
              {customKeywords.length > 0 && (
                <div className="custom-keyword-list">
                  <span>คำที่เพิ่มแล้ว:</span>
                  <ul>
                    {customKeywords.map((k) => (
                      <li key={k.id}>
                        <strong>{k.word}</strong> — {k.label}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {err && (
              <div className="error-card">
                โหลดข้อมูลไม่สำเร็จ: {String(err)}
              </div>
            )}

            {loading ? (
              <div className="placeholder">กำลังโหลด...</div>
            ) : (
              <div className="table">
                <div className="t-head">
                  <div>id</div>
                  <div>Keyword</div>
                  <div>Sentiment</div>
                  <div>Phrase</div>
                </div>

                {filteredTrending.map((p) => (
                  <div className="t-row" key={p.id}>
                    <div className="title-cell">{p.title}</div>
                    <div>{p.date || "-"}</div>
                    <div>{p.source}</div>
                    <div>
                      {p.url && p.url !== "#" ? (
                        <a
                          className="link"
                          href={p.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          เปิดลิงก์
                        </a>
                      ) : (
                        "-"
                      )}
                    </div>
                  </div>
                ))}

                {filteredTrending.length === 0 && (
                  <div className="empty-row">ไม่พบรายการ</div>
                )}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
