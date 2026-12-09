/* ============================================================
   HENRY — Main App Router, Custom Theme Studio & Camera Avatar
   ============================================================ */
window.Study7 = window.Study7 || {};

window.Study7.App = (function () {
  const ROUTE_TITLES = {
    dashboard: 'Trang chủ',
    lessons: 'Lý thuyết & Sổ tay',
    outlines: 'Đề cương học thuộc',
    practice: 'Luyện tập trắc nghiệm',
    flashcards: 'Flashcard 3D',
    exam: 'Phòng thi BGD',
    corner: 'Góc tự học'
  };

  const COLOR_PRESETS = [
    { name: 'Tím Lilac', accent: '#7C5CFC', accent2: '#EC4899' },
    { name: 'Khoai Môn', accent: '#8B5CF6', accent2: '#C084FC' },
    { name: 'Hồng Baby', accent: '#EC4899', accent2: '#F472B6' },
    { name: 'Dâu Sữa', accent: '#F43F7E', accent2: '#FDA4AF' },
    { name: 'Anh Đào', accent: '#FB7185', accent2: '#FDBA74' },
    { name: 'Đỏ Cherry', accent: '#E11D48', accent2: '#FB7185' },
    { name: 'Cam Đào', accent: '#F97316', accent2: '#FB923C' },
    { name: 'San Hô', accent: '#FF6B6B', accent2: '#FFA07A' },
    { name: 'Vàng Bơ', accent: '#EAB308', accent2: '#F59E0B' },
    { name: 'Xanh Bơ', accent: '#65A30D', accent2: '#84CC16' },
    { name: 'Matcha', accent: '#10B981', accent2: '#34D399' },
    { name: 'Bạc Hà', accent: '#14B8A6', accent2: '#2DD4BF' },
    { name: 'Xanh Ngọc', accent: '#06B6D4', accent2: '#38BDF8' },
    { name: 'Xanh Sky', accent: '#3B82F6', accent2: '#60A5FA' },
    { name: 'Xanh Cobalt', accent: '#4F46E5', accent2: '#6366F1' },
    { name: 'Tím Mận', accent: '#9333EA', accent2: '#DB2777' },
    { name: 'Trà Sữa', accent: '#B45309', accent2: '#D97706' },
    { name: 'Tối Giản', accent: '#475569', accent2: '#64748B' }
  ];

  const BG_TINTS = [
    { id: 'default', name: 'Mặc định', light: '#F7F7FB', lightSoft: '#F8F8FC', dark: '#0D0F17', darkSoft: '#1B1F2E', swatch: '#EEF0F8' },
    { id: 'blush', name: 'Hồng Kem', light: '#FFF5F8', lightSoft: '#FFF9FB', dark: '#170F16', darkSoft: '#221620', swatch: '#FFE4EE' },
    { id: 'lavender', name: 'Tím Sương', light: '#F5F3FF', lightSoft: '#FAF8FF', dark: '#12101F', darkSoft: '#1C182D', swatch: '#E9E3FF' },
    { id: 'matcha', name: 'Matcha', light: '#F2FBF7', lightSoft: '#F7FDFB', dark: '#0D1714', darkSoft: '#15241F', swatch: '#DDF6EA' },
    { id: 'sky', name: 'Mây Trời', light: '#F2F8FF', lightSoft: '#F7FBFF', dark: '#0D131F', darkSoft: '#161F30', swatch: '#DCEEFF' },
    { id: 'cream', name: 'Kem Bơ', light: '#FFFBF0', lightSoft: '#FFFDF7', dark: '#18150E', darkSoft: '#242016', swatch: '#FEF1CC' },
    { id: 'latte', name: 'Trà Sữa', light: '#FAF6F2', lightSoft: '#FCF9F6', dark: '#181411', darkSoft: '#241E1A', swatch: '#EFE4D8' },
    { id: 'pure', name: 'Trắng Tinh', light: '#FFFFFF', lightSoft: '#FAFAFC', dark: '#0A0B0F', darkSoft: '#141720', swatch: '#FFFFFF' }
  ];

  let currentRoute = 'dashboard';
  let activeCameraStream = null;

  function stopCamera() {
    if (activeCameraStream) {
      activeCameraStream.getTracks().forEach((t) => t.stop());
      activeCameraStream = null;
    }
  }

  function hexToRgba(hex, alpha) {
    const clean = String(hex || '#7C5CFC').replace('#', '');
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
    const num = parseInt(full, 16);
    if (Number.isNaN(num)) return `rgba(124, 92, 252, ${alpha})`;
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  // Apply custom accent color, soft background tint & custom wallpaper image live
  function applyAppearance() {
    const state = window.Study7.Store.get();
    const ap = state.appearance || {};
    const root = document.documentElement;
    const isDark = state.theme === 'dark';
    const accent = ap.accent || '#7C5CFC';
    const accent2 = ap.accent2 || '#EC4899';
    const tint = BG_TINTS.find((t) => t.id === (ap.bgTint || 'default')) || BG_TINTS[0];

    if (root && root.style && root.style.setProperty) {
      root.style.setProperty('--primary', accent);
      root.style.setProperty('--primary-2', accent2);
      root.style.setProperty('--primary-grad', `linear-gradient(135deg, ${accent} 0%, ${accent2} 100%)`);
      root.style.setProperty('--primary-soft', hexToRgba(accent, isDark ? 0.18 : 0.11));
      root.style.setProperty('--lavender', accent);
      root.style.setProperty('--lavender-soft', hexToRgba(accent, isDark ? 0.15 : 0.10));
      root.style.setProperty('--lavender-border', hexToRgba(accent, isDark ? 0.34 : 0.24));
      root.style.setProperty('--bg-page', isDark ? tint.dark : tint.light);
      root.style.setProperty('--bg-surface-soft', isDark ? tint.darkSoft : tint.lightSoft);
      root.style.setProperty('--bg-mesh-1', hexToRgba(accent2, isDark ? 0.15 : 0.14));
      root.style.setProperty('--bg-mesh-2', hexToRgba(accent, isDark ? 0.16 : 0.13));
      root.style.setProperty('--bg-mesh-3', hexToRgba(accent2, isDark ? 0.08 : 0.09));
      root.style.setProperty('--wp-blur', `${Number(ap.wallpaperBlur ?? 4)}px`);
      root.style.setProperty('--wp-dim', String(ap.wallpaperDim ?? 0.22));
    }

    const wpLayer = document.getElementById('wallpaper-layer');
    if (wpLayer) {
      if (ap.wallpaper) {
        wpLayer.style.backgroundImage = `url("${String(ap.wallpaper).replace(/"/g, '\\"')}")`;
        document.body.classList.add('has-wallpaper');
      } else {
        wpLayer.style.backgroundImage = '';
        document.body.classList.remove('has-wallpaper');
      }
    }
  }

  // Compress image file to clean JPEG data URL (square crop for avatar, or cover resize for wallpaper)
  function compressImageFile(file, options, callback) {
    const { maxDim = 256, squareCrop = false, quality = 0.85 } = options || {};
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (squareCrop) {
          const side = Math.min(img.width, img.height);
          const sx = (img.width - side) / 2;
          const sy = (img.height - side) / 2;
          canvas.width = maxDim;
          canvas.height = maxDim;
          ctx.drawImage(img, sx, sy, side, side, 0, 0, maxDim, maxDim);
        } else {
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        }
        callback(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => window.Study7.UI.toast('Không thể đọc file ảnh này', 'warning');
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function getCurrentRoute() {
    return currentRoute;
  }

  function hydrateStaticIcons() {
    const Icons = window.Study7.Icons;
    if (!Icons) return;
    document.querySelectorAll('[data-ic]').forEach((el) => {
      const size = parseInt(el.dataset.icSize || '18', 10);
      el.innerHTML = Icons.get(el.dataset.ic, size);
    });
  }

  function refreshChrome() {
    const state = window.Study7.Store.get();
    const Icons = window.Study7.Icons;

    const streakEl = document.getElementById('top-streak');
    const xpEl = document.getElementById('top-xp');
    const profNameEl = document.getElementById('top-profile-name');
    const profAvaEl = document.getElementById('top-profile-avatar');
    const themeBtn = document.getElementById('btn-theme-toggle');

    if (streakEl) streakEl.textContent = `${state.streak.current} ngày`;
    if (xpEl) xpEl.textContent = `${state.xp} XP`;
    if (profNameEl) profNameEl.textContent = state.profile.name;
    if (profAvaEl && Icons) profAvaEl.innerHTML = Icons.renderAvatar(state.profile.avatar, 28, state.profile.name);
    if (themeBtn && Icons) themeBtn.innerHTML = Icons.get(state.theme === 'dark' ? 'sun' : 'moon', 16);
  }

  function navigate(route) {
    if (!ROUTE_TITLES[route]) route = 'dashboard';
    currentRoute = route;

    const sidebar = document.getElementById('app-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('open');

    document.querySelectorAll('[data-route]').forEach((el) => {
      el.classList.toggle('active', el.dataset.route === route);
    });

    const titleEl = document.getElementById('topbar-title');
    if (titleEl) titleEl.textContent = ROUTE_TITLES[route];

    const page = document.getElementById('page-content');
    if (!page) return;

    const M = window.Study7.Modules;
    if (route === 'dashboard') M.Dashboard.render(page);
    else if (route === 'lessons') M.Lessons.render(page);
    else if (route === 'outlines') M.Outlines.render(page);
    else if (route === 'practice') M.Practice.render(page);
    else if (route === 'flashcards') M.Flashcards.render(page);
    else if (route === 'exam') M.ExamRoom.render(page);
    else if (route === 'corner') M.StudyCorner.render(page);

    refreshChrome();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ============================================================
  // PROFILE MODAL: Clean Apple/Instagram Avatar Studio + Cropper
  // ============================================================
  function openProfileModal() {
    stopCamera();
    const state = window.Study7.Store.get();
    const p = state.profile;
    const Icons = window.Study7.Icons;
    const { esc, ic, openModal, closeModal } = window.Study7.UI;

    let draftAvatar = Icons.resolveAvatarId ? Icons.resolveAvatarId(p.avatar || '') : (p.avatar || '');
    let lastRawSource = String(draftAvatar).startsWith('data:image/') ? draftAvatar : null;
    let cropper = null;

    const html = `
      <!-- VIEW 1: CLEAN PROFILE FORM -->
      <form id="view-profile-form">
        <div class="profile-avatar-hero">
          <label class="profile-avatar-trigger" title="Nhấn để chọn ảnh đại diện">
            <div id="prof-avatar-preview">${Icons.renderAvatar(draftAvatar, 92, p.name)}</div>
            <div class="profile-avatar-overlay">${ic('camera', 22)}</div>
            <input type="file" id="input-avatar-file" accept="image/*" style="display:none;">
          </label>

          <div class="profile-ava-actions">
            <label class="btn btn-soft btn-sm" style="cursor:pointer;">
              ${ic('image', 14)} Tải ảnh
              <input type="file" id="input-avatar-file-2" accept="image/*" style="display:none;">
            </label>
            <button type="button" class="btn btn-soft btn-sm" id="btn-open-camera">
              ${ic('camera', 14)} Chụp ảnh
            </button>
            <button type="button" class="btn btn-soft btn-sm" id="btn-recrop-current" style="${lastRawSource ? '' : 'display:none;'}">
              ${ic('crop', 14)} Cắt lại
            </button>
            <button type="button" class="btn btn-danger-soft btn-sm" id="btn-remove-avatar" style="${String(draftAvatar).startsWith('data:image/') ? '' : 'display:none;'}" title="Xóa ảnh đại diện">
              ${ic('trash', 14)}
            </button>
          </div>

          <div class="avatar-preset-row">
            ${(Icons.PRESET_AVATARS || []).map((av) => `
              <button type="button" class="avatar-preset-btn ${draftAvatar === av.id ? 'active' : ''}" data-pick-preset="${av.id}" title="${esc(av.label)}">
                ${Icons.renderAvatar(av.id, 36, p.name)}
              </button>
            `).join('')}
            <button type="button" class="avatar-preset-btn ${!draftAvatar ? 'active' : ''}" data-pick-preset="" title="Chữ cái tên">
              ${Icons.renderAvatar('', 36, p.name)}
            </button>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Họ tên</label>
          <input type="text" class="input" name="name" id="prof-name-input" value="${esc(p.name)}" required placeholder="VD: Nguyễn Tuệ Nhi">
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label class="form-label">Lớp</label>
            <input type="text" class="input" name="className" value="${esc(p.className || '7A')}" placeholder="VD: 7A1">
          </div>
          <div class="form-group">
            <label class="form-label">Mục tiêu XP / ngày</label>
            <input type="number" min="30" max="500" step="10" class="input" name="dailyXpGoal" value="${p.dailyXpGoal || 100}">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Tên trường</label>
          <input type="text" class="input" name="schoolName" value="${esc(p.schoolName || '')}" placeholder="VD: TRƯỜNG THCS NGUYỄN DU">
        </div>

        <div class="sync-backup-box">
          <div class="sync-status-row">
            <span class="sync-status-badge" id="prof-sync-status"></span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-soft btn-sm" id="btn-export-backup">
              ${ic('download', 14)} Tải sao lưu (.json)
            </button>
            <label class="btn btn-soft btn-sm" style="cursor:pointer;">
              ${ic('upload', 14)} Khôi phục (.json)
              <input type="file" id="input-import-backup" accept="application/json,.json" style="display:none;">
            </label>
          </div>
        </div>

        <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:18px;">
          <button type="button" class="btn btn-soft" id="btn-cancel-prof">Hủy</button>
          <button type="submit" class="btn btn-primary">${ic('check', 15)} Lưu thay đổi</button>
        </div>
      </form>

      <!-- VIEW 2: FULL-FOCUS CIRCULAR CROP STUDIO -->
      <div id="view-cropper" class="cropper-studio" style="display:none;">
        <div class="cropper-canvas-wrap" id="cropper-wrap">
          <canvas id="cropper-canvas" width="300" height="300"></canvas>
        </div>

        <div class="cropper-bar">
          <button type="button" class="icon-btn" id="btn-zoom-out" style="width:32px; height:32px;" title="Thu nhỏ">${ic('minus', 15)}</button>
          <input type="range" class="cropper-slider" id="cropper-zoom" min="1" max="3.5" step="0.02" value="1">
          <button type="button" class="icon-btn" id="btn-zoom-in" style="width:32px; height:32px;" title="Phóng to">${ic('plus', 15)}</button>
          <button type="button" class="icon-btn" id="btn-crop-rotate" style="width:32px; height:32px;" title="Xoay 90°">${ic('rotateCcw', 15)}</button>
        </div>

        <div class="cropper-footer">
          <button type="button" class="btn btn-soft btn-sm" id="btn-crop-cancel">${ic('arrowLeft', 14)} Quay lại</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-crop-apply">${ic('check', 14)} Dùng ảnh này</button>
        </div>
      </div>

      <!-- VIEW 3: FULL-FOCUS IPHONE-STYLE CAMERA VIEWFINDER -->
      <div id="view-camera" class="camera-studio" style="display:none;">
        <div class="camera-stage">
          <video id="camera-video" autoplay playsinline muted></video>
          <div class="camera-guide-ring" aria-hidden="true"></div>
        </div>

        <div style="display:flex; align-items:center; justify-content:space-between; width:100%; max-width:300px;">
          <button type="button" class="btn btn-soft btn-sm" id="btn-close-camera">${ic('arrowLeft', 14)} Quay lại</button>
          <button type="button" class="camera-shutter-btn" id="btn-snap-photo" title="Chụp ảnh">
            <span class="camera-shutter-inner"></span>
          </button>
          <span style="width:82px;"></span>
        </div>
      </div>
    `;

    const modal = openModal(`${ic('user', 18)} Hồ sơ cá nhân`, html);
    const modalHeading = modal.querySelector('.modal-header h3');

    const viewForm = modal.querySelector('#view-profile-form');
    const viewCrop = modal.querySelector('#view-cropper');
    const viewCam = modal.querySelector('#view-camera');

    const cropWrap = modal.querySelector('#cropper-wrap');
    const cropCanvas = modal.querySelector('#cropper-canvas');
    const cropZoom = modal.querySelector('#cropper-zoom');
    const recropBtn = modal.querySelector('#btn-recrop-current');
    const removeBtn = modal.querySelector('#btn-remove-avatar');
    const nameInput = modal.querySelector('#prof-name-input');
    const videoEl = modal.querySelector('#camera-video');

    const STAGE_SIZE = 300;
    const CIRCLE_DIAM = 248;
    const CIRCLE_R = CIRCLE_DIAM / 2;

    function showView(mode) {
      viewForm.style.display = mode === 'form' ? '' : 'none';
      viewCrop.style.display = mode === 'crop' ? 'flex' : 'none';
      viewCam.style.display = mode === 'camera' ? 'flex' : 'none';
      if (modalHeading) {
        if (mode === 'crop') modalHeading.innerHTML = `${ic('crop', 18)} Căn chỉnh ảnh đại diện`;
        else if (mode === 'camera') modalHeading.innerHTML = `${ic('camera', 18)} Chụp ảnh đại diện`;
        else modalHeading.innerHTML = `${ic('user', 18)} Hồ sơ cá nhân`;
      }
    }

    function refreshPreview() {
      const slot = modal.querySelector('#prof-avatar-preview');
      const curName = nameInput ? nameInput.value : p.name;
      if (slot) slot.innerHTML = Icons.renderAvatar(draftAvatar, 92, curName);
      const hasPhoto = String(draftAvatar).startsWith('data:image/');
      if (recropBtn) recropBtn.style.display = lastRawSource ? '' : 'none';
      if (removeBtn) removeBtn.style.display = hasPhoto ? '' : 'none';
      modal.querySelectorAll('[data-pick-preset]').forEach((b) => {
        b.classList.toggle('active', b.dataset.pickPreset === String(draftAvatar || ''));
        if (b.dataset.pickPreset === '') {
          b.innerHTML = Icons.renderAvatar('', 36, curName);
        }
      });
    }

    modal.querySelectorAll('[data-pick-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        draftAvatar = btn.dataset.pickPreset;
        lastRawSource = null;
        refreshPreview();
      });
    });

    if (nameInput) {
      nameInput.addEventListener('input', () => {
        if (!String(draftAvatar).startsWith('data:image/')) refreshPreview();
      });
    }

    function getCropMetrics() {
      if (!cropper) return null;
      const rotated = (cropper.rot % 180) !== 0;
      const rw = rotated ? cropper.img.height : cropper.img.width;
      const rh = rotated ? cropper.img.width : cropper.img.height;
      const baseScale = CIRCLE_DIAM / Math.min(rw, rh);
      const scale = baseScale * cropper.zoom;
      const dw = rw * scale;
      const dh = rh * scale;
      const maxOx = Math.max(0, (dw - CIRCLE_DIAM) / 2);
      const maxOy = Math.max(0, (dh - CIRCLE_DIAM) / 2);
      cropper.ox = Math.max(-maxOx, Math.min(maxOx, cropper.ox));
      cropper.oy = Math.max(-maxOy, Math.min(maxOy, cropper.oy));
      return { scale, dw, dh };
    }

    function drawCropper() {
      if (!cropper || !cropCanvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cropCanvas.width = STAGE_SIZE * dpr;
      cropCanvas.height = STAGE_SIZE * dpr;
      const ctx = cropCanvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const m = getCropMetrics();
      const cx = STAGE_SIZE / 2;
      const cy = STAGE_SIZE / 2;

      ctx.fillStyle = '#0B0E17';
      ctx.fillRect(0, 0, STAGE_SIZE, STAGE_SIZE);

      ctx.save();
      ctx.translate(cx + cropper.ox, cy + cropper.oy);
      ctx.rotate((cropper.rot * Math.PI) / 180);
      const iw = cropper.img.width * m.scale;
      const ih = cropper.img.height * m.scale;
      ctx.drawImage(cropper.img, -iw / 2, -ih / 2, iw, ih);
      ctx.restore();

      // Spotlight mask outside the circle
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, STAGE_SIZE, STAGE_SIZE);
      ctx.arc(cx, cy, CIRCLE_R, 0, Math.PI * 2, true);
      ctx.fillStyle = 'rgba(11, 14, 23, 0.64)';
      ctx.fill('evenodd');

      // Subtle rule-of-thirds grid while dragging
      if (cropper.dragging) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, CIRCLE_R, 0, Math.PI * 2);
        ctx.clip();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 1;
        const step = CIRCLE_DIAM / 3;
        const start = cx - CIRCLE_R;
        ctx.beginPath();
        ctx.moveTo(start + step, start); ctx.lineTo(start + step, start + CIRCLE_DIAM);
        ctx.moveTo(start + step * 2, start); ctx.lineTo(start + step * 2, start + CIRCLE_DIAM);
        ctx.moveTo(start, start + step); ctx.lineTo(start + CIRCLE_DIAM, start + step);
        ctx.moveTo(start, start + step * 2); ctx.lineTo(start + CIRCLE_DIAM, start + step * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Crisp clean ring
      ctx.beginPath();
      ctx.arc(cx, cy, CIRCLE_R, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    function exportCroppedAvatar() {
      if (!cropper) return null;
      const m = getCropMetrics();
      const OUT = 320;
      const ratio = OUT / CIRCLE_DIAM;
      const outCanvas = document.createElement('canvas');
      outCanvas.width = OUT;
      outCanvas.height = OUT;
      const ctx = outCanvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, OUT, OUT);
      ctx.save();
      ctx.translate(OUT / 2 + cropper.ox * ratio, OUT / 2 + cropper.oy * ratio);
      ctx.rotate((cropper.rot * Math.PI) / 180);
      const iw = cropper.img.width * m.scale * ratio;
      const ih = cropper.img.height * m.scale * ratio;
      ctx.drawImage(cropper.img, -iw / 2, -ih / 2, iw, ih);
      ctx.restore();
      return outCanvas.toDataURL('image/jpeg', 0.88);
    }

    function openCropperWithSrc(dataUrl) {
      const img = new Image();
      img.onload = () => {
        lastRawSource = dataUrl;
        cropper = { img, zoom: 1, ox: 0, oy: 0, rot: 0, dragging: false, lastX: 0, lastY: 0 };
        cropZoom.value = '1';
        showView('crop');
        drawCropper();
      };
      img.onerror = () => window.Study7.UI.toast('Không thể đọc file ảnh này', 'warning');
      img.src = dataUrl;
    }

    function setZoom(val) {
      if (!cropper) return;
      const next = Math.max(1, Math.min(3.5, val));
      cropper.zoom = next;
      cropZoom.value = String(next);
      drawCropper();
    }

    // Drag pan (mouse & touch)
    cropWrap.addEventListener('pointerdown', (e) => {
      if (!cropper) return;
      cropper.dragging = true;
      cropper.lastX = e.clientX;
      cropper.lastY = e.clientY;
      if (cropWrap.setPointerCapture) cropWrap.setPointerCapture(e.pointerId);
      drawCropper();
    });
    cropWrap.addEventListener('pointermove', (e) => {
      if (!cropper || !cropper.dragging) return;
      cropper.ox += e.clientX - cropper.lastX;
      cropper.oy += e.clientY - cropper.lastY;
      cropper.lastX = e.clientX;
      cropper.lastY = e.clientY;
      drawCropper();
    });
    const endDrag = () => {
      if (!cropper || !cropper.dragging) return;
      cropper.dragging = false;
      drawCropper();
    };
    cropWrap.addEventListener('pointerup', endDrag);
    cropWrap.addEventListener('pointercancel', endDrag);

    cropWrap.addEventListener('wheel', (e) => {
      if (!cropper) return;
      e.preventDefault();
      setZoom(cropper.zoom + (e.deltaY < 0 ? 0.14 : -0.14));
    }, { passive: false });

    cropZoom.addEventListener('input', () => setZoom(parseFloat(cropZoom.value) || 1));
    modal.querySelector('#btn-zoom-out').addEventListener('click', () => setZoom((cropper?.zoom || 1) - 0.25));
    modal.querySelector('#btn-zoom-in').addEventListener('click', () => setZoom((cropper?.zoom || 1) + 0.25));

    modal.querySelector('#btn-crop-rotate').addEventListener('click', () => {
      if (!cropper) return;
      cropper.rot = (cropper.rot + 90) % 360;
      cropper.ox = 0;
      cropper.oy = 0;
      drawCropper();
    });

    modal.querySelector('#btn-crop-apply').addEventListener('click', () => {
      const out = exportCroppedAvatar();
      if (out) {
        draftAvatar = out;
        cropper = null;
        showView('form');
        refreshPreview();
      }
    });

    modal.querySelector('#btn-crop-cancel').addEventListener('click', () => {
      cropper = null;
      showView('form');
    });

    // File upload triggers (both clicking avatar directly & clicking "Tải ảnh")
    function handleAvatarUpload(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => openCropperWithSrc(String(reader.result));
      reader.readAsDataURL(file);
      e.target.value = '';
    }
    modal.querySelector('#input-avatar-file').addEventListener('change', handleAvatarUpload);
    modal.querySelector('#input-avatar-file-2').addEventListener('change', handleAvatarUpload);

    if (recropBtn) {
      recropBtn.addEventListener('click', () => {
        if (lastRawSource) openCropperWithSrc(lastRawSource);
      });
    }

    if (removeBtn) {
      removeBtn.addEventListener('click', () => {
        draftAvatar = '';
        lastRawSource = null;
        refreshPreview();
      });
    }

    // Stop camera on backdrop / X click
    modal.addEventListener('click', (e) => { if (e.target === modal) stopCamera(); });
    const xBtn = modal.querySelector('#modal-close-btn');
    if (xBtn) xBtn.addEventListener('click', stopCamera);

    // Live Camera Viewfinder
    modal.querySelector('#btn-open-camera').addEventListener('click', async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        window.Study7.UI.toast('Trình duyệt không hỗ trợ mở camera trực tiếp', 'warning');
        return;
      }
      try {
        stopCamera();
        activeCameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 720 } }, audio: false });
        videoEl.srcObject = activeCameraStream;
        showView('camera');
      } catch (err) {
        window.Study7.UI.toast('Không thể mở camera (chưa cấp quyền hoặc không có webcam)', 'warning');
      }
    });

    modal.querySelector('#btn-close-camera').addEventListener('click', () => {
      stopCamera();
      showView('form');
    });

    modal.querySelector('#btn-snap-photo').addEventListener('click', () => {
      if (!videoEl.videoWidth || !videoEl.videoHeight) return;
      const w = videoEl.videoWidth;
      const h = videoEl.videoHeight;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(videoEl, 0, 0, w, h);
      const rawSnap = canvas.toDataURL('image/jpeg', 0.92);
      stopCamera();
      openCropperWithSrc(rawSnap);
    });

    modal.querySelector('#btn-cancel-prof').addEventListener('click', () => {
      stopCamera();
      closeModal();
    });

    // Live Sync Status + JSON Export / Import Backup
    const syncStatusEl = modal.querySelector('#prof-sync-status');
    function renderSyncStatusBadge() {
      if (!syncStatusEl || !window.Study7.Store.getSyncInfo) return;
      const info = window.Study7.Store.getSyncInfo();
      const iconName = info.storage === 'turso' ? 'cloud' : 'database';
      syncStatusEl.className =
        'sync-status-badge' +
        (info.status === 'pending' ? ' is-pending' : info.storage === 'browser' ? ' is-local' : '');
      syncStatusEl.innerHTML = `${ic(iconName, 14)} <span>${esc(info.label)}</span>`;
    }
    renderSyncStatusBadge();

    const exportBtn = modal.querySelector('#btn-export-backup');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const payload = window.Study7.Store.exportBackupPayload();
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `henry-study-backup-${window.Study7.Store.getTodayKey()}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        window.Study7.UI.toast('Đã tải file sao lưu dữ liệu', 'success');
      });
    }

    const importInput = modal.querySelector('#input-import-backup');
    if (importInput) {
      importInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const summary = window.Study7.Store.importBackupJSON(String(reader.result || ''));
            const fresh = window.Study7.Store.get();
            document.documentElement.setAttribute('data-theme', fresh.theme || 'light');
            applyAppearance();
            closeModal();
            navigate(currentRoute);
            window.Study7.UI.toast(
              `Đã khôi phục thành công (${summary.xp} XP · ${summary.outlines} đề cương · ${summary.exams} đề tự tạo)`,
              'success'
            );
          } catch (err) {
            window.Study7.UI.toast((err && err.message) || 'Không thể khôi phục file này', 'warning');
          }
        };
        reader.readAsText(file, 'utf-8');
        e.target.value = '';
      });
    }

    viewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      stopCamera();
      const fd = new FormData(e.target);
      window.Study7.Store.updateProfile({
        avatar: draftAvatar,
        name: String(fd.get('name') || 'Em Gái Lớp 7').trim(),
        className: String(fd.get('className') || '7A').trim(),
        schoolName: String(fd.get('schoolName') || 'TRƯỜNG THCS KẾT NỐI TRI THỨC').trim(),
        dailyXpGoal: Math.max(30, parseInt(fd.get('dailyXpGoal'), 10) || 100)
      });
      closeModal();
      window.Study7.UI.toast('Đã lưu hồ sơ', 'success');
      navigate(currentRoute);
    });
  }

  // ============================================================
  // THEME & WALLPAPER STUDIO MODAL
  // ============================================================
  function openThemeModal() {
    const state = window.Study7.Store.get();
    const ap = state.appearance || {};
    const { esc, ic, openModal, closeModal } = window.Study7.UI;

    const html = `
      <div>
        <!-- Light / Dark -->
        <div class="form-group">
          <label class="form-label">Chế độ nền</label>
          <div class="grid-2" style="gap:10px;">
            <button type="button" class="btn ${state.theme === 'light' ? 'btn-primary' : 'btn-soft'}" id="th-mode-light">
              ${ic('sun', 16)} Chế độ Sáng
            </button>
            <button type="button" class="btn ${state.theme === 'dark' ? 'btn-primary' : 'btn-soft'}" id="th-mode-dark">
              ${ic('moon', 16)} Chế độ Tối
            </button>
          </div>
        </div>

        <!-- Preset Color Swatches -->
        <div class="form-group">
          <label class="form-label">Bảng màu chủ đạo (${COLOR_PRESETS.length} màu)</label>
          <div class="swatch-grid">
            ${COLOR_PRESETS.map((c) => `
              <button type="button" class="swatch-btn ${ap.accent === c.accent && ap.accent2 === c.accent2 ? 'active' : ''}" data-preset-c1="${c.accent}" data-preset-c2="${c.accent2}">
                <span class="swatch-dot" style="background:linear-gradient(135deg, ${c.accent}, ${c.accent2});"></span>
                <span>${esc(c.name)}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Soft Canvas Background Tints -->
        <div class="form-group">
          <label class="form-label">Tông nền trang</label>
          <div class="bg-tint-grid">
            ${BG_TINTS.map((t) => `
              <button type="button" class="bg-tint-btn ${(ap.bgTint || 'default') === t.id ? 'active' : ''}" data-bg-tint="${t.id}">
                <span class="bg-tint-dot" style="background:${state.theme === 'dark' ? t.dark : t.swatch};"></span>
                <span>${esc(t.name)}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Free Custom Color Pickers -->
        <div class="form-group">
          <label class="form-label">Hoặc tự chọn màu tùy ý</label>
          <div class="grid-2" style="gap:10px;">
            <label style="display:flex; align-items:center; justify-content:space-between; padding:8px 12px; border-radius:12px; border:1px solid var(--border-soft); background:var(--bg-surface-soft); cursor:pointer;">
              <span style="font-size:13px; font-weight:600;">Màu chính</span>
              <input type="color" id="th-pick-c1" value="${esc(ap.accent || '#7C5CFC')}" style="width:36px; height:26px; border:none; background:none; cursor:pointer;">
            </label>
            <label style="display:flex; align-items:center; justify-content:space-between; padding:8px 12px; border-radius:12px; border:1px solid var(--border-soft); background:var(--bg-surface-soft); cursor:pointer;">
              <span style="font-size:13px; font-weight:600;">Màu phối</span>
              <input type="color" id="th-pick-c2" value="${esc(ap.accent2 || '#EC4899')}" style="width:36px; height:26px; border:none; background:none; cursor:pointer;">
            </label>
          </div>
        </div>

        <!-- Custom Photo Wallpaper -->
        <div class="form-group">
          <label class="form-label">Ảnh nền</label>
          <div class="wallpaper-preview-box" id="th-wp-preview" style="${ap.wallpaper ? `background-image:url('${String(ap.wallpaper).replace(/'/g, "\\'")}');` : ''}">
            ${ap.wallpaper ? '' : `<span style="display:inline-flex; align-items:center; gap:6px;">${ic('image', 17)} Chưa chọn ảnh nền</span>`}
          </div>

          <div class="pill-row" style="margin-top:10px;">
            <label class="btn btn-primary btn-sm" style="cursor:pointer;">
              ${ic('image', 14)} Tải ảnh nền từ máy
              <input type="file" id="th-wp-file" accept="image/*" style="display:none;">
            </label>
            ${ap.wallpaper ? `<button type="button" class="btn btn-danger-soft btn-sm" id="th-wp-remove">${ic('trash', 14)} Gỡ ảnh nền</button>` : ''}
          </div>

          <div style="display:flex; gap:8px; margin-top:10px;">
            <input type="url" class="input" id="th-wp-url" placeholder="Hoặc dán link ảnh (https://...)..." style="font-size:13px; padding:8px 11px;">
            <button type="button" class="btn btn-soft btn-sm" id="th-wp-apply-url">Áp dụng</button>
          </div>

          <div class="grid-2" style="gap:12px; margin-top:12px;">
            <div>
              <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:600; color:var(--text-secondary); margin-bottom:4px;">
                <span>Độ mờ ảnh nền</span>
                <span class="mono" id="th-blur-val">${ap.wallpaperBlur ?? 4}px</span>
              </div>
              <input type="range" min="0" max="18" step="1" value="${ap.wallpaperBlur ?? 4}" id="th-wp-blur" style="width:100%; accent-color:var(--primary);">
            </div>
            <div>
              <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:600; color:var(--text-secondary); margin-bottom:4px;">
                <span>Lớp phủ dịu chữ</span>
                <span class="mono" id="th-dim-val">${Math.round((ap.wallpaperDim ?? 0.22) * 100)}%</span>
              </div>
              <input type="range" min="0" max="0.72" step="0.04" value="${ap.wallpaperDim ?? 0.22}" id="th-wp-dim" style="width:100%; accent-color:var(--primary);">
            </div>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:18px; padding-top:14px; border-top:1px solid var(--border-soft);">
          <button type="button" class="btn btn-soft btn-sm" id="th-reset-all">${ic('rotateCcw', 14)} Khôi phục mặc định</button>
          <button type="button" class="btn btn-primary btn-sm" id="th-done">${ic('check', 14)} Xong</button>
        </div>
      </div>
    `;

    const modal = openModal(`${ic('palette', 18)} Tùy chỉnh Theme & Ảnh nền`, html);

    modal.querySelector('#th-mode-light').addEventListener('click', () => {
      window.Study7.Store.setTheme('light');
      openThemeModal();
    });
    modal.querySelector('#th-mode-dark').addEventListener('click', () => {
      window.Study7.Store.setTheme('dark');
      openThemeModal();
    });

    modal.querySelectorAll('[data-preset-c1]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c1 = btn.dataset.presetC1;
        const c2 = btn.dataset.presetC2;
        window.Study7.Store.updateAppearance({ accent: c1, accent2: c2 });
        modal.querySelector('#th-pick-c1').value = c1;
        modal.querySelector('#th-pick-c2').value = c2;
        modal.querySelectorAll('[data-preset-c1]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    modal.querySelectorAll('[data-bg-tint]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.Study7.Store.updateAppearance({ bgTint: btn.dataset.bgTint });
        modal.querySelectorAll('[data-bg-tint]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    modal.querySelector('#th-pick-c1').addEventListener('input', (e) => {
      window.Study7.Store.updateAppearance({ accent: e.target.value });
      modal.querySelectorAll('[data-preset-c1]').forEach((b) => b.classList.remove('active'));
    });
    modal.querySelector('#th-pick-c2').addEventListener('input', (e) => {
      window.Study7.Store.updateAppearance({ accent2: e.target.value });
      modal.querySelectorAll('[data-preset-c1]').forEach((b) => b.classList.remove('active'));
    });

    modal.querySelector('#th-wp-file').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      compressImageFile(file, { maxDim: 1280, squareCrop: false, quality: 0.76 }, (dataUrl) => {
        const saved = window.Study7.Store.updateAppearance({ wallpaper: dataUrl });
        if (saved) {
          window.Study7.UI.toast('Đã đặt ảnh làm hình nền theme', 'success');
          openThemeModal();
        }
      });
    });

    const removeBtn = modal.querySelector('#th-wp-remove');
    if (removeBtn) {
      removeBtn.addEventListener('click', () => {
        window.Study7.Store.updateAppearance({ wallpaper: '' });
        window.Study7.UI.toast('Đã gỡ ảnh nền');
        openThemeModal();
      });
    }

    modal.querySelector('#th-wp-apply-url').addEventListener('click', () => {
      const url = modal.querySelector('#th-wp-url').value.trim();
      if (!url) return;
      window.Study7.Store.updateAppearance({ wallpaper: url });
      window.Study7.UI.toast('Đã áp dụng ảnh nền từ đường dẫn', 'success');
      openThemeModal();
    });

    modal.querySelector('#th-wp-blur').addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10) || 0;
      modal.querySelector('#th-blur-val').textContent = `${val}px`;
      window.Study7.Store.updateAppearance({ wallpaperBlur: val });
    });

    modal.querySelector('#th-wp-dim').addEventListener('input', (e) => {
      const val = parseFloat(e.target.value) || 0;
      modal.querySelector('#th-dim-val').textContent = `${Math.round(val * 100)}%`;
      window.Study7.Store.updateAppearance({ wallpaperDim: val });
    });

    modal.querySelector('#th-reset-all').addEventListener('click', () => {
      window.Study7.Store.resetAppearance();
      window.Study7.UI.toast('Đã khôi phục theme mặc định');
      openThemeModal();
    });

    modal.querySelector('#th-done').addEventListener('click', closeModal);
  }

  function init() {
    const state = window.Study7.Store.get();
    document.documentElement.setAttribute('data-theme', state.theme || 'light');

    hydrateStaticIcons();
    applyAppearance();

    document.querySelectorAll('[data-route]').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.dataset.route));
    });

    const menuBtn = document.getElementById('btn-mobile-menu');
    const sidebar = document.getElementById('app-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (menuBtn && sidebar && overlay) {
      menuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('open');
      });
      overlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlay.classList.remove('open');
      });
    }

    const themeStudioBtn = document.getElementById('btn-theme-studio');
    if (themeStudioBtn) themeStudioBtn.addEventListener('click', openThemeModal);

    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const cur = window.Study7.Store.get().theme;
        const next = cur === 'dark' ? 'light' : 'dark';
        window.Study7.Store.setTheme(next);
        window.Study7.UI.toast(next === 'dark' ? 'Đã chuyển sang chế độ Tối' : 'Đã chuyển sang chế độ Sáng');
      });
    }

    const profBtn = document.getElementById('btn-profile-edit');
    if (profBtn) profBtn.addEventListener('click', openProfileModal);

    const pomoPill = document.getElementById('topbar-pomo-pill');
    if (pomoPill) pomoPill.addEventListener('click', () => navigate('corner'));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        stopCamera();
        window.Study7.UI.closeModal();
      } else if (currentRoute === 'flashcards') {
        window.Study7.Modules.Flashcards.handleKeydown(e);
      }
    });

    navigate('dashboard');

    // Hydrate from SQLite / Turso Cloud DB (and IndexedDB vault) without blocking first paint
    let lastHiddenAt = 0;
    if (window.Study7.Store.hydrate) {
      window.Study7.Store.hydrate((res) => {
        if (res && res.changed) {
          const fresh = window.Study7.Store.get();
          document.documentElement.setAttribute('data-theme', fresh.theme || 'light');
          applyAppearance();
          navigate(currentRoute);
        } else {
          refreshChrome();
        }
      });
    }

    // Flush any pending save on tab switch / close, and pull newer cross-device updates on return
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        lastHiddenAt = Date.now();
        if (window.Study7.Store.flushNow) window.Study7.Store.flushNow(true);
      } else if (Date.now() - lastHiddenAt > 20000 && window.Study7.Store.pullIfNewer) {
        window.Study7.Store.pullIfNewer(() => {
          const fresh = window.Study7.Store.get();
          document.documentElement.setAttribute('data-theme', fresh.theme || 'light');
          applyAppearance();
          navigate(currentRoute);
        });
      }
    });

    window.addEventListener('pagehide', () => {
      if (window.Study7.Store.flushNow) window.Study7.Store.flushNow(true);
    });

    window.addEventListener('online', () => {
      if (window.Study7.Store.flushNow) window.Study7.Store.flushNow(false);
    });
  }

  document.addEventListener('DOMContentLoaded', init);

  return {
    navigate,
    refreshChrome,
    getCurrentRoute,
    openProfileModal,
    openThemeModal,
    applyAppearance,
    COLOR_PRESETS,
    BG_TINTS
  };
})();
