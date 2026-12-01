(function () {
  'use strict';

  var STORAGE_KEY = 'nextstep_mปลาย_quiz_v2';

  var data = window.CareerQuizData;
  var scoring = window.CareerQuizScoring;
  var mascots = window.CareerQuizMascots;

  var state = {
    screen: 'welcome',
    currentIndex: 0,
    answers: {},
    lastResult: null,
    autoAdvanceTimer: null
  };

  var els = {};

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        currentIndex: state.currentIndex,
        answers: state.answers
      }));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function loadSavedState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.answers) {
        return parsed;
      }
    } catch (e) {
      return null;
    }
    return null;
  }

  function clearSavedState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // Ignore
    }
  }

  function clearAutoAdvance() {
    if (state.autoAdvanceTimer) {
      clearTimeout(state.autoAdvanceTimer);
      state.autoAdvanceTimer = null;
    }
  }

  function showToast(message) {
    var toast = els.toast;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  function switchScreen(name) {
    clearAutoAdvance();
    state.screen = name;
    document.body.classList.toggle('is-welcome', name === 'welcome');
    els.welcomeScreen.hidden = name !== 'welcome';
    els.quizScreen.hidden = name !== 'quiz';
    els.resultScreen.hidden = name !== 'result';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderWelcomeMascots() {
    if (!mascots || !els.welcomeMascots) return;
    var previewKeys = ['RI', 'IA', 'AE'];
    els.welcomeMascots.innerHTML = previewKeys.map(function (key) {
      return mascots.renderMascotSvg(key, 'welcome-mascot-mini');
    }).join('');
  }

  function isQuestionAnswered(q) {
    var ans = state.answers[q.id];
    if (q.type === 'multi') {
      var min = q.minSelect || 1;
      return Array.isArray(ans) && ans.length >= min;
    }
    return typeof ans === 'string' && ans.length > 0;
  }

  function animateQuestionCard() {
    if (!els.questionCard) return;
    els.questionCard.classList.remove('is-entering');
    void els.questionCard.offsetWidth;
    els.questionCard.classList.add('is-entering');
  }

  function renderQuiz(animate) {
    var questions = data.QUESTIONS;
    var q = questions[state.currentIndex];
    var section = data.SECTIONS.find(function (s) { return s.id === q.section; });
    var total = questions.length;
    var pct = Math.round(((state.currentIndex + 1) / total) * 100);

    els.sectionBadge.textContent = section ? section.title : '';
    els.questionCounter.textContent = 'ข้อที่ ' + q.number + ' / ' + total + ' (' + pct + '%)';
    els.progressBarFill.style.width = pct + '%';
    els.progressBar.setAttribute('aria-valuenow', String(pct));
    els.sectionDesc.textContent = section ? section.description : '';

    els.sectionSteps.innerHTML = data.SECTIONS.map(function (s) {
      var cls = 'step-pill';
      var prefix = s.id + '. ';
      if (s.id === q.section) {
        cls += ' is-active';
      } else if (s.id < q.section) {
        cls += ' is-done';
        prefix = '✓ ';
      }
      return '<span class="' + cls + '">' + prefix + escapeHtml(s.shortTitle) + '</span>';
    }).join('');

    els.questionPrompt.textContent = q.prompt;
    els.questionHelper.textContent = q.helper || '';

    var currentAnswer = state.answers[q.id];
    var optionLetters = ['ก', 'ข', 'ค', 'ง', 'จ', 'ฉ'];

    els.optionsGrid.innerHTML = q.options.map(function (opt, idx) {
      var selected = q.type === 'multi'
        ? Array.isArray(currentAnswer) && currentAnswer.indexOf(opt.id) !== -1
        : currentAnswer === opt.id;

      var indicatorType = q.type === 'multi' ? 'checkbox' : 'radio';

      return (
        '<button type="button" class="option-card ' + (selected ? 'is-selected' : '') + '" data-option-id="' + escapeHtml(opt.id) + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' +
          '<span class="option-key" aria-hidden="true">' + (optionLetters[idx] || (idx + 1)) + '</span>' +
          '<span class="option-body">' +
            '<span class="option-label">' + escapeHtml(opt.label) + '</span>' +
          '</span>' +
          '<span class="option-check ' + indicatorType + '" aria-hidden="true"></span>' +
        '</button>'
      );
    }).join('');

    if (q.type === 'multi') {
      var count = Array.isArray(currentAnswer) ? currentAnswer.length : 0;
      els.multiHint.hidden = false;
      els.multiHint.textContent = 'เลือกแล้ว ' + count + ' / ' + (q.maxSelect || 2) + ' ข้อ';
      els.autoAdvanceNote.textContent = 'เลือกครบแล้วกด "ข้อถัดไป"';
    } else if (state.currentIndex === total - 1) {
      els.multiHint.hidden = true;
      els.autoAdvanceNote.textContent = 'ข้อสุดท้ายแล้ว กดปุ่มเพื่อดูผลลัพธ์';
    } else {
      els.multiHint.hidden = true;
      els.autoAdvanceNote.textContent = 'แตะเลือกเพื่อไปข้อถัดไปอัตโนมัติ';
    }

    els.prevBtn.disabled = state.currentIndex === 0;
    var answered = isQuestionAnswered(q);
    els.nextBtn.disabled = !answered;
    els.nextBtn.textContent = state.currentIndex === total - 1 ? 'ดูคาแรคเตอร์ของฉัน ✨' : 'ข้อถัดไป →';

    if (animate) {
      animateQuestionCard();
    }
  }

  function handleOptionSelect(optionId) {
    clearAutoAdvance();
    var q = data.QUESTIONS[state.currentIndex];
    var isLast = state.currentIndex === data.QUESTIONS.length - 1;

    if (q.type === 'multi') {
      var list = Array.isArray(state.answers[q.id]) ? state.answers[q.id].slice() : [];
      var existingIdx = list.indexOf(optionId);
      var maxSelect = q.maxSelect || 2;

      if (existingIdx !== -1) {
        list.splice(existingIdx, 1);
      } else {
        if (list.length >= maxSelect) {
          showToast('ข้อนี้เลือกได้สูงสุด ' + maxSelect + ' ข้อ (กดซ้ำเพื่อยกเลิกข้อเดิม)');
          return;
        }
        list.push(optionId);
      }
      state.answers[q.id] = list;
      saveState();
      renderQuiz(false);
    } else {
      state.answers[q.id] = optionId;
      saveState();
      renderQuiz(false);

      if (!isLast) {
        state.autoAdvanceTimer = setTimeout(function () {
          state.autoAdvanceTimer = null;
          goNext();
        }, 300);
      }
    }
  }

  function goNext() {
    clearAutoAdvance();
    var q = data.QUESTIONS[state.currentIndex];
    if (!isQuestionAnswered(q)) {
      showToast('กรุณาเลือกคำตอบก่อนไปข้อถัดไป');
      return;
    }

    if (state.currentIndex < data.QUESTIONS.length - 1) {
      state.currentIndex += 1;
      saveState();
      renderQuiz(true);
    } else {
      finishQuiz();
    }
  }

  function goPrev() {
    clearAutoAdvance();
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      saveState();
      renderQuiz(true);
    }
  }

  function finishQuiz() {
    var result = scoring.evaluateAnswers(state.answers, data);
    state.lastResult = result;
    clearSavedState();
    renderResult(result);
    switchScreen('result');
  }

  function renderRadarSvg(ranked) {
    var order = scoring.RIASEC_ORDER;
    var mapByCode = {};
    ranked.forEach(function (r) { mapByCode[r.code] = r; });

    var size = 320;
    var cx = size / 2;
    var cy = size / 2;
    var maxR = 104;
    var levels = [25, 50, 75, 100];

    function polar(angleDeg, radius) {
      var rad = (angleDeg - 90) * Math.PI / 180;
      return {
        x: cx + radius * Math.cos(rad),
        y: cy + radius * Math.sin(rad)
      };
    }

    var gridPolygons = levels.map(function (lvl) {
      var pts = order.map(function (_, i) {
        var p = polar(i * 60, (lvl / 100) * maxR);
        return p.x.toFixed(1) + ',' + p.y.toFixed(1);
      }).join(' ');
      return '<polygon points="' + pts + '" class="radar-grid" />';
    }).join('');

    var axes = order.map(function (_, i) {
      var p = polar(i * 60, maxR);
      return '<line x1="' + cx + '" y1="' + cy + '" x2="' + p.x.toFixed(1) + '" y2="' + p.y.toFixed(1) + '" class="radar-axis" />';
    }).join('');

    var dataPoints = order.map(function (code, i) {
      var pct = Math.max(10, mapByCode[code].percent);
      return polar(i * 60, (pct / 100) * maxR);
    });

    var polyPoints = dataPoints.map(function (p) {
      return p.x.toFixed(1) + ',' + p.y.toFixed(1);
    }).join(' ');

    var dots = dataPoints.map(function (p, i) {
      var code = order[i];
      var color = data.DIMENSIONS[code].color;
      return '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="5" fill="' + color + '" stroke="#ffffff" stroke-width="2" />';
    }).join('');

    var labels = order.map(function (code, i) {
      var p = polar(i * 60, maxR + 28);
      var item = mapByCode[code];
      var anchor = 'middle';
      if (p.x < cx - 18) anchor = 'end';
      else if (p.x > cx + 18) anchor = 'start';

      return (
        '<text x="' + p.x.toFixed(1) + '" y="' + (p.y - 3).toFixed(1) + '" text-anchor="' + anchor + '" class="radar-label-code">' +
          code + ' (' + item.percent + '%)' +
        '</text>' +
        '<text x="' + p.x.toFixed(1) + '" y="' + (p.y + 12).toFixed(1) + '" text-anchor="' + anchor + '" class="radar-label-th">' +
          escapeHtml(item.meta.nameTh) +
        '</text>'
      );
    }).join('');

    return (
      '<svg viewBox="0 0 ' + size + ' ' + size + '" class="radar-svg" role="img" aria-label="กราฟเรดาร์คะแนน RIASEC 6 ด้าน">' +
        gridPolygons +
        axes +
        '<polygon points="' + polyPoints + '" class="radar-area" />' +
        dots +
        labels +
      '</svg>'
    );
  }

  function renderResult(result) {
    var profile = result.pairProfile;
    var track = data.STUDY_TRACKS[result.meta.studyTrack];
    var clarityTip = 'ลองเลือกทำ 1 กิจกรรมจากเช็กลิสต์ Portfolio ด้านล่างในเดือนนี้ เพื่อทดสอบว่าตัวเอง "ชอบจริง" และใช้ต่อยอดใน TCAS รอบ 1 ได้ทันที';
    var focusLabel = data.FOCUS_LABELS[result.meta.focusGoal] || '';
    var mascotCfg = mascots ? mascots.MASCOT_CONFIGS[result.canonicalKey] : null;

    if (mascots && els.resultMascotBox) {
      els.resultMascotBox.innerHTML = mascots.renderMascotSvg(result.canonicalKey, 'mascot-svg');
      els.resultMascotName.textContent = mascotCfg ? mascotCfg.name : profile.archetype;
    }

    els.resultCodeBadge.textContent = result.primary.code + ' + ' + result.secondary.code;
    els.resultArchetype.textContent = profile.archetype;
    els.resultArchetypeEn.textContent = profile.archetypeEn;
    els.resultTagline.textContent = '“' + profile.tagline + '”';
    els.resultSummary.textContent = profile.summary;

    els.resultStyleBadge.textContent = result.balanceStyle.label;
    els.resultStyleDesc.textContent = result.balanceStyle.description;

    if (result.coreValues.length > 0) {
      els.resultValuesRow.hidden = false;
      els.resultValuesChips.innerHTML = result.coreValues.map(function (v) {
        return '<span class="value-chip">' + escapeHtml(v) + '</span>';
      }).join('');
    } else {
      els.resultValuesRow.hidden = true;
    }

    els.radarContainer.innerHTML = renderRadarSvg(result.ranked);
    els.dimensionBars.innerHTML = result.ranked.map(function (item, idx) {
      var isTop = idx < 2;
      return (
        '<div class="dim-bar-row ' + (isTop ? 'is-top' : '') + '">' +
          '<div class="dim-bar-head">' +
            '<span class="dim-name">' +
              '<span class="dim-dot" style="background:' + item.meta.color + '"></span>' +
              '<strong>' + item.code + '</strong> — ' + escapeHtml(item.meta.nameTh) +
              (isTop ? ' <span class="top-tag">จุดเด่นอันดับ ' + (idx + 1) + '</span>' : '') +
            '</span>' +
            '<span class="dim-pct">' + item.percent + '%</span>' +
          '</div>' +
          '<div class="dim-track">' +
            '<div class="dim-fill" style="width:' + Math.max(4, item.percent) + '%; background:' + item.meta.color + '"></div>' +
          '</div>' +
          '<p class="dim-desc">' + escapeHtml(item.meta.summary) + '</p>' +
        '</div>'
      );
    }).join('');

    els.studyTrackLabel.textContent = track ? track.label : 'ไม่ระบุ';
    els.studyTrackAdvice.textContent = track ? track.advice : '';
    els.clarityAdvice.textContent = clarityTip;
    els.focusBadge.textContent = 'โฟกัสที่คุณเลือก: ' + focusLabel;

    var sectionsMap = {
      faculties: renderFacultiesSection(profile, result.meta),
      careers: renderCareersSection(profile),
      portfolio: renderPortfolioSection(profile)
    };

    var order = ['faculties', 'careers', 'portfolio'];
    var focus = result.meta.focusGoal;
    if (sectionsMap[focus]) {
      order = [focus].concat(order.filter(function (k) { return k !== focus; }));
    }

    els.insightSections.innerHTML = order.map(function (key, idx) {
      var highlightClass = idx === 0 ? ' is-priority' : '';
      var badge = idx === 0 ? '<span class="priority-pill">แนะนำเป็นพิเศษสำหรับคุณ</span>' : '';
      return '<section class="card insight-card' + highlightClass + '">' + badge + sectionsMap[key] + '</section>';
    }).join('');
  }

  function renderFacultiesSection(profile, meta) {
    var isNonSci = meta.studyTrack !== 'sci_math';
    var itemsHtml = profile.faculties.map(function (f) {
      var trackBadge = f.openToAllTracks
        ? '<span class="track-pill is-open">เปิดรับหลาย/ทุกสายการเรียน</span>'
        : '<span class="track-pill is-check">' + (isNonSci ? 'เช็กเกณฑ์หน่วยกิตวิทย์-คณิตใน TCAS' : 'ตรงสายวิทย์-คณิต') + '</span>';

      return (
        '<li class="faculty-item">' +
          '<div class="faculty-main">' +
            '<strong>' + escapeHtml(f.name) + '</strong>' +
            '<p>' + escapeHtml(f.note) + '</p>' +
          '</div>' +
          trackBadge +
        '</li>'
      );
    }).join('');

    return (
      '<h3>คณะและสาขาที่เหมาะกับคุณ (TCAS)</h3>' +
      '<p class="section-sub">ควรตรวจสอบเกณฑ์คะแนนและคุณสมบัติเฉพาะของแต่ละมหาวิทยาลัยในระบบ myTCAS เพิ่มเติม</p>' +
      '<ul class="faculty-list">' + itemsHtml + '</ul>'
    );
  }

  function renderCareersSection(profile) {
    var classicHtml = profile.classicCareers.map(function (c) {
      return '<span class="career-chip is-classic">' + escapeHtml(c) + '</span>';
    }).join('');
    var modernHtml = profile.modernCareers.map(function (c) {
      return '<span class="career-chip is-modern">' + escapeHtml(c) + '</span>';
    }).join('');

    return (
      '<h3>อาชีพที่ใช่สำหรับตัวตนของคุณ</h3>' +
      '<p class="section-sub">ผสมผสานระหว่างสายอาชีพที่มั่นคงมายาวนาน กับอาชีพยุคใหม่ที่ตลาดกำลังต้องการ</p>' +
      '<div class="career-group">' +
        '<h4>สายอาชีพหลัก (Classic Paths)</h4>' +
        '<div class="career-chips">' + classicHtml + '</div>' +
      '</div>' +
      '<div class="career-group">' +
        '<h4>อาชีพยุคใหม่ &amp; เทรนด์อนาคต (Emerging Roles)</h4>' +
        '<div class="career-chips">' + modernHtml + '</div>' +
      '</div>'
    );
  }

  function renderPortfolioSection(profile) {
    var listHtml = profile.portfolioIdeas.map(function (idea) {
      return (
        '<li>' +
          '<label class="portfolio-check-item">' +
            '<input type="checkbox" class="portfolio-cb" />' +
            '<span class="portfolio-text">' + escapeHtml(idea) + '</span>' +
          '</label>' +
        '</li>'
      );
    }).join('');

    return (
      '<h3>Portfolio Checklist — เริ่มทำได้ทันทีใน 1 เดือน</h3>' +
      '<p class="section-sub">ติ๊กเลือก 1–2 ข้อด้านล่างที่คุณอยากลองลงมือทำเป็นผลงานจริงสำหรับ TCAS รอบ 1</p>' +
      '<ul class="portfolio-list">' + listHtml + '</ul>'
    );
  }

  function copyResultSummary() {
    if (!state.lastResult) return;
    var text = scoring.formatSummaryText(state.lastResult, data);
    var mascotCfg = mascots ? mascots.MASCOT_CONFIGS[state.lastResult.canonicalKey] : null;
    if (mascotCfg) {
      text = 'ตัวการ์ตูนประจำสาย: ' + mascotCfg.name + '\n' + text;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast('คัดลอกสรุปผลลัพธ์เรียบร้อยแล้ว!');
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('คัดลอกสรุปผลลัพธ์เรียบร้อยแล้ว!');
    } catch (e) {
      showToast('ไม่สามารถคัดลอกอัตโนมัติได้ กรุณากดดาวน์โหลดการ์ดแทน');
    }
    document.body.removeChild(ta);
  }

  function wrapTextLines(ctx, text, maxWidth) {
    var words;
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
      var seg = new Intl.Segmenter('th', { granularity: 'word' });
      words = Array.from(seg.segment(text)).map(function (s) { return s.segment; });
    } else {
      words = text.split('');
    }

    var lines = [];
    var current = '';
    for (var i = 0; i < words.length; i++) {
      var test = current + words[i];
      if (ctx.measureText(test).width > maxWidth && current.length > 0) {
        lines.push(current.trim());
        current = words[i];
      } else {
        current = test;
      }
    }
    if (current.trim()) lines.push(current.trim());
    return lines;
  }

  function renderCanvasAndDownload(mascotImg) {
    var r = state.lastResult;
    var profile = r.pairProfile;
    var track = data.STUDY_TRACKS[r.meta.studyTrack];
    var mascotCfg = mascots ? mascots.MASCOT_CONFIGS[r.canonicalKey] : null;

    var canvas = document.createElement('canvas');
    var W = 1080;
    var H = 1380;
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');

    var bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#EEF2FF');
    bgGrad.addColorStop(0.5, '#F8FAFC');
    bgGrad.addColorStop(1, '#F0FDFA');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Header banner with mascot on the right
    var headGrad = ctx.createLinearGradient(60, 60, W - 60, 390);
    headGrad.addColorStop(0, '#1E1B4B');
    headGrad.addColorStop(0.55, '#4338CA');
    headGrad.addColorStop(1, '#7C3AED');
    roundRect(ctx, 60, 60, W - 120, 340, 32);
    ctx.fillStyle = headGrad;
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = '600 22px "Prompt", "Noto Sans Thai", sans-serif';
    ctx.fillText('NEXTSTEP ม.ปลาย • คาแรคเตอร์ตัวตน RIASEC', 100, 114);

    // Code pill
    roundRect(ctx, 100, 140, 156, 54, 16);
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 30px "Prompt", "Noto Sans Thai", sans-serif';
    ctx.fillText(r.primary.code + ' + ' + r.secondary.code, 130, 178);

    ctx.font = '700 42px "Prompt", "Noto Sans Thai", sans-serif';
    ctx.fillText(profile.archetype, 100, 252);

    ctx.fillStyle = '#C7D2FE';
    ctx.font = '500 24px "Prompt", "Noto Sans Thai", sans-serif';
    ctx.fillText(profile.archetypeEn, 100, 294);

    ctx.fillStyle = '#FDE68A';
    ctx.font = '600 22px "Prompt", "Noto Sans Thai", sans-serif';
    ctx.fillText((mascotCfg ? mascotCfg.name + '  •  ' : '') + 'สาย: ' + (track ? track.label : '-'), 100, 345);

    if (mascotImg) {
      ctx.drawImage(mascotImg, 725, 92, 260, 260);
    }

    // Tagline card
    roundRect(ctx, 60, 428, W - 120, 148, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#0F172A';
    ctx.font = '700 26px "Prompt", "Noto Sans Thai", sans-serif';
    ctx.fillText('“' + profile.tagline + '”', 100, 480);

    ctx.fillStyle = '#475569';
    ctx.font = '400 22px "Prompt", "Noto Sans Thai", sans-serif';
    var summaryLines = wrapTextLines(ctx, profile.summary, W - 200).slice(0, 2);
    summaryLines.forEach(function (line, i) {
      ctx.fillText(line, 100, 522 + i * 31);
    });

    // Top 6 scores card
    roundRect(ctx, 60, 604, W - 120, 310, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0F172A';
    ctx.font = '700 26px "Prompt", "Noto Sans Thai", sans-serif';
    ctx.fillText('คะแนนความถนัด 6 ด้าน (RIASEC)', 100, 656);

    r.ranked.forEach(function (item, idx) {
      var y = 702 + idx * 34;
      ctx.fillStyle = '#334155';
      ctx.font = '600 21px "Prompt", "Noto Sans Thai", sans-serif';
      ctx.fillText(item.code + ' ' + item.meta.nameTh, 100, y);

      roundRect(ctx, 360, y - 16, 520, 18, 9);
      ctx.fillStyle = '#F1F5F9';
      ctx.fill();

      roundRect(ctx, 360, y - 16, Math.max(24, (item.percent / 100) * 520), 18, 9);
      ctx.fillStyle = item.meta.color;
      ctx.fill();

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 21px "Prompt", "Noto Sans Thai", sans-serif';
      ctx.fillText(item.percent + '%', 900, y);
    });

    // Faculties & Modern careers card
    roundRect(ctx, 60, 942, W - 120, 348, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#4F46E5';
    ctx.font = '700 25px "Prompt", "Noto Sans Thai", sans-serif';
    ctx.fillText('คณะแนะนำ (TCAS)', 100, 996);

    ctx.fillStyle = '#1E293B';
    ctx.font = '500 22px "Prompt", "Noto Sans Thai", sans-serif';
    profile.faculties.slice(0, 3).forEach(function (f, i) {
      ctx.fillText('• ' + f.name, 100, 1038 + i * 34);
    });

    ctx.fillStyle = '#0D9488';
    ctx.font = '700 25px "Prompt", "Noto Sans Thai", sans-serif';
    ctx.fillText('อาชีพที่น่าจับตามอง', 100, 1170);

    ctx.fillStyle = '#1E293B';
    ctx.font = '500 22px "Prompt", "Noto Sans Thai", sans-serif';
    var careerText = profile.modernCareers.concat(profile.classicCareers.slice(0, 1)).join('  •  ');
    var careerLines = wrapTextLines(ctx, careerText, W - 200).slice(0, 2);
    careerLines.forEach(function (line, i) {
      ctx.fillText(line, 100, 1210 + i * 34);
    });

    ctx.fillStyle = '#64748B';
    ctx.font = '500 20px "Prompt", "Noto Sans Thai", sans-serif';
    ctx.fillText('NextStep ม.ปลาย • anan646.github.io/career-quiz-m-plai', 60, 1338);

    var link = document.createElement('a');
    link.download = 'career-result-' + r.topCode + '.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('ดาวน์โหลดการ์ดผลลัพธ์พร้อมตัวการ์ตูนแล้ว!');
  }

  function downloadResultCard() {
    if (!state.lastResult) return;
    if (!mascots) {
      renderCanvasAndDownload(null);
      return;
    }

    var svgStr = mascots.renderMascotSvg(state.lastResult.canonicalKey);
    var img = new Image();
    img.onload = function () {
      renderCanvasAndDownload(img);
    };
    img.onerror = function () {
      renderCanvasAndDownload(null);
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function openBlueprintModal() {
    var html = data.QUESTIONS.map(function (q) {
      var optsHtml = q.options.map(function (o) {
        var scoreTag = o.scores
          ? Object.keys(o.scores).map(function (k) { return k + ' +' + o.scores[k]; }).join(', ')
          : 'ข้อมูลปรับบริบท TCAS';
        return '<li><span>' + escapeHtml(o.label) + '</span> <code>' + escapeHtml(scoreTag) + '</code></li>';
      }).join('');
      return (
        '<div class="bp-item">' +
          '<h4>ข้อ ' + q.number + '. ' + escapeHtml(q.prompt) + '</h4>' +
          '<ul>' + optsHtml + '</ul>' +
        '</div>'
      );
    }).join('');

    els.blueprintList.innerHTML = html;
    els.blueprintModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeBlueprintModal() {
    els.blueprintModal.hidden = true;
    document.body.style.overflow = '';
  }

  function openGalleryModal() {
    if (!mascots || !els.galleryGrid) return;
    var keys = Object.keys(data.PAIR_PROFILES);
    els.galleryGrid.innerHTML = keys.map(function (key) {
      var p = data.PAIR_PROFILES[key];
      var m = mascots.MASCOT_CONFIGS[key];
      var svg = mascots.renderMascotSvg(key);
      return (
        '<div class="gallery-card">' +
          svg +
          '<span class="gallery-code">' + key.split('').join(' + ') + '</span>' +
          '<strong>' + escapeHtml(p.archetype) + '</strong>' +
          '<span class="gallery-sub">' + escapeHtml(m ? m.name : p.archetypeEn) + '</span>' +
        '</div>'
      );
    }).join('');

    els.galleryModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeGalleryModal() {
    els.galleryModal.hidden = true;
    document.body.style.overflow = '';
  }

  function copyQuestionsForForm() {
    var lines = data.QUESTIONS.map(function (q) {
      var header = 'ข้อ ' + q.number + '. ' + q.prompt + ' (' + (q.type === 'multi' ? 'เลือกได้สูงสุด ' + q.maxSelect + ' ข้อ' : 'เลือก 1 ข้อ') + ')';
      var opts = q.options.map(function (o, idx) {
        var scoreStr = o.scores
          ? ' [' + Object.keys(o.scores).map(function (k) { return k + '+' + o.scores[k]; }).join(',') + ']'
          : '';
        return '  ' + (idx + 1) + ') ' + o.label + scoreStr;
      }).join('\n');
      return header + '\n' + opts;
    }).join('\n\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lines).then(function () {
        showToast('คัดลอกคำถามทั้ง 10 ข้อพร้อมเฉลยคะแนนแล้ว!');
      }).catch(function () {
        fallbackCopy(lines);
      });
    } else {
      fallbackCopy(lines);
    }
  }

  function startQuiz(resume) {
    if (!resume) {
      state.currentIndex = 0;
      state.answers = {};
      clearSavedState();
    }
    renderQuiz(true);
    switchScreen('quiz');
  }

  function init() {
    els = {
      welcomeScreen: $('welcomeScreen'),
      welcomeMascots: $('welcomeMascots'),
      quizScreen: $('quizScreen'),
      resultScreen: $('resultScreen'),
      startBtn: $('startBtn'),
      resumeBtn: $('resumeBtn'),
      openGalleryBtn: $('openGalleryBtn'),
      openGalleryResultBtn: $('openGalleryResultBtn'),
      galleryModal: $('galleryModal'),
      closeGalleryBtn: $('closeGalleryBtn'),
      galleryGrid: $('galleryGrid'),
      openBlueprintBtn: $('openBlueprintBtn'),
      openBlueprintFooterBtn: $('openBlueprintFooterBtn'),
      blueprintModal: $('blueprintModal'),
      closeBlueprintBtn: $('closeBlueprintBtn'),
      copyBlueprintBtn: $('copyBlueprintBtn'),
      blueprintList: $('blueprintList'),
      sectionBadge: $('sectionBadge'),
      questionCounter: $('questionCounter'),
      progressBar: $('progressBar'),
      progressBarFill: $('progressBarFill'),
      sectionSteps: $('sectionSteps'),
      sectionDesc: $('sectionDesc'),
      questionCard: $('questionCard'),
      questionPrompt: $('questionPrompt'),
      questionHelper: $('questionHelper'),
      optionsGrid: $('optionsGrid'),
      multiHint: $('multiHint'),
      autoAdvanceNote: $('autoAdvanceNote'),
      prevBtn: $('prevBtn'),
      nextBtn: $('nextBtn'),
      resultMascotBox: $('resultMascotBox'),
      resultMascotName: $('resultMascotName'),
      resultCodeBadge: $('resultCodeBadge'),
      resultArchetype: $('resultArchetype'),
      resultArchetypeEn: $('resultArchetypeEn'),
      resultTagline: $('resultTagline'),
      resultSummary: $('resultSummary'),
      resultStyleBadge: $('resultStyleBadge'),
      resultStyleDesc: $('resultStyleDesc'),
      resultValuesRow: $('resultValuesRow'),
      resultValuesChips: $('resultValuesChips'),
      radarContainer: $('radarContainer'),
      dimensionBars: $('dimensionBars'),
      studyTrackLabel: $('studyTrackLabel'),
      studyTrackAdvice: $('studyTrackAdvice'),
      clarityAdvice: $('clarityAdvice'),
      focusBadge: $('focusBadge'),
      insightSections: $('insightSections'),
      downloadCardBtn: $('downloadCardBtn'),
      copyResultBtn: $('copyResultBtn'),
      retakeBtn: $('retakeBtn'),
      toast: $('toast')
    };

    renderWelcomeMascots();

    var saved = loadSavedState();
    if (saved && Object.keys(saved.answers).length > 0) {
      els.resumeBtn.hidden = false;
      els.resumeBtn.addEventListener('click', function () {
        state.answers = saved.answers;
        state.currentIndex = Math.min(saved.currentIndex || 0, data.QUESTIONS.length - 1);
        startQuiz(true);
      });
    }

    els.startBtn.addEventListener('click', function () {
      startQuiz(false);
    });

    els.optionsGrid.addEventListener('click', function (e) {
      var btn = e.target.closest('.option-card');
      if (!btn) return;
      handleOptionSelect(btn.getAttribute('data-option-id'));
    });

    els.insightSections.addEventListener('change', function (e) {
      if (e.target && e.target.classList.contains('portfolio-cb')) {
        var label = e.target.closest('.portfolio-check-item');
        if (label) {
          label.classList.toggle('is-checked', e.target.checked);
        }
      }
    });

    els.prevBtn.addEventListener('click', goPrev);
    els.nextBtn.addEventListener('click', goNext);

    els.copyResultBtn.addEventListener('click', copyResultSummary);
    els.downloadCardBtn.addEventListener('click', downloadResultCard);
    els.retakeBtn.addEventListener('click', function () {
      startQuiz(false);
    });

    els.openBlueprintBtn.addEventListener('click', openBlueprintModal);
    els.openBlueprintFooterBtn.addEventListener('click', openBlueprintModal);
    els.closeBlueprintBtn.addEventListener('click', closeBlueprintModal);
    els.copyBlueprintBtn.addEventListener('click', copyQuestionsForForm);
    els.blueprintModal.addEventListener('click', function (e) {
      if (e.target === els.blueprintModal) closeBlueprintModal();
    });

    els.openGalleryBtn.addEventListener('click', openGalleryModal);
    els.openGalleryResultBtn.addEventListener('click', openGalleryModal);
    els.closeGalleryBtn.addEventListener('click', closeGalleryModal);
    els.galleryModal.addEventListener('click', function (e) {
      if (e.target === els.galleryModal) closeGalleryModal();
    });

    document.addEventListener('keydown', function (e) {
      if (!els.blueprintModal.hidden && e.key === 'Escape') {
        closeBlueprintModal();
        return;
      }
      if (!els.galleryModal.hidden && e.key === 'Escape') {
        closeGalleryModal();
        return;
      }
      if (state.screen !== 'quiz') return;

      if (e.key === 'Enter' && document.activeElement && !document.activeElement.classList.contains('option-card')) {
        if (!els.nextBtn.disabled) goNext();
      } else if (e.key === 'ArrowRight' && !els.nextBtn.disabled) {
        goNext();
      } else if (e.key === 'ArrowLeft' && !els.prevBtn.disabled) {
        goPrev();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
