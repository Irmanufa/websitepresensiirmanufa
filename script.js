// ============================================
// IRMAS ABSENSI - SIMPLE WHATSAPP MESSAGE
// ============================================

// Configuration
const CONFIG = {
  WHATSAPP_NUMBER: "+6289657751448",
  DIVISI_LIST: [
    "Keagamaan",
    "Humas",
    "Sekretariat",
    "Pubdekdok",
    "PHBI",
    "PSDM",
    "BPH",
  ],
};

// State
let currentDivisi = CONFIG.DIVISI_LIST[0];

// Initialize App
function initializeApp() {
  // Start clock
  updateClock();
  setInterval(updateClock, 1000);

  // Setup form listeners
  setupForm();
}

// Update Clock
function updateClock() {
  const timeElement = document.getElementById("currentTime");
  if (timeElement) {
    const now = new Date();
    timeElement.textContent = now.toLocaleTimeString("id-ID");
  }

  // Update preview message
  updatePreview();
}

// Setup Form
function setupForm() {
  const form = document.getElementById("absensiForm");
  const inputs = form.querySelectorAll("input, textarea");

  // Add input listeners
  inputs.forEach((input) => {
    input.addEventListener("input", updatePreview);
    input.addEventListener("change", updatePreview);
  });

  // Initial preview
  updatePreview();
}

// Select Divisi
window.selectDivisi = function (element, divisi) {
  // Remove active from all
  document.querySelectorAll(".divisi-option").forEach((opt) => {
    opt.classList.remove("active");
  });

  // Add active to clicked
  element.classList.add("active");

  // Update current divisi
  currentDivisi = divisi;

  // Update preview
  updatePreview();
};

// Update Preview
function updatePreview() {
  const nama = document.getElementById("nama")?.value || "[Nama Lengkap]";
  const kegiatan =
    document.getElementById("kegiatan")?.value || "[Nama Kegiatan]";
  const catatan = document.getElementById("catatan")?.value || "";

  const today = new Date();
  const dateStr = today.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const timeStr = today.toLocaleTimeString("id-ID");

  // Simple WhatsApp message preview
  let message = `ABSENSI IRMAS NURUL FALAH\n\n`;
  message += `tanggal ${dateStr}\n`;
  message += `waktu  ${timeStr}\n\n`;
  message += `nama  ${nama}\n`;
  message += `divisi  Divisi: ${currentDivisi}\n`;
  message += `kegiatan Kegiatan: ${kegiatan}\n`;

  if (catatan) {
    message += `📝 Catatan: ${catatan}\n`;
  }

  message += `\n📱 Data dikirim via Sistem Absensi IRMAS`;

  // Update preview
  const previewElement = document.getElementById("previewMessage");
  if (previewElement) {
    previewElement.textContent = message;
  }
}

// Submit Absensi
window.submitAbsensi = function (e) {
  e.preventDefault();

  // Get form values
  const nama = document.getElementById("nama").value.trim();
  const kegiatan = document.getElementById("kegiatan").value.trim();
  const catatan = document.getElementById("catatan").value.trim();

  // Validation
  if (!nama || !kegiatan) {
    alert("Harap isi nama dan kegiatan!");
    return false;
  }

  // Get current date/time
  const today = new Date();
  const dateStr = today.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const timeStr = today.toLocaleTimeString("id-ID");

  // Create SIMPLE WhatsApp message (NO % encoding issues)
  let message = `ABSENSI IRMAS NURUL FALAH%0A%0A`;
  message += `📅 ${dateStr}%0A`;
  message += `⏰ ${timeStr}%0A%0A`;
  message += `👤 ${encodeURIComponent(nama)}%0A`;
  message += `🏢 Divisi: ${currentDivisi}%0A`;
  message += `📋 Kegiatan: ${encodeURIComponent(kegiatan)}%0A`;

  if (catatan) {
    message += `📝 Catatan: ${encodeURIComponent(catatan)}%0A`;
  }

  message += `%0A📱 Data dikirim via Sistem Absensi IRMAS`;

  // Create WhatsApp URL
  const whatsappUrl = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${message}`;

  // Show loading
  const btn = document.querySelector(".submit-btn");
  const original = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> MENGIRIM...';
  btn.disabled = true;

  // Open WhatsApp
  setTimeout(() => {
    window.open(whatsappUrl, "_blank");

    // Reset form
    setTimeout(() => {
      document.getElementById("absensiForm").reset();

      // Reset to first divisi
      document.querySelectorAll(".divisi-option").forEach((opt, idx) => {
        opt.classList.remove("active");
        if (idx === 0) opt.classList.add("active");
      });
      currentDivisi = CONFIG.DIVISI_LIST[0];

      // Reset button
      btn.innerHTML = original;
      btn.disabled = false;

      // Update preview
      updatePreview();

      alert("✅ Absensi berhasil dikirim ke WhatsApp!");
    }, 1000);
  }, 500);

  return false;
};

// Make functions available globally
window.initializeApp = initializeApp;
