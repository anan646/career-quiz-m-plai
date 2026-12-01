(function (global) {
  'use strict';

  const RIASEC_ORDER = ['R', 'I', 'A', 'S', 'E', 'C'];
  const TIE_BREAK_PRIORITY = ['I', 'A', 'S', 'E', 'C', 'R'];

  function computeMaxPossible(questions) {
    const maxMap = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

    questions.forEach(function (q) {
      if (!q.options || q.metaKey) return;

      if (q.type === 'multi') {
        const limit = q.maxSelect || 1;
        RIASEC_ORDER.forEach(function (dim) {
          const vals = q.options
            .map(function (opt) { return (opt.scores && opt.scores[dim]) || 0; })
            .sort(function (a, b) { return b - a; })
            .slice(0, limit);
          maxMap[dim] += vals.reduce(function (sum, v) { return sum + v; }, 0);
        });
      } else {
        RIASEC_ORDER.forEach(function (dim) {
          let best = 0;
          q.options.forEach(function (opt) {
            const val = (opt.scores && opt.scores[dim]) || 0;
            if (val > best) best = val;
          });
          maxMap[dim] += best;
        });
      }
    });

    return maxMap;
  }

  function getCanonicalPairKey(dimA, dimB) {
    const idxA = RIASEC_ORDER.indexOf(dimA);
    const idxB = RIASEC_ORDER.indexOf(dimB);
    return idxA <= idxB ? dimA + dimB : dimB + dimA;
  }

  function evaluateAnswers(answers, data) {
    const questions = data.QUESTIONS;
    const dimensions = data.DIMENSIONS;
    const pairProfiles = data.PAIR_PROFILES;

    const rawScores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    const primaryHits = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    const maxPossible = computeMaxPossible(questions);

    const meta = {
      studyTrack: 'sci_math',
      focusGoal: 'faculties'
    };
    const coreValues = [];

    questions.forEach(function (q) {
      const answer = answers[q.id];
      if (!answer) return;

      if (q.metaKey) {
        meta[q.metaKey] = answer;
        return;
      }

      const selectedIds = Array.isArray(answer) ? answer : [answer];
      selectedIds.forEach(function (optId) {
        const opt = q.options.find(function (o) { return o.id === optId; });
        if (!opt) return;

        if (opt.valueLabel) {
          coreValues.push(opt.valueLabel);
        }

        if (opt.scores) {
          let topOptScore = 0;
          RIASEC_ORDER.forEach(function (dim) {
            const pts = opt.scores[dim] || 0;
            rawScores[dim] += pts;
            if (pts > topOptScore) topOptScore = pts;
          });
          if (topOptScore > 0) {
            RIASEC_ORDER.forEach(function (dim) {
              if ((opt.scores[dim] || 0) === topOptScore) {
                primaryHits[dim] += 1;
              }
            });
          }
        }
      });
    });

    const ranked = RIASEC_ORDER.map(function (dim) {
      const maxVal = maxPossible[dim] || 1;
      const percent = Math.round((rawScores[dim] / maxVal) * 100);
      return {
        code: dim,
        raw: rawScores[dim],
        maxPossible: maxVal,
        percent: percent,
        primaryHits: primaryHits[dim],
        meta: dimensions[dim]
      };
    }).sort(function (a, b) {
      if (b.percent !== a.percent) return b.percent - a.percent;
      if (b.raw !== a.raw) return b.raw - a.raw;
      if (b.primaryHits !== a.primaryHits) return b.primaryHits - a.primaryHits;
      return TIE_BREAK_PRIORITY.indexOf(a.code) - TIE_BREAK_PRIORITY.indexOf(b.code);
    });

    const primary = ranked[0];
    const secondary = ranked[1];
    const canonicalKey = getCanonicalPairKey(primary.code, secondary.code);
    const pairProfile = pairProfiles[canonicalKey];

    const gap = primary.percent - secondary.percent;
    const balanceStyle = gap >= 22
      ? {
          type: 'specialist',
          label: 'สายเด่นเฉพาะทาง (Specialist)',
          description: 'คุณมีความชอบในด้าน ' + primary.meta.nameTh + ' (' + primary.code + ') ชัดเจนมาก โดยมี ' + secondary.meta.nameTh + ' (' + secondary.code + ') เป็นตัวเสริม'
        }
      : {
          type: 'hybrid',
          label: 'สายผสานจุดแข็ง (Hybrid)',
          description: 'คุณมีคะแนนด้าน ' + primary.meta.nameTh + ' (' + primary.code + ') และ ' + secondary.meta.nameTh + ' (' + secondary.code + ') ใกล้เคียงกัน จึงเหมาะกับอาชีพลูกผสมที่ต้องใช้ทั้ง 2 ทักษะร่วมกัน'
        };

    return {
      topCode: primary.code + secondary.code,
      canonicalKey: canonicalKey,
      primary: primary,
      secondary: secondary,
      ranked: ranked,
      pairProfile: pairProfile,
      balanceStyle: balanceStyle,
      coreValues: coreValues,
      meta: meta
    };
  }

  function formatSummaryText(result, data) {
    const track = data.STUDY_TRACKS[result.meta.studyTrack];
    const lines = [
      '=== ผลลัพธ์ค้นหาตัวตนและอาชีพ (ม.ปลาย) ===',
      'รหัสบุคลิกภาพ RIASEC: ' + result.topCode + ' — ' + result.pairProfile.archetype + ' (' + result.pairProfile.archetypeEn + ')',
      'สรุปตัวตน: ' + result.pairProfile.tagline,
      'รูปแบบจุดแข็ง: ' + result.balanceStyle.label,
      'สายการเรียนปัจจุบัน: ' + (track ? track.label : '-'),
      result.coreValues.length ? 'คุณค่าที่ให้ความสำคัญ: ' + result.coreValues.join(', ') : '',
      '',
      'คะแนน 6 ด้าน (RIASEC):',
      result.ranked.map(function (d) {
        return '- ' + d.code + ' (' + d.meta.nameTh + '): ' + d.percent + '%';
      }).join('\n'),
      '',
      'คณะ / สาขาแนะนำ:',
      result.pairProfile.faculties.map(function (f) {
        return '- ' + f.name + ' (' + f.note + ')';
      }).join('\n'),
      '',
      'อาชีพสายหลัก: ' + result.pairProfile.classicCareers.join(', '),
      'อาชีพยุคใหม่: ' + result.pairProfile.modernCareers.join(', '),
      '',
      'ไอเดียเก็บ Portfolio ที่เริ่มได้ทันที:',
      result.pairProfile.portfolioIdeas.map(function (p, i) {
        return (i + 1) + '. ' + p;
      }).join('\n')
    ];

    return lines.filter(function (l) { return l !== undefined; }).join('\n');
  }

  global.CareerQuizScoring = {
    RIASEC_ORDER: RIASEC_ORDER,
    computeMaxPossible: computeMaxPossible,
    evaluateAnswers: evaluateAnswers,
    formatSummaryText: formatSummaryText
  };
})(typeof window !== 'undefined' ? window : globalThis);
