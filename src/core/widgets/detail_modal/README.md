# DetailModal - Komponen Universal untuk Detail Task dan Activity

DetailModal adalah komponen universal yang dapat menampilkan detail untuk task maupun activity dengan struktur yang konsisten.

## Fitur

- ✅ Modal responsif dengan backdrop dan ESC key handling
- ✅ Body scroll lock saat modal dibuka
- ✅ Support untuk activity dan task
- ✅ Tombol edit yang dapat dikustomisasi
- ✅ Badge kategori terintegrasi
- ✅ Format tanggal dan waktu yang konsisten
- ✅ Layout yang fleksibel

## Props

| Prop | Type | Default | Deskripsi |
|------|------|---------|-----------|
| `isOpen` | boolean | - | Status modal (wajib) |
| `onClose` | function | - | Callback saat modal ditutup (wajib) |
| `data` | object | - | Data yang ditampilkan (task/activity) (wajib) |
| `type` | string | "activity" | Tipe data: "activity" atau "task" |
| `onEdit` | function | - | Callback saat tombol edit diklik |
| `showEditButton` | boolean | true | Tampilkan tombol edit |

## Penggunaan

### Untuk Activity

```jsx
import DetailModal from "../../core/widgets/detail_modal/detail_modal";

function ActivityComponent() {
  const [showModal, setShowModal] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(null);

  return (
    <>
      <button onClick={() => {
        setSelectedActivity(activityData);
        setShowModal(true);
      }}>
        Lihat Detail
      </button>

      <DetailModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        data={selectedActivity}
        type="activity"
        onEdit={(activity) => {
          // Handle edit activity
          console.log('Edit activity:', activity);
        }}
        showEditButton={true}
      />
    </>
  );
}
```

### Untuk Task

```jsx
import DetailModal from "../../core/widgets/detail_modal/detail_modal";

function TaskComponent() {
  const [showModal, setShowModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  return (
    <>
      <button onClick={() => {
        setSelectedTask(taskData);
        setShowModal(true);
      }}>
        Lihat Detail
      </button>

      <DetailModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        data={selectedTask}
        type="task"
        onEdit={(task) => {
          // Handle edit task
          console.log('Edit task:', task);
        }}
        showEditButton={true}
      />
    </>
  );
}
```

## Format Data

### Activity Data
```javascript
{
  activity_title: "Judul Aktivitas",
  activity_description: "Deskripsi aktivitas",
  kategori: "akademik", // kategori untuk Badge
  tanggal: "2025-01-01", // format YYYY-MM-DD
  jam_mulai: "08:00", // format HH:mm
  jam_selesai: "10:00", // format HH:mm
  estimasi_durasi: "2 jam"
}
```

### Task Data
```javascript
{
  task_title: "Judul Tugas",
  task_description: "Deskripsi tugas",
  task_category: "pekerjaan", // kategori untuk Badge
  task_deadline: "2025-01-01", // format YYYY-MM-DD
  estimated_task_duration: "1 jam",
  task_status: "belum_selesai" // untuk badge status
}
```

## Keunggulan Komponen Universal

1. **DRY Principle**: Tidak ada duplikasi kode antara detail task dan activity
2. **Konsistensi UI**: Tampilan yang seragam di seluruh aplikasi
3. **Maintenance**: Perubahan hanya perlu dilakukan di satu tempat
4. **Scalability**: Mudah ditambahkan tipe data baru
5. **Flexibility**: Props yang dapat dikustomisasi sesuai kebutuhan

## Migrasi dari Komponen Terpisah

Untuk mengganti komponen DetailActivity atau DetailTask yang terpisah:

```jsx
// Sebelum
<DetailActivity
  isOpen={isOpen}
  onClose={onClose}
  activity={activityData}
  onEdit={onEdit}
/>

// Sesudah
<DetailModal
  isOpen={isOpen}
  onClose={onClose}
  data={activityData}
  type="activity"
  onEdit={onEdit}
  showEditButton={true}
/>
```

```jsx
// Sebelum
<DetailTask
  isOpen={isOpen}
  onClose={onClose}
  task={taskData}
  onEdit={onEdit}
/>

// Sesudah
<DetailModal
  isOpen={isOpen}
  onClose={onClose}
  data={taskData}
  type="task"
  onEdit={onEdit}
  showEditButton={true}
/>
```
