/**
 * 엔트리 비공식 커스텀 블록 모음
 * 잡다하지만 실용적인 유틸리티 블록들
 * 
 * 사용법: Entry.loadCustomBlock(EntryCustomBlocks) 또는
 *        엔트리 개발 환경에서 직접 로드
 */

(function (Entry) {
  "use strict";

  var EntryCustomBlocks = {};

  // ─────────────────────────────────────────
  // 블록 카테고리 정의
  // ─────────────────────────────────────────
  EntryCustomBlocks.id = "custom_utils";
  EntryCustomBlocks.name = "잡다한 유틸리티";
  EntryCustomBlocks.color = "#7B5EA7";
  EntryCustomBlocks.menuIcon = "🛠️";

  EntryCustomBlocks.blocks = {

    // ══════════════════════════════════════
    // 📐 수학 / 계산 블록
    // ══════════════════════════════════════

    /**
     * [블록] 범위 안의 랜덤 소수점 숫자
     * 사용예: 0 ~ 1 사이 랜덤 소수 → 0.573...
     */
    random_float: {
      color: "#7B5EA7",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Indicator", img: "block_icon/math.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [
          { type: "number", params: ["0"] },
          { type: "number", params: ["1"] },
          null,
        ],
        type: "random_float",
      },
      paramsKeyMap: { MIN: 0, MAX: 1 },
      class: "custom_math",
      isNotFor: [],
      func: function (sprite, script) {
        var min = parseFloat(script.getNumberValue("MIN"));
        var max = parseFloat(script.getNumberValue("MAX"));
        return Math.random() * (max - min) + min;
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 숫자를 소수점 N자리로 반올림
     */
    round_to: {
      color: "#7B5EA7",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Indicator", img: "block_icon/math.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [
          { type: "number", params: ["3.14159"] },
          { type: "number", params: ["2"] },
          null,
        ],
        type: "round_to",
      },
      paramsKeyMap: { VALUE: 0, DIGITS: 1 },
      class: "custom_math",
      isNotFor: [],
      func: function (sprite, script) {
        var value = parseFloat(script.getNumberValue("VALUE"));
        var digits = parseInt(script.getNumberValue("DIGITS"));
        return parseFloat(value.toFixed(digits));
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 숫자가 범위 안에 있는지 확인 (min 이상 max 이하)
     */
    is_between: {
      color: "#7B5EA7",
      skeleton: "basic_boolean_field",
      statements: [],
      params: [
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Indicator", img: "block_icon/math.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [
          { type: "number", params: ["5"] },
          { type: "number", params: ["1"] },
          { type: "number", params: ["10"] },
          null,
        ],
        type: "is_between",
      },
      paramsKeyMap: { VALUE: 0, MIN: 1, MAX: 2 },
      class: "custom_math",
      isNotFor: [],
      func: function (sprite, script) {
        var v = parseFloat(script.getNumberValue("VALUE"));
        var min = parseFloat(script.getNumberValue("MIN"));
        var max = parseFloat(script.getNumberValue("MAX"));
        return v >= min && v <= max;
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 클램프 - 숫자를 min~max 범위로 제한
     */
    clamp: {
      color: "#7B5EA7",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Indicator", img: "block_icon/math.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [
          { type: "number", params: ["15"] },
          { type: "number", params: ["0"] },
          { type: "number", params: ["10"] },
          null,
        ],
        type: "clamp",
      },
      paramsKeyMap: { VALUE: 0, MIN: 1, MAX: 2 },
      class: "custom_math",
      isNotFor: [],
      func: function (sprite, script) {
        var v = parseFloat(script.getNumberValue("VALUE"));
        var min = parseFloat(script.getNumberValue("MIN"));
        var max = parseFloat(script.getNumberValue("MAX"));
        return Math.min(Math.max(v, min), max);
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 선형 보간 (Lerp) - A에서 B 방향으로 t 비율만큼
     */
    lerp: {
      color: "#7B5EA7",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Indicator", img: "block_icon/math.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [
          { type: "number", params: ["0"] },
          { type: "number", params: ["100"] },
          { type: "number", params: ["0.5"] },
          null,
        ],
        type: "lerp",
      },
      paramsKeyMap: { A: 0, B: 1, T: 2 },
      class: "custom_math",
      isNotFor: [],
      func: function (sprite, script) {
        var a = parseFloat(script.getNumberValue("A"));
        var b = parseFloat(script.getNumberValue("B"));
        var t = parseFloat(script.getNumberValue("T"));
        return a + (b - a) * t;
      },
      syntax: { js: [], py: [] },
    },

    // ══════════════════════════════════════
    // 📝 텍스트 / 문자열 블록
    // ══════════════════════════════════════

    /**
     * [블록] 문자열 반복
     */
    repeat_string: {
      color: "#5CB8B2",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Block", accept: "string" },
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Indicator", img: "block_icon/text.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [
          { type: "text", params: ["안녕"] },
          { type: "number", params: ["3"] },
          null,
        ],
        type: "repeat_string",
      },
      paramsKeyMap: { STR: 0, COUNT: 1 },
      class: "custom_text",
      isNotFor: [],
      func: function (sprite, script) {
        var str = script.getStringValue("STR");
        var count = parseInt(script.getNumberValue("COUNT"));
        return str.repeat(Math.max(0, count));
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 문자열에서 특정 문자 개수 세기
     */
    count_char: {
      color: "#5CB8B2",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Block", accept: "string" },
        { type: "Block", accept: "string" },
        { type: "Indicator", img: "block_icon/text.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [
          { type: "text", params: ["바나나"] },
          { type: "text", params: ["나"] },
          null,
        ],
        type: "count_char",
      },
      paramsKeyMap: { STR: 0, CHAR: 1 },
      class: "custom_text",
      isNotFor: [],
      func: function (sprite, script) {
        var str = script.getStringValue("STR");
        var ch = script.getStringValue("CHAR");
        if (!ch) return 0;
        return str.split(ch).length - 1;
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 문자열 뒤집기
     */
    reverse_string: {
      color: "#5CB8B2",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Block", accept: "string" },
        { type: "Indicator", img: "block_icon/text.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [{ type: "text", params: ["엔트리"] }, null],
        type: "reverse_string",
      },
      paramsKeyMap: { STR: 0 },
      class: "custom_text",
      isNotFor: [],
      func: function (sprite, script) {
        var str = script.getStringValue("STR");
        return str.split("").reverse().join("");
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 숫자를 천 단위 쉼표 포맷으로 변환 (예: 1234567 → "1,234,567")
     */
    format_number: {
      color: "#5CB8B2",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Indicator", img: "block_icon/text.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [{ type: "number", params: ["1234567"] }, null],
        type: "format_number",
      },
      paramsKeyMap: { NUM: 0 },
      class: "custom_text",
      isNotFor: [],
      func: function (sprite, script) {
        var num = script.getNumberValue("NUM");
        return Number(num).toLocaleString("ko-KR");
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 문자열이 특정 문자로 시작하는지 확인
     */
    starts_with: {
      color: "#5CB8B2",
      skeleton: "basic_boolean_field",
      statements: [],
      params: [
        { type: "Block", accept: "string" },
        { type: "Block", accept: "string" },
        { type: "Indicator", img: "block_icon/text.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [
          { type: "text", params: ["엔트리 짱"] },
          { type: "text", params: ["엔트리"] },
          null,
        ],
        type: "starts_with",
      },
      paramsKeyMap: { STR: 0, PREFIX: 1 },
      class: "custom_text",
      isNotFor: [],
      func: function (sprite, script) {
        var str = script.getStringValue("STR");
        var prefix = script.getStringValue("PREFIX");
        return str.startsWith(prefix);
      },
      syntax: { js: [], py: [] },
    },

    // ══════════════════════════════════════
    // ⏰ 시간 / 날짜 블록
    // ══════════════════════════════════════

    /**
     * [블록] 현재 요일 가져오기 (월/화/수/목/금/토/일)
     */
    get_weekday: {
      color: "#E67E22",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Indicator", img: "block_icon/time.svg", size: 11 },
      ],
      events: {},
      def: { params: [null], type: "get_weekday" },
      paramsKeyMap: {},
      class: "custom_time",
      isNotFor: [],
      func: function (sprite, script) {
        var days = ["일", "월", "화", "수", "목", "금", "토"];
        return days[new Date().getDay()];
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 오늘 날짜를 YYYY-MM-DD 형식으로 반환
     */
    get_today: {
      color: "#E67E22",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Indicator", img: "block_icon/time.svg", size: 11 },
      ],
      events: {},
      def: { params: [null], type: "get_today" },
      paramsKeyMap: {},
      class: "custom_time",
      isNotFor: [],
      func: function (sprite, script) {
        var d = new Date();
        var yyyy = d.getFullYear();
        var mm = String(d.getMonth() + 1).padStart(2, "0");
        var dd = String(d.getDate()).padStart(2, "0");
        return yyyy + "-" + mm + "-" + dd;
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 현재 시각을 HH:MM:SS 형식으로 반환
     */
    get_time_string: {
      color: "#E67E22",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Indicator", img: "block_icon/time.svg", size: 11 },
      ],
      events: {},
      def: { params: [null], type: "get_time_string" },
      paramsKeyMap: {},
      class: "custom_time",
      isNotFor: [],
      func: function (sprite, script) {
        var d = new Date();
        var hh = String(d.getHours()).padStart(2, "0");
        var mm = String(d.getMinutes()).padStart(2, "0");
        var ss = String(d.getSeconds()).padStart(2, "0");
        return hh + ":" + mm + ":" + ss;
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 지금이 오전인지 오후인지 반환
     */
    am_or_pm: {
      color: "#E67E22",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Indicator", img: "block_icon/time.svg", size: 11 },
      ],
      events: {},
      def: { params: [null], type: "am_or_pm" },
      paramsKeyMap: {},
      class: "custom_time",
      isNotFor: [],
      func: function (sprite, script) {
        return new Date().getHours() < 12 ? "오전" : "오후";
      },
      syntax: { js: [], py: [] },
    },

    // ══════════════════════════════════════
    // 🎨 색상 블록
    // ══════════════════════════════════════

    /**
     * [블록] RGB 값을 HEX 색상 문자열로 변환
     */
    rgb_to_hex: {
      color: "#E74C3C",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Indicator", img: "block_icon/paint.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [
          { type: "number", params: ["255"] },
          { type: "number", params: ["128"] },
          { type: "number", params: ["0"] },
          null,
        ],
        type: "rgb_to_hex",
      },
      paramsKeyMap: { R: 0, G: 1, B: 2 },
      class: "custom_color",
      isNotFor: [],
      func: function (sprite, script) {
        var r = Math.min(255, Math.max(0, parseInt(script.getNumberValue("R"))));
        var g = Math.min(255, Math.max(0, parseInt(script.getNumberValue("G"))));
        var b = Math.min(255, Math.max(0, parseInt(script.getNumberValue("B"))));
        return (
          "#" +
          r.toString(16).padStart(2, "0") +
          g.toString(16).padStart(2, "0") +
          b.toString(16).padStart(2, "0")
        );
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 랜덤 HEX 색상 생성
     */
    random_color: {
      color: "#E74C3C",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Indicator", img: "block_icon/paint.svg", size: 11 },
      ],
      events: {},
      def: { params: [null], type: "random_color" },
      paramsKeyMap: {},
      class: "custom_color",
      isNotFor: [],
      func: function (sprite, script) {
        return "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
      },
      syntax: { js: [], py: [] },
    },

    // ══════════════════════════════════════
    // 🔧 기타 유틸리티 블록
    // ══════════════════════════════════════

    /**
     * [블록] 콘솔에 로그 출력 (디버깅용)
     */
    console_log: {
      color: "#95A5A6",
      skeleton: "basic",
      statements: [],
      params: [
        { type: "Block", accept: "string" },
        { type: "Indicator", img: "block_icon/etc.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [{ type: "text", params: ["디버그 메시지"] }, null],
        type: "console_log",
      },
      paramsKeyMap: { MSG: 0 },
      class: "custom_util",
      isNotFor: [],
      func: function (sprite, script) {
        console.log("[엔트리 디버그]", script.getStringValue("MSG"));
        return script.callNextBlock(script);
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 두 값 중 큰 값 반환
     */
    max_of: {
      color: "#95A5A6",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Indicator", img: "block_icon/etc.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [
          { type: "number", params: ["3"] },
          { type: "number", params: ["7"] },
          null,
        ],
        type: "max_of",
      },
      paramsKeyMap: { A: 0, B: 1 },
      class: "custom_util",
      isNotFor: [],
      func: function (sprite, script) {
        return Math.max(
          parseFloat(script.getNumberValue("A")),
          parseFloat(script.getNumberValue("B"))
        );
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 두 값 중 작은 값 반환
     */
    min_of: {
      color: "#95A5A6",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Indicator", img: "block_icon/etc.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [
          { type: "number", params: ["3"] },
          { type: "number", params: ["7"] },
          null,
        ],
        type: "min_of",
      },
      paramsKeyMap: { A: 0, B: 1 },
      class: "custom_util",
      isNotFor: [],
      func: function (sprite, script) {
        return Math.min(
          parseFloat(script.getNumberValue("A")),
          parseFloat(script.getNumberValue("B"))
        );
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 값이 홀수인지 확인
     */
    is_odd: {
      color: "#95A5A6",
      skeleton: "basic_boolean_field",
      statements: [],
      params: [
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Indicator", img: "block_icon/etc.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [{ type: "number", params: ["3"] }, null],
        type: "is_odd",
      },
      paramsKeyMap: { NUM: 0 },
      class: "custom_util",
      isNotFor: [],
      func: function (sprite, script) {
        return parseInt(script.getNumberValue("NUM")) % 2 !== 0;
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 값이 짝수인지 확인
     */
    is_even: {
      color: "#95A5A6",
      skeleton: "basic_boolean_field",
      statements: [],
      params: [
        { type: "Block", accept: "string", defaultType: "number" },
        { type: "Indicator", img: "block_icon/etc.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [{ type: "number", params: ["4"] }, null],
        type: "is_even",
      },
      paramsKeyMap: { NUM: 0 },
      class: "custom_util",
      isNotFor: [],
      func: function (sprite, script) {
        return parseInt(script.getNumberValue("NUM")) % 2 === 0;
      },
      syntax: { js: [], py: [] },
    },

    /**
     * [블록] 섭씨 ↔ 화씨 변환
     * 방향: "섭씨→화씨" 또는 "화씨→섭씨"
     */
    convert_temp: {
      color: "#95A5A6",
      skeleton: "basic_string_field",
      statements: [],
      params: [
        { type: "Block", accept: "string", defaultType: "number" },
        {
          type: "Dropdown",
          options: [
            ["섭씨 → 화씨", "c2f"],
            ["화씨 → 섭씨", "f2c"],
          ],
          value: "c2f",
          fontSize: 11,
          bgColor: "#95A5A6",
          arrowColor: "#7F8C8D",
        },
        { type: "Indicator", img: "block_icon/etc.svg", size: 11 },
      ],
      events: {},
      def: {
        params: [
          { type: "number", params: ["100"] },
          "c2f",
          null,
        ],
        type: "convert_temp",
      },
      paramsKeyMap: { TEMP: 0, DIR: 1 },
      class: "custom_util",
      isNotFor: [],
      func: function (sprite, script) {
        var temp = parseFloat(script.getNumberValue("TEMP"));
        var dir = script.getField("DIR", script);
        if (dir === "c2f") {
          return parseFloat((temp * 9 / 5 + 32).toFixed(2));
        } else {
          return parseFloat(((temp - 32) * 5 / 9).toFixed(2));
        }
      },
      syntax: { js: [], py: [] },
    },
  };

  // ─────────────────────────────────────────
  // 블록 라벨 정의 (한국어)
  // ─────────────────────────────────────────
  EntryCustomBlocks.getBlocks = function () {
    return {
      // 수학 블록
      random_float: {
        template: "%1 ~ %2 사이 랜덤 소수 %3",
      },
      round_to: {
        template: "%1 을(를) 소수점 %2 자리로 반올림 %3",
      },
      is_between: {
        template: "%1 이(가) %2 이상 %3 이하인가? %4",
      },
      clamp: {
        template: "%1 을(를) %2 ~ %3 범위로 제한 %4",
      },
      lerp: {
        template: "%1 에서 %2 까지 %3 비율로 보간 %4",
      },
      // 텍스트 블록
      repeat_string: {
        template: "%1 을(를) %2 번 반복 %3",
      },
      count_char: {
        template: "%1 에서 %2 의 개수 %3",
      },
      reverse_string: {
        template: "%1 뒤집기 %2",
      },
      format_number: {
        template: "%1 천 단위 쉼표 표시 %2",
      },
      starts_with: {
        template: "%1 이(가) %2 로 시작하는가? %3",
      },
      // 시간 블록
      get_weekday: {
        template: "오늘 요일 %1",
      },
      get_today: {
        template: "오늘 날짜 (YYYY-MM-DD) %1",
      },
      get_time_string: {
        template: "현재 시각 (HH:MM:SS) %1",
      },
      am_or_pm: {
        template: "오전 또는 오후 %1",
      },
      // 색상 블록
      rgb_to_hex: {
        template: "R: %1 G: %2 B: %3 HEX 변환 %4",
      },
      random_color: {
        template: "랜덤 색상 HEX %1",
      },
      // 유틸리티 블록
      console_log: {
        template: "콘솔에 %1 출력 %2",
      },
      max_of: {
        template: "%1 과(와) %2 중 큰 값 %3",
      },
      min_of: {
        template: "%1 과(와) %2 중 작은 값 %3",
      },
      is_odd: {
        template: "%1 은(는) 홀수인가? %2",
      },
      is_even: {
        template: "%1 은(는) 짝수인가? %2",
      },
      convert_temp: {
        template: "%1 도 %2 %3",
      },
    };
  };

  // ─────────────────────────────────────────
  // 엔트리에 등록
  // ─────────────────────────────────────────
  if (typeof Entry !== "undefined" && Entry.defaultBlocksList) {
    Entry.defaultBlocksList.push(EntryCustomBlocks);
  }

  if (typeof module !== "undefined") {
    module.exports = EntryCustomBlocks;
  } else {
    window.EntryCustomBlocks = EntryCustomBlocks;
  }
})(typeof Entry !== "undefined" ? Entry : {});
