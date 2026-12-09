import { useState } from "react";
import { Link } from "react-router-dom";
import { roadmap } from "../data/ojtData.js";

export default function TargetPage() {
  const [openRoadmap, setOpenRoadmap] = useState([]);

  const toggleStep = (index) => {
    setOpenRoadmap((open) =>
      open.includes(index) ? open.filter((item) => item !== index) : [...open, index],
    );
  };

  return (
    <section className="page on" id="p-target">
      <div className="hero">
        <div className="w">
          <div className="eyebrow">ARAH PERJALANAN / TARGET OJT</div>
          <h1>
            Langkah kecil.
            <br />
            Pencapaian yang berarti.
          </h1>
          <p className="lead">
            Rencana bersama untuk mengubah proses belajar menjadi keterampilan, pengalaman kolaborasi, dan karya yang siap ditunjukkan.
          </p>
          <p style={{ marginTop: 16 }}>
            <span className="pill">Contoh rencana program • Sesuaikan dengan jadwal OJT</span>
          </p>
          <div className="grid g4" style={{ marginTop: 28 }}>
            <div className="card">
              <div className="num">01</div>
              <h3>Produk website</h3>
              <p className="mut sm">Dari ide sampai implementasi</p>
            </div>
            <div className="card">
              <div className="num">02</div>
              <h3>Tim yang solid</h3>
              <p className="mut sm">Komunikasi &amp; pembagian peran</p>
            </div>
            <div className="card">
              <div className="num">03</div>
              <h3>Dokumentasi</h3>
              <p className="mut sm">Proses yang dapat ditelusuri</p>
            </div>
            <div className="card">
              <div className="num">04</div>
              <h3>Portofolio siswa</h3>
              <p className="mut sm">Enam CV online yang siap dibagikan</p>
            </div>
          </div>
        </div>
      </div>

      <div className="sec">
        <div className="w">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2>Roadmap pembelajaran</h2>
            <span className="pill">4 fase perjalanan</span>
          </div>
          <p className="mut sm">
            Setiap fase memiliki fokus dan hasil kerja yang jelas. Klik fase untuk melihat rinciannya.
          </p>
          <div className="road">
            {roadmap.map((step, index) => {
              const isOpen = openRoadmap.includes(index);
              return (
                <button
                  className={`step${isOpen ? " open" : ""}`}
                  aria-expanded={isOpen}
                  key={step[0]}
                  type="button"
                  onClick={() => toggleStep(index)}
                >
                  <span className="n">0{index + 1}</span>
                  <span>
                    <b style={{ display: "block", fontSize: 15 }}>{step[0]}</b>
                    <span className="mut sm">{step[1]}</span>
                  </span>
                  <span className="r">
                    <span className="pill">{step[2]}</span>
                    <br />
                    {step[3]}
                  </span>
                  <span className="d">{step[4]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="sec alt">
        <div className="w">
          <h2 style={{ fontSize: 22, marginBottom: 18 }}>Apa arti berhasil bagi kami?</h2>
          <div className="res">
            <div>
              <h3>✓ Karya yang tuntas</h3>
              <p className="mut sm">Website memuat tujuan, target, tugas kedua tim, dan enam profil siswa.</p>
            </div>
            <div>
              <h3>✓ Proses yang terarah</h3>
              <p className="mut sm">Setiap tugas memiliki penanggung jawab, status, dan hasil yang terdokumentasi.</p>
            </div>
            <div>
              <h3>✓ Kemampuan yang tumbuh</h3>
              <p className="mut sm">Siswa mampu menjelaskan kontribusi serta pembelajaran selama program OJT.</p>
            </div>
          </div>
          <p style={{ marginTop: 24 }}>
            <Link className="btn p" to="/tugas">
              Lihat progres tugas →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
