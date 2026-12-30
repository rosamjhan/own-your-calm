/* 숨결 — 점수 계산과 추천 연결
 *
 * 문장은 여기에 없습니다(전부 locales/ko.js). 여기에는 숫자와 id 만 둡니다.
 * 가중치 표는 01-진단설계.md 의 점수표와 같은 값입니다. 한쪽을 고치면 다른 쪽도 고치세요.
 *
 * 다중 선택 문항(Q2·Q5·Q11·Q14)은 두 개까지 고를 수 있고, 고른 보기 하나마다
 * 표의 점수에 MULTI_WEIGHT(0.7)를 곱해 더합니다. 단일 문항은 1.0 그대로입니다.
 * 그래서 두 개를 골라도 점수가 두 배로 폭증하지 않습니다.
 */
window.SCORING = (function () {
  var ORDER = ["A", "B", "C", "D", "E"];

  /* 다중 선택 문항 id. 여기 없는 문항은 모두 단일 선택입니다(Q6 주의 방식 포함). */
  var MULTI_IDS = ["q2", "q5", "q11", "q14"];
  var MAX_PICK = 2;
  var MULTI_WEIGHT = 0.7;

  var PERSONA_KEY = {
    A: "p_night",
    B: "p_think",
    C: "p_body",
    D: "p_five",
    E: "p_heart"
  };

  /* 보기 id → 페르소나별 점수. 표에 없는 칸은 0점. */
  var WEIGHTS = {
    q1_1: { A: 3 },
    q1_2: { B: 3 },
    q1_3: { B: 1, D: 2 },
    q1_4: { C: 1, E: 2 },
    q1_5: { C: 3 },

    q2_1: { C: 3 },
    q2_2: { A: 1, C: 2 },
    q2_3: { B: 1, C: 2 },
    q2_4: { A: 1, B: 2 },
    q2_5: { B: 1, D: 1 },

    q3_1: { B: 1, D: 2 },
    q3_2: { B: 1, C: 1 },
    q3_3: { B: 1, E: 1 },
    q3_4: { A: 1, E: 2 },

    q4_1: { D: 3 },
    q4_2: { B: 1, C: 1, D: 1 },
    q4_3: { C: 2, E: 2 },
    q4_4: { A: 3 },

    q5_1: { B: 1, D: 2 },
    q5_2: { B: 1, D: 1 },
    q5_3: { C: 2, E: 1 },
    q5_4: { A: 3 },

    q6_1: { B: 3 },
    q6_2: { A: 2, C: 2 },
    q6_3: { E: 3 },
    q6_4: { A: 2, E: 1 },
    q6_5: { A: 1, C: 1, D: 1 },

    q7_1: { B: 1 },
    q7_2: { A: 1, E: 1 },
    q7_3: { A: 2, D: 1 },
    q7_4: { D: 1 },

    q8_1: { A: 2, B: 1 },
    q8_2: { B: 2, C: 1 },
    q8_3: { B: 2 },
    q8_4: { A: 1, C: 1, D: 1 },

    q9_1: { B: 2, D: 1 },
    q9_2: { C: 1, D: 1 },
    q9_3: { C: 3 },
    q9_4: { B: 1, D: 1 },
    q9_5: { E: 3 },

    q10_1: { B: 2 },
    q10_2: { A: 3 },
    q10_3: { C: 2, D: 2 },
    q10_4: { D: 2 },

    q11_1: { A: 3 },
    q11_2: { C: 3 },
    q11_3: { B: 3 },
    q11_4: { D: 1, E: 2 },
    q11_5: { E: 3 },

    q12_1: { B: 1, C: 1 },
    q12_2: { A: 1, C: 1 },
    q12_3: { A: 1, D: 1 },
    q12_4: { B: 1, E: 1 },

    q13_1: { A: 3 },
    q13_2: { A: 1, C: 2 },
    q13_3: { B: 3 },
    q13_4: { D: 1, E: 1 },

    q14_1: { B: 3 },
    q14_2: { C: 2, E: 1 },
    q14_3: { C: 1, E: 1 },
    q14_4: { E: 3 },
    q14_5: { D: 2 },

    q15_1: { D: 3 },
    q15_2: { C: 1, E: 2 },
    q15_3: { B: 1, D: 1 },
    q15_4: { A: 3 }
  };

  /* 페르소나별 추천 3개 (순서대로). 앞의 것이 1순위. */
  var RECS = {
    A: ["v_sleep_scan", "v_stone", "v_rest5"],
    B: ["v_mbsr", "v_belly", "v_rest5"],
    C: ["v_ebs", "v_walk_park", "v_belly"],
    D: ["v_five", "v_walk_doc", "v_belly"],
    E: ["v_metta_long", "v_metta_short", "v_five"]
  };

  /* 영상마다 붙는 자세 태그. 7일 계획과 추천 3개는 이 태그로 답한 자세(q10)에 맞는 영상만 씁니다.
   *   lie  = 누워서 하는 영상
   *   sit  = 앉아서 하는 영상
   *   walk = 걷기·산책 영상. 누워서·앉아서 답에는 절대 쓰지 않는다.
   *   any  = 자세와 무관
   * q10 답 → 자세: 앉아서(q10_1)=sit · 누워서(q10_2)=lie · 걸으면서(q10_3)=walk · 이동 중(q10_4)=walk
   */
  var POSTURE = {
    v_sleep_scan: "lie",
    v_stone: "lie",
    v_rest5: "any",
    v_mbsr: "sit",
    v_belly: "any",
    v_ebs: "any",       // 앉아서 하는 요가 뒤에 누워 보디스캔
    v_walk_park: "walk",
    v_metta_long: "sit",
    v_metta_short: "sit",
    v_five: "any",
    v_walk_doc: "walk"
  };

  var POSTURE_OF_ANSWER = { q10_1: "sit", q10_2: "lie", q10_3: "walk", q10_4: "walk" };

  /* 영상의 시작 지점과 총 길이. 링크 주소는 index.html 의 <a href> 에 그대로 적혀 있습니다. */
  var VIDEO_META = {
    v_sleep_scan: { start: "02:45", dur: "2:00:47" },
    v_stone: { start: "", dur: "24:29" },
    v_rest5: { start: "", dur: "8:03" },
    v_mbsr: { start: "", dur: "14:55" },
    v_belly: { start: "01:50", dur: "11:11" },
    v_ebs: { start: "", dur: "13:15" },
    v_walk_park: { start: "", dur: "10:30" },
    v_metta_long: { start: "", dur: "22:40" },
    v_metta_short: { start: "", dur: "9:11" },
    v_five: { start: "", dur: "6:08" },
    v_walk_doc: { start: "01:50", dur: "3:57" }
  };

  function round1(x) {
    return Math.round(x * 10) / 10;
  }

  function isMulti(q) {
    return !!q && MULTI_IDS.indexOf(q.id) >= 0;
  }

  /* 저장된 값 → 보기 id 배열.
   * 이전 버전은 문자열 하나("q1_4")만 저장했습니다. 다중 문항은 JSON 배열
   * ('["q2_1","q2_3"]')로 저장합니다. 둘 다, 그리고 쉼표로 이어진 옛 값도 읽습니다. */
  function toList(v) {
    if (v === null || v === undefined) return [];
    if (Object.prototype.toString.call(v) === "[object Array]") {
      return v.filter(function (x) { return !!x; });
    }
    if (typeof v !== "string") return [];
    var s = v.replace(/^\s+|\s+$/g, "");
    if (!s) return [];
    if (s.charAt(0) === "[") {
      try {
        var parsed = JSON.parse(s);
        if (Object.prototype.toString.call(parsed) === "[object Array]") {
          return parsed.filter(function (x) { return !!x; });
        }
      } catch (e) { /* 깨진 값은 아래에서 문자열 하나로 읽는다 */ }
    }
    if (s.indexOf(",") >= 0) {
      return s.split(",").map(function (x) {
        return x.replace(/^\s+|\s+$/g, "");
      }).filter(function (x) { return !!x; });
    }
    return [s];
  }

  function answered(q, answers) {
    return toList(answers ? answers[q.id] : null).length > 0;
  }

  /* 한 문항에서 실제로 계산에 쓰는 보기 id 목록(다중이면 최대 2개). */
  function picks(q, answers) {
    var list = toList(answers ? answers[q.id] : null);
    return list.slice(0, isMulti(q) ? MAX_PICK : 1);
  }

  /* 한 문항이 한 페르소나에 주는 점수(0.7 가중 포함). */
  function qScore(q, answers, p) {
    var factor = isMulti(q) ? MULTI_WEIGHT : 1;
    var sum = 0;
    picks(q, answers).forEach(function (oid) {
      sum += ((WEIGHTS[oid] || {})[p] || 0) * factor;
    });
    return round1(sum);
  }

  /* 각 페르소나가 받을 수 있는 최고점: 문항마다 그 페르소나의 최대 가중치를 골라 더한다.
   * 다중 문항은 두 개까지 고를 수 있으므로 큰 값 둘을 더하고 0.7을 곱한다. */
  function maxima(questions) {
    var max = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    questions.forEach(function (q) {
      var factor = isMulti(q) ? MULTI_WEIGHT : 1;
      ORDER.forEach(function (p) {
        var ws = q.options.map(function (o) {
          return (WEIGHTS[o.id] || {})[p] || 0;
        }).sort(function (x, y) { return y - x; });
        var take = ws.slice(0, isMulti(q) ? MAX_PICK : 1);
        var sum = 0;
        take.forEach(function (v) { sum += v; });
        max[p] = round1(max[p] + sum * factor);
      });
    });
    return max;
  }

  /* 1·2위 차이가 2점 이하일 때: Q1 → Q11 순으로 점수가 높은 쪽, 그래도 같으면 A→E 순. */
  function pickTie(answers, questions, a, b) {
    var qids = ["q1", "q11"];
    for (var i = 0; i < qids.length; i++) {
      var q = null;
      for (var j = 0; j < questions.length; j++) {
        if (questions[j].id === qids[i]) { q = questions[j]; break; }
      }
      if (!q) continue;
      var va = qScore(q, answers, a);
      var vb = qScore(q, answers, b);
      if (va !== vb) return va > vb ? a : b;
    }
    return ORDER.indexOf(a) < ORDER.indexOf(b) ? a : b;
  }

  function score(answers, questions) {
    var total = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    questions.forEach(function (q) {
      ORDER.forEach(function (p) {
        var v = qScore(q, answers, p);
        if (v) total[p] = round1(total[p] + v);
      });
    });

    var max = maxima(questions);
    var pct = {};
    ORDER.forEach(function (p) {
      pct[p] = max[p] ? Math.round((total[p] / max[p]) * 100) : 0;
    });

    var ranked = ORDER.slice().sort(function (x, y) {
      var d = round1(total[y] - total[x]);
      if (d) return d;
      return ORDER.indexOf(x) - ORDER.indexOf(y);
    });

    var gap = round1(total[ranked[0]] - total[ranked[1]]);
    var tie = gap <= 2;
    var winner = tie ? pickTie(answers, questions, ranked[0], ranked[1]) : ranked[0];

    if (winner !== ranked[0]) {
      ranked = [winner].concat(
        ranked.filter(function (p) {
          return p !== winner;
        })
      );
    }

    return {
      total: total,
      pct: pct,
      max: max,
      order: ranked,
      winner: winner,
      second: ranked[1],
      tie: tie,
      gap: gap
    };
  }

  function personaKey(p) {
    return PERSONA_KEY[p];
  }

  function recs(p) {
    return RECS[p] || [];
  }

  function videoMeta(key) {
    return VIDEO_META[key] || { start: "", dur: "" };
  }

  /* ── 자세(q10) 필터 ───────────────────────────── */
  function postureOf(video) {
    return POSTURE[video] || "any";
  }

  /* q10 저장값("q10_2" 또는 배열) → lie · sit · walk. 답이 없으면 null(필터 없음). */
  function postureMode(answerOfQ10) {
    var list = toList(answerOfQ10);
    return list.length ? (POSTURE_OF_ANSWER[list[0]] || null) : null;
  }

  /* 걷기 영상은 '걸으면서·이동 중'에서만 쓴다. 누워서·앉아서에서는 쓰지 않는다. */
  function fitsPosture(video, mode) {
    if (!mode || mode === "walk") return true;
    return postureOf(video) !== "walk";
  }

  /* 대체 영상 목록(fill)에서 아직 안 쓴 것 하나. fill 은 영상 키 배열입니다. */
  function takeFill(keys, mode, used) {
    for (var i = 0; i < (keys || []).length; i++) {
      var key = keys[i];
      if (used[key] || !fitsPosture(key, mode)) continue;
      used[key] = true;
      return { video: key, why: "" };
    }
    return null;
  }

  /* 7일 계획을 자세에 맞게 고른다.
   * mode=walk 이면 planData.walk(일차 번호 → 그날 영상)을 planData.days 위에 덮어 걷기 영상을 넣고,
   * 그 밖의 자세에서는 planData.days 에서 걷기 영상을 거른다. 거른 날은 planData.fill 로 채운다.
   * 하루의 why 가 비어 있으면 화면이 T.videos[영상].why 로 채웁니다. */
  function planFor(planData, mode) {
    if (!planData || !planData.days) return [];
    var src = planData.days.map(function (d) { return d; });
    if (mode === "walk" && planData.walk) {
      Object.keys(planData.walk).forEach(function (k) {
        var i = parseInt(k, 10) - 1;
        if (i >= 0 && i < src.length) src[i] = planData.walk[k];
      });
    }
    var used = {};
    src.forEach(function (d) { if (d) used[d.video] = true; });
    var out = [];
    src.forEach(function (d) {
      if (!d) return;
      if (fitsPosture(d.video, mode)) { out.push(d); return; }
      var rep = takeFill(planData.fill, mode, used);
      if (rep) out.push(rep);
    });
    return out.slice(0, 7);
  }

  /* 자세에 맞지 않는 추천(걷기 영상)은 그 페르소나의 대체 영상으로 바꾼다. */
  var REC_ALT = {
    A: [],
    B: [],
    C: ["v_rest5", "v_belly"],
    D: ["v_rest5", "v_belly"],
    E: []
  };

  function recsFor(p, mode) {
    var list = recs(p).slice();
    if (!mode || mode === "walk") return list;
    var alts = (REC_ALT[p] || []).slice();
    var out = [];
    list.forEach(function (vk) {
      if (fitsPosture(vk, mode)) { out.push(vk); return; }
      while (alts.length) {
        var alt = alts.shift();
        if (out.indexOf(alt) >= 0 || !fitsPosture(alt, mode)) continue;
        out.push(alt);
        return;
      }
    });
    return out;
  }

  return {
    ORDER: ORDER,
    MULTI_IDS: MULTI_IDS,
    MAX_PICK: MAX_PICK,
    MULTI_WEIGHT: MULTI_WEIGHT,
    WEIGHTS: WEIGHTS,
    RECS: RECS,
    POSTURE: POSTURE,
    POSTURE_OF_ANSWER: POSTURE_OF_ANSWER,
    isMulti: isMulti,
    toList: toList,
    answered: answered,
    picks: picks,
    qScore: qScore,
    score: score,
    maxima: maxima,
    personaKey: personaKey,
    recs: recs,
    recsFor: recsFor,
    postureOf: postureOf,
    postureMode: postureMode,
    fitsPosture: fitsPosture,
    planFor: planFor,
    videoMeta: videoMeta
  };
})();
