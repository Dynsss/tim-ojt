import FilterChips from "../components/FilterChips.jsx";
import { statuses, tasks } from "../data/ojtData.js";

export default function TugasPage({
  taskFilter,
  onFilterChange,
  taskStatuses,
  onChangeTaskStatus,
}) {
  const counts = statuses.map(
    (_, statusIndex) => taskStatuses.filter((status) => status === statusIndex).length,
  );

  const renderTeamTasks = (team) => {
    const teamTasks = tasks
      .map((task, index) => ({ task, index }))
      .filter(
        ({ task, index }) =>
          task[1] === team && (taskFilter === "all" || taskStatuses[index] === Number(taskFilter)),
      );

    return teamTasks.length ? (
      teamTasks.map(({ task, index }) => (
        <div className="task" key={task[0]}>
          <div className="t">
            <span>{task[0]}</span>
            <button
              className={`st s${taskStatuses[index]}`}
              type="button"
              title="Klik untuk ubah status"
              aria-label={`Ubah status ${task[0]}, status saat ini ${statuses[taskStatuses[index]]}`}
              onClick={() => onChangeTaskStatus(index)}
            >
              {statuses[taskStatuses[index]]}
            </button>
          </div>
          <h4>{task[2]}</h4>
          <p className="mut sm">{task[3]}</p>
          <p className="sm mut" style={{ marginTop: 8, fontSize: 11 }}>
            Penanggung jawab / {task[4]}
          </p>
        </div>
      ))
    ) : (
      <p className="mut sm" style={{ padding: 12 }}>
        Tidak ada tugas dengan status ini. Pilih filter lain.
      </p>
    );
  };

  return (
    <section className="page on" id="p-tugas">
      <div className="hero">
        <div className="w">
          <div className="eyebrow">KOLABORASI / TUGAS TIM</div>
          <h1>Dua tim. Satu langkah maju.</h1>
          <p className="lead">
            Lihat pembagian pekerjaan dan progres Team Antigravity serta Team Gemini. Setiap kontribusi membawa proyek lebih dekat ke tujuan.
          </p>
          <p className="sm" style={{ color: "var(--pri)", marginTop: 14 }}>
            Klik status pada kartu tugas untuk mengubahnya. Data tugas hanya contoh.
          </p>
          <div className="grid g4" style={{ marginTop: 24 }}>
            <div className="card stat">
              <b>0{tasks.length}</b>
              <span className="mut sm">Total tugas</span>
            </div>
            <div className="card stat">
              <b style={{ color: "var(--grn)" }}>0{counts[2]}</b>
              <span className="mut sm">Selesai</span>
            </div>
            <div className="card stat">
              <b style={{ color: "var(--pri)" }}>0{counts[1]}</b>
              <span className="mut sm">Dikerjakan</span>
            </div>
            <div className="card stat">
              <b className="mut">0{counts[0]}</b>
              <span className="mut sm">Belum dimulai</span>
            </div>
          </div>
        </div>
      </div>

      <div className="sec" style={{ paddingTop: 28 }}>
        <div className="w">
          <FilterChips
            label="Filter status"
            options={[
              ["all", "Semua"],
              ["2", "Selesai"],
              ["1", "Dikerjakan"],
              ["0", "Belum dimulai"],
            ]}
            value={taskFilter}
            onChange={onFilterChange}
          />
          <div className="cols">
            <div className="col a">
              <div className="hd">
                <small>DESAIN &amp; PENGALAMAN</small>
                <h3>Team Antigravity</h3>
                <small>
                  3 siswa / 4 tugas /{" "}
                  {tasks.filter((task, index) => task[1] === "a" && taskStatuses[index] === 2).length} selesai
                </small>
              </div>
              {renderTeamTasks("a")}
            </div>
            <div className="col g">
              <div className="hd">
                <small>PENGEMBANGAN &amp; PENGUJIAN</small>
                <h3>Team Gemini</h3>
                <small>
                  3 siswa / 4 tugas /{" "}
                  {tasks.filter((task, index) => task[1] === "g" && taskStatuses[index] === 2).length} selesai
                </small>
              </div>
              {renderTeamTasks("g")}
            </div>
          </div>
        </div>
      </div>

      <div className="band">
        <div className="w">
          <h3>Kolaborasi yang baik dimulai dari komunikasi.</h3>
          <p className="mut sm">
            Sepakati prioritas bersama, perbarui status setelah review, dan dokumentasikan hasil setiap tugas. Kedua tim saling mendukung hingga proyek selesai.
          </p>
        </div>
      </div>
    </section>
  );
}
