const projectInfo = {
  yearbook: {
    title: 'Yearbook Design Project',
    text: 'Proyek freelance pembuatan desain yearbook bersama tim. Berfokus pada perancangan konsep visual, pengembangan layout, dan penyesuaian desain dengan kebutuhan yearbook. Software yang disebutkan dalam portofolio awal: Adobe Photoshop.'
  },
  social: {
    title: 'Promotional Design',
    text: 'Pengalaman praktik kerja lapangan di PT Telkom Indonesia, termasuk membuat desain untuk kebutuhan promosi produk perusahaan sebagai bagian dari aktivitas digital marketing.'
  },
  visual: {
    title: 'Visual Exploration',
    text: 'Ruang untuk menampilkan eksplorasi visual, eksperimen tipografi, komposisi, dan karya desain pilihan. Ganti visual contoh ini dengan karya asli agar portofolio semakin kuat.'
  }
};

const dialog = document.querySelector('#projectDialog');
const dialogTitle = document.querySelector('#dialogTitle');
const dialogText = document.querySelector('#dialogText');

document.querySelectorAll('[data-project]').forEach((card) => {
  card.addEventListener('click', () => {
    const project = projectInfo[card.dataset.project];
    if (!project) return;
    dialogTitle.textContent = project.title;
    dialogText.textContent = project.text;
    dialog.showModal();
  });
});

document.querySelector('#closeDialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

const toast = document.querySelector('#toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
}

document.querySelector('#copyEmail').addEventListener('click', async () => {
  const email = 'Mauzaramanda@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    showToast('Email berhasil disalin!');
  } catch {
    showToast(`Email: ${email}`);
  }
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((section) => revealObserver.observe(section));
document.querySelector('#year').textContent = new Date().getFullYear();

// Form kontak belum menggunakan backend; email dapat dihubungi melalui tautan email pada halaman.
