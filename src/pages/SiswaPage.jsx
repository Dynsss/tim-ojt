import { useState } from "react";
import FilterChips from "../components/FilterChips.jsx";
import { students } from "../data/ojtData.js";

export default function SiswaPage({ onShowToast }) {
  const [teamFilter, setTeamFilter] = useState("all");

  return (
    <section className="page on" id="p-siswa">
      <div className="hero">
        <div className="w">
          <div className="eyebrow">ORANG DI BALIK KARYA / DAFTAR SISWA</div>
          <h1>
            Enam talenta.
            <br />
            Banyak kemungkinan.
          </h1>
          <p className="lead">
            Kenali siswa yang belajar dan berkolaborasi dalam program OJT. Temukan keterampilan, pengalaman, dan karya mereka melalui CV online.
          </p>
          <p className="sm" style={{ color: "var(--pri)", marginTop: 14 }}>
            Profil contoh • Nama, keahlian, dan URL CV dapat diganti dengan data asli.
          </p>
        </div>
      </div>

      <div className="sec" style={{ paddingTop: 28 }}>
        <div className="w">
          <FilterChips
            label="Filter tim"
            options={[
              ["all", "Semua tim"],
              ["a", "Antigravity"],
              ["g", "Gemini"],
            ]}
            value={teamFilter}
            onChange={setTeamFilter}
          />
          <div className="grid g3">
            {students
              .map((student, index) => ({ student, index }))
              .filter(({ student }) => teamFilter === "all" || student[0] === teamFilter)
              .map(({ student, index }) => (
                <div className={`card stu ${student[0]}`} key={student[1]}>
                  <div className="top">
                    <span className={`badge ${student[0]}`}>
                      {student[0] === "a" ? "Antigravity" : "Gemini"}
                    </span>
                    / 0{index + 1}
                  </div>
                  <h3>{student[1]}</h3>
                  <div className="role">{student[2]}</div>
                  <p className="mut sm">{student[3]}</p>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 4 }}>
                    {student[4].map((skill) => (
                      <span className="k" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                  {student[5] ? (
                    <>
                      <a
                        className="btn"
                        href={student[5]}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Lihat CV online ↗
                      </a>
                      <p className="sm mut" style={{ textAlign: "center", fontSize: 11 }}>
                        Portofolio CV online tersedia
                      </p>
                    </>
                  ) : (
                    <>
                      <button
                        className="btn"
                        type="button"
                        onClick={() => onShowToast(`${student[1]}: tautan CV belum diatur`)}
                      >
                        Lihat CV online ↗
                      </button>
                      <p className="sm mut" style={{ textAlign: "center", fontSize: 11 }}>
                        Tautan CV belum ditambahkan
                      </p>
                    </>
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>

      <div className="dark">
        <div className="w">
          <div>
            <h3 style={{ fontSize: 20 }}>Potensi tumbuh lewat kesempatan.</h3>
            <p className="sm" style={{ opacity: 0.7 }}>
              Setiap pengalaman, tantangan, dan kolaborasi adalah bagian dari perjalanan kami.
            </p>
          </div>
          <div className="r">
            <b>06 siswa / 02 tim</b>
            <span className="sm" style={{ opacity: 0.7 }}>
              Satu semangat untuk tanya belajar.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
