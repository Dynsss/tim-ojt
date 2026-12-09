import { Link } from "react-router-dom";

export default function BerandaPage({ onSelectTeamTasks }) {
  return (
    <section className="page on" id="p-beranda">
      <div className="hero">
        <div className="w split">
          <div>
            <div className="eyebrow">RUANG BELAJAR, KARYA, DAN KOLABORASI</div>
            <h1>
              Belajar bersama.
              <br />
              Bertumbuh nyata.
            </h1>
            <p className="lead">
              Satu ruang untuk perjalanan On the Job Training kami. Kenali tujuan, ikuti progres dua tim, dan temukan talenta di balik setiap karya.
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: 22, flexWrap: "wrap" }}>
              <Link className="btn p" to="/tugas">
                Jelajahi tugas tim ↗
              </Link>
              <Link className="btn" to="/siswa">
                Kenali siswa →
              </Link>
            </div>
            <div className="stats">
              <div>
                <b>02</b>
                <span>Tim kolaboratif</span>
              </div>
              <div>
                <b>06</b>
                <span>Siswa bertalenta</span>
              </div>
              <div>
                <b>01</b>
                <span>Tujuan bersama</span>
              </div>
            </div>
          </div>
          <div className="panel">
            <div className="row">
              <span>PERJALANAN OJT</span>
              <span>● Sedang berjalan</span>
            </div>
            <h3>
              Ide hari ini.
              <br />
              Karya untuk esok.
            </h3>
            <Link to="/tugas" data-team="a" onClick={onSelectTeamTasks}>
              <small>ANTIGRAVITY</small>
              <b>Merancang pengalaman digital</b>
              <span>Desain &amp; eksplorasi →</span>
            </Link>
            <Link to="/tugas" data-team="g" onClick={onSelectTeamTasks}>
              <small>GEMINI</small>
              <b>Mewujudkan solusi bersama</b>
              <span>Pengembangan &amp; pengujian →</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="sec">
        <div className="w">
          <div className="eyebrow">01 / TENTANG WEBSITE</div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 32, flexWrap: "wrap" }}>
            <h2 style={{ fontSize: 28 }}>
              Bukan sekadar tugas.
              <br />
              Ini perjalanan kami.
            </h2>
            <p className="mut sm" style={{ maxWidth: 380 }}>
              Website ini menjadi dokumentasi terbuka untuk menghubungkan proses belajar, kolaborasi tim, dan hasil kerja selama masa OJT.
            </p>
          </div>
          <div className="grid g3" style={{ marginTop: 24 }}>
            <Link className="card" to="/target">
              <div className="eyebrow" style={{ margin: "0 0 8px" }}>
                01
              </div>
              <h3>Arah yang jelas</h3>
              <p className="mut sm">
                Menyatukan tujuan dan target agar setiap langkah memiliki hasil yang terukur.
              </p>
            </Link>
            <Link className="card" to="/tugas">
              <div className="eyebrow" style={{ margin: "0 0 8px" }}>
                02
              </div>
              <h3>Progres yang terlihat</h3>
              <p className="mut sm">
                Mendokumentasikan pembagian tugas dan perkembangan kedua tim dalam satu tempat.
              </p>
            </Link>
            <Link className="card" to="/siswa">
              <div className="eyebrow" style={{ margin: "0 0 8px" }}>
                03
              </div>
              <h3>Talenta yang dikenal</h3>
              <p className="mut sm">
                Memperkenalkan enam siswa melalui profil dan portofolio CV online mereka.
              </p>
            </Link>
          </div>
        </div>
      </div>

      <div className="sec alt">
        <div className="w">
          <div className="eyebrow">02 / DUA TIM, SATU SEMANGAT</div>
          <h2 style={{ fontSize: 28, marginBottom: 22 }}>Kolaborasi yang saling melengkapi.</h2>
          <div className="grid g2">
            <Link className="team a" to="/tugas" data-team="a" onClick={onSelectTeamTasks}>
              <small>03 SISWA / CONTOH PEMBAGIAN TIM</small>
              <h3>Team Antigravity</h3>
              <p className="mut sm">Eksplorasi ide, perancangan antarmuka, dan pengujian pengguna.</p>
              <span className="go">Lihat daftar tugas →</span>
            </Link>
            <Link className="team g" to="/tugas" data-team="g" onClick={onSelectTeamTasks}>
              <small>03 SISWA / CONTOH PEMBAGIAN TIM</small>
              <h3>Team Gemini</h3>
              <p className="mut sm">Pengembangan, integrasi, dan pengujian solusi digital.</p>
              <span className="go">Lihat daftar tugas →</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="cta">
        <div className="w">
          <div>
            <h3 style={{ fontSize: 18 }}>Kenali orang-orang di balik progres ini.</h3>
            <p className="sm" style={{ opacity: 0.8 }}>
              Enam siswa, beragam potensi, satu perjalanan berjajar.
            </p>
          </div>
          <Link className="btn" to="/siswa">
            Lihat semua siswa ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
