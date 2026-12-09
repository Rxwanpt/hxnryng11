/* ============================================================
   MOCHI STUDY 7 — 3D Flip Flashcards & Custom Deck Creator
   ============================================================ */
window.Study7 = window.Study7 || {};
window.Study7.Modules = window.Study7.Modules || {};

window.Study7.Modules.Flashcards = (function () {
  let filterSubject = 'all';
  let onlyUnmastered = false;
  let deck = [];
  let index = 0;
  let flipped = false;

  function buildDeck() {
    const state = window.Study7.Store.get();
    const base = window.Study7.Data.FLASHCARDS || [];
    const custom = state.customFlashcards || [];
    let all = custom.concat(base);
    if (filterSubject !== 'all') {
      all = all.filter((c) => c.subject === filterSubject);
    }
    if (onlyUnmastered) {
      all = all.filter((c) => !state.flashcardsMastered[c.id]);
    }
    deck = all;
    if (index >= deck.length) index = 0;
    flipped = false;
  }

  function shuffleDeck() {
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    index = 0;
    flipped = false;
  }

  function render(container, keepDeck = false) {
    if (!keepDeck) buildDeck();
    const { SUBJECTS } = window.Study7.Data;
    const state = window.Study7.Store.get();
    const { esc, nl2br, ic, subjTag } = window.Study7.UI;

    const allCards = (state.customFlashcards || []).concat(window.Study7.Data.FLASHCARDS || []);
    const masteredTotal = allCards.filter((c) => state.flashcardsMastered[c.id]).length;
    const card = deck[index];
    const isMastered = card && !!state.flashcardsMastered[card.id];

    container.innerHTML = `
      <div class="animate-in">
        <div class="card" style="margin-bottom:20px; padding:16px 20px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:12px;">
            <div class="pill-row">
              <button class="pill ${filterSubject === 'all' ? 'active' : ''}" data-fc-subj="all">${ic('grid', 14)} Tất cả (${allCards.length})</button>
              ${SUBJECTS.map((s) => `
                <button class="pill ${filterSubject === s.id ? 'active' : ''}" data-fc-subj="${s.id}">${ic(s.icon, 14)} ${esc(s.name)}</button>
              `).join('')}
            </div>
            <button class="btn btn-primary btn-sm" id="btn-new-card">${ic('plus', 15)} Tạo thẻ mới</button>
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; font-size:13px; font-weight:600; color:var(--text-secondary);">
            <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer;">
              <input type="checkbox" id="chk-unmastered" ${onlyUnmastered ? 'checked' : ''} style="width:15px; height:15px; accent-color:var(--primary);">
              Chỉ hiện các thẻ chưa thuộc
            </label>
            <div style="display:flex; align-items:center; gap:12px;">
              <span>Đã thuộc: <strong class="mono" style="color:var(--mint);">${masteredTotal} / ${allCards.length}</strong> thẻ</span>
              <button class="btn btn-soft btn-sm" id="btn-shuffle-cards">${ic('shuffle', 14)} Trộn thẻ</button>
            </div>
          </div>
        </div>

        ${deck.length === 0 ? `
          <div class="card" style="max-width:560px; margin:0 auto; text-align:center; padding:38px 24px;">
            <div style="color:var(--mint); margin-bottom:10px;">${ic('checkCircle', 40)}</div>
            <h3 style="font-size:19px; margin-bottom:8px;">Em đã thuộc hết bộ thẻ này rồi!</h3>
            <p style="color:var(--text-secondary); margin-bottom:18px;">Bỏ tích "Chỉ hiện thẻ chưa thuộc" để ôn lại hoặc tự tạo thêm thẻ cá nhân mới nhé.</p>
            <button class="btn btn-primary" id="btn-reset-fc-filter">Xem lại toàn bộ thẻ</button>
          </div>
        ` : `
          <div class="flashcard-stage">
            <div class="flashcard-3d ${flipped ? 'flipped' : ''}" id="fc-card-3d">
              <div class="flashcard-face">
                <div style="width:100%; display:flex; align-items:center; justify-content:space-between;">
                  ${subjTag(card.subject)}
                  <div style="display:flex; align-items:center; gap:8px;">
                    ${card.speakText ? `<button class="btn btn-soft btn-sm" id="btn-fc-speak" title="Nghe phát âm">${ic('volume', 14)} Nghe</button>` : ''}
                    ${isMastered ? `<span class="tag tag-success">${ic('check', 12)} Đã thuộc</span>` : `<span class="tag tag-neutral">Mặt trước</span>`}
                  </div>
                </div>

                <div class="flashcard-main-text">${nl2br(card.front)}</div>

                <div style="font-size:12px; color:var(--text-muted); font-weight:600;">
                  Nhấn vào thẻ hoặc phím Space để lật xem đáp án · <span class="mono">${index + 1} / ${deck.length}</span>
                </div>
              </div>

              <div class="flashcard-face flashcard-back">
                <div style="width:100%; display:flex; align-items:center; justify-content:space-between;">
                  <span class="tag tag-neutral">${ic('sparkles', 12)} Đáp án</span>
                  ${card.isCustom
                    ? `<button class="btn btn-danger-soft btn-sm" id="btn-fc-delete">${ic('trash', 13)} Xóa thẻ</button>`
                    : subjTag(card.subject)}
                </div>

                <div style="margin:auto 0;">
                  <div class="flashcard-main-text">${nl2br(card.back)}</div>
                  ${card.hint ? `<div class="flashcard-sub-text">${esc(card.hint)}</div>` : ''}
                </div>

                <div style="font-size:12px; color:var(--text-muted); font-weight:600;">
                  <span class="mono">${index + 1} / ${deck.length}</span> · Nhấn lại để úp thẻ
                </div>
              </div>
            </div>
          </div>

          <div style="max-width:620px; margin:0 auto; display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-soft" id="btn-fc-prev">${ic('arrowLeft', 15)} Thẻ trước</button>
            <div class="pill-row">
              <button class="btn btn-danger-soft" id="btn-fc-need">${ic('rotateCcw', 15)} Cần ôn lại</button>
              <button class="btn btn-mint" id="btn-fc-got">${ic('check', 15)} Đã thuộc (+5 XP)</button>
            </div>
            <button class="btn btn-soft" id="btn-fc-next">Thẻ sau ${ic('arrowRight', 15)}</button>
          </div>
        `}
      </div>
    `;

    container.querySelectorAll('[data-fc-subj]').forEach((b) => {
      b.addEventListener('click', () => {
        filterSubject = b.dataset.fcSubj;
        index = 0;
        render(container, false);
      });
    });

    const chk = container.querySelector('#chk-unmastered');
    if (chk) {
      chk.addEventListener('change', (e) => {
        onlyUnmastered = e.target.checked;
        index = 0;
        render(container, false);
      });
    }

    const resetBtn = container.querySelector('#btn-reset-fc-filter');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        onlyUnmastered = false;
        render(container, false);
      });
    }

    container.querySelector('#btn-shuffle-cards').addEventListener('click', () => {
      shuffleDeck();
      window.Study7.UI.toast('Đã trộn ngẫu nhiên bộ thẻ');
      render(container, true);
    });

    container.querySelector('#btn-new-card').addEventListener('click', () => openCreateModal(container));

    const cardEl = container.querySelector('#fc-card-3d');
    if (cardEl && card) {
      cardEl.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        flipped = !flipped;
        cardEl.classList.toggle('flipped', flipped);
      });

      const speakBtn = container.querySelector('#btn-fc-speak');
      if (speakBtn) {
        speakBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          window.Study7.UI.speakEnglish(card.speakText);
        });
      }

      const delBtn = container.querySelector('#btn-fc-delete');
      if (delBtn) {
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          window.Study7.Store.deleteCustomFlashcard(card.id);
          window.Study7.UI.toast('Đã xóa thẻ cá nhân');
          render(container, false);
        });
      }

      container.querySelector('#btn-fc-prev').addEventListener('click', () => {
        index = (index - 1 + deck.length) % deck.length;
        flipped = false;
        render(container, true);
      });

      container.querySelector('#btn-fc-next').addEventListener('click', () => {
        index = (index + 1) % deck.length;
        flipped = false;
        render(container, true);
      });

      container.querySelector('#btn-fc-need').addEventListener('click', () => {
        window.Study7.Store.setFlashcardMastered(card.id, false);
        window.Study7.UI.toast('Đã đánh dấu để ôn lại sau');
        index = (index + 1) % deck.length;
        flipped = false;
        render(container, !onlyUnmastered);
      });

      container.querySelector('#btn-fc-got').addEventListener('click', () => {
        const wasAlready = !!state.flashcardsMastered[card.id];
        window.Study7.Store.setFlashcardMastered(card.id, true);
        if (!wasAlready) window.Study7.UI.playChime('correct');
        window.Study7.UI.toast(wasAlready ? 'Đã thuộc thẻ' : 'Đã thuộc thẻ · +5 XP', 'success');
        if (onlyUnmastered) {
          render(container, false);
        } else {
          index = (index + 1) % deck.length;
          flipped = false;
          render(container, true);
        }
      });
    }
  }

  function openCreateModal(container) {
    const { SUBJECTS } = window.Study7.Data;
    const { esc, ic, openModal, closeModal } = window.Study7.UI;
    const html = `
      <form id="form-new-flashcard">
        <div class="form-group">
          <label class="form-label">Môn học</label>
          <select class="select" name="subject">
            ${SUBJECTS.map((s) => `<option value="${s.id}" ${filterSubject === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Mặt trước (Câu hỏi / Từ vựng / Tên công thức)</label>
          <textarea class="textarea" name="front" style="min-height:76px;" required placeholder="VD: Công thức tính diện tích xung quanh hình hộp chữ nhật?"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Mặt sau (Đáp án / Nghĩa tiếng Việt)</label>
          <textarea class="textarea" name="back" style="min-height:76px;" required placeholder="VD: Sxq = 2 · (a + b) · h"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Gợi ý / Ví dụ (không bắt buộc)</label>
          <input type="text" class="input" name="hint" placeholder="VD: Nhớ đổi cùng đơn vị đo trước khi tính">
        </div>
        <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:16px;">
          <button type="button" class="btn btn-soft" id="btn-cancel-fc">Hủy</button>
          <button type="submit" class="btn btn-primary">${ic('plus', 15)} Lưu thẻ Flashcard</button>
        </div>
      </form>
    `;
    const modal = openModal(`${ic('layers', 18)} Tạo thẻ Flashcard cá nhân`, html);
    modal.querySelector('#btn-cancel-fc').addEventListener('click', closeModal);
    modal.querySelector('#form-new-flashcard').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const subj = fd.get('subject');
      const front = String(fd.get('front')).trim();
      const back = String(fd.get('back')).trim();
      const hint = String(fd.get('hint')).trim();
      if (!front || !back) return;
      window.Study7.Store.addCustomFlashcard({
        id: 'fc-custom-' + Date.now(),
        subject: subj,
        front,
        back,
        hint,
        speakText: subj === 'english' ? front : '',
        isCustom: true
      });
      closeModal();
      window.Study7.UI.toast('Đã thêm thẻ Flashcard mới', 'success');
      index = 0;
      render(container, false);
    });
  }

  function handleKeydown(e) {
    const active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT')) return;
    const cardEl = document.getElementById('fc-card-3d');
    if (!cardEl) return;
    if (e.code === 'Space') {
      e.preventDefault();
      flipped = !flipped;
      cardEl.classList.toggle('flipped', flipped);
    } else if (e.code === 'ArrowRight') {
      const btn = document.getElementById('btn-fc-next');
      if (btn) btn.click();
    } else if (e.code === 'ArrowLeft') {
      const btn = document.getElementById('btn-fc-prev');
      if (btn) btn.click();
    }
  }

  return { render, handleKeydown };
})();
