(function(Scratch) {
  'use strict';

  class ChinesePoeticOperation {
    constructor() {
      this._prevShanByScope = new Map();
    }

    getInfo() {
      return {
        id: "chinesepoeticextension",
        name: "Chinese Poetic Extension",
        color1: "#FF4C00",
        color2: "#C32136",
        color3: "#C32136",
        menuIconURI: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20150%20150%22%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%2275%22%20r%3D%2271.5%22%20fill%3D%22%23F64700%22%20stroke%3D%22%23240400%22%20stroke-width%3D%227%22%2F%3E%3Crect%20x%3D%2233.5%22%20y%3D%2233.5%22%20width%3D%2283%22%20height%3D%2283%22%20rx%3D%2216%22%20fill%3D%22none%22%20stroke%3D%22%23FFFFFF%22%20stroke-width%3D%227%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23FFFFFF%22%20stroke-width%3D%227%22%20stroke-linecap%3D%22round%22%3E%3Cline%20x1%3D%2252%22%20y1%3D%2250%22%20x2%3D%2252%22%20y2%3D%2271%22%2F%3E%3Cline%20x1%3D%2275%22%20y1%3D%2249%22%20x2%3D%2275%22%20y2%3D%2272%22%2F%3E%3Cline%20x1%3D%2263.5%22%20y1%3D%2260.5%22%20x2%3D%2286.5%22%20y2%3D%2260.5%22%2F%3E%3Cline%20x1%3D%2298%22%20y1%3D%2250%22%20x2%3D%2298%22%20y2%3D%2271%22%2F%3E%3Cpath%20d%3D%22M%2048%2086%20Q%2075%2075%20102%2086%22%2F%3E%3Cpath%20d%3D%22M%2048%20100%20Q%2061.5%2092%2075%20100%20T%20102%20100%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        blockIconURI: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Crect%20x%3D%2210%22%20y%3D%2210%22%20width%3D%2280%22%20height%3D%2280%22%20rx%3D%2214%22%20fill%3D%22none%22%20stroke%3D%22%23FFFFFF%22%20stroke-width%3D%227%22%2F%3E%3Cg%20stroke%3D%22%23FFFFFF%22%20stroke-width%3D%226.5%22%20stroke-linecap%3D%22round%22%3E%3Cline%20x1%3D%2228%22%20y1%3D%2226%22%20x2%3D%2228%22%20y2%3D%2246%22%2F%3E%3Cline%20x1%3D%2250%22%20y1%3D%2225%22%20x2%3D%2250%22%20y2%3D%2247%22%2F%3E%3Cline%20x1%3D%2239%22%20y1%3D%2236%22%20x2%3D%2261%22%20y2%3D%2236%22%2F%3E%3Cline%20x1%3D%2272%22%20y1%3D%2226%22%20x2%3D%2272%22%20y2%3D%2246%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23FFFFFF%22%20stroke-width%3D%226.5%22%20stroke-linecap%3D%22round%22%3E%3Cpath%20d%3D%22M%2024%2062%20Q%2050%2048%2076%2062%22%2F%3E%3Cpath%20d%3D%22M%2024%2076%20Q%2037%2069%2050%2076%20T%2076%2076%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
        blocks: [
          {
            opcode: 'Block_1',
            blockType: Scratch.BlockType.REPORTER,
            text: '[HHL1] 送 [MHR1] 之 [GL1]',
            arguments: {
              HHL1: { type: Scratch.ArgumentType.STRING, defaultValue: '黄鹤楼' },
              MHR1: { type: Scratch.ArgumentType.STRING, defaultValue: '孟浩然' },
              GL1: { type: Scratch.ArgumentType.STRING, defaultValue: '广陵' }
            }
          },
          {
            opcode: 'Block_2',
            blockType: Scratch.BlockType.REPORTER,
            text: '[LT2_1] 只 [HL1] 鸣翠 [LIU1] , [Y1_2] 行白鹭 [SKY]',
            arguments: {
              LT2_1: { type: Scratch.ArgumentType.STRING, defaultValue: '2' },
              HL1: { type: Scratch.ArgumentType.STRING, defaultValue: '黄鹂' },
              LIU1: { type: Scratch.ArgumentType.STRING, defaultValue: '柳' },
              Y1_2: { type: Scratch.ArgumentType.STRING, defaultValue: '1' },
              SKY: { type: Scratch.ArgumentType.STRING, menu: 'skyMenu', defaultValue: '1' }
            }
          },
          {
            opcode: 'Block_3',
            blockType: Scratch.BlockType.REPORTER,
            text: '子子孙孙无穷匮也'
          },
          {
            opcode: 'Block_4',
            blockType: Scratch.BlockType.REPORTER,
            text: '[Y1] 去 [E2S3] 里, 烟村 [S4W5] 家. 亭台 [SIXSEVEN] 座, [B8J9S10] 枝花.',
            arguments: {
              Y1: { type: Scratch.ArgumentType.STRING, defaultValue: '1' },
              E2S3: { type: Scratch.ArgumentType.STRING, defaultValue: '23' },
              S4W5: { type: Scratch.ArgumentType.STRING, defaultValue: '45' },
              SIXSEVEN: { type: Scratch.ArgumentType.STRING, defaultValue: '67' },
              B8J9S10: { type: Scratch.ArgumentType.STRING, defaultValue: '8910' }
            }
          },
          {
            opcode: 'Block_5',
            blockType: Scratch.BlockType.REPORTER,
            text: '[J9_1] 月 [J9_2] 日忆 [ShD_1] 兄弟',
            arguments: {
              J9_1: { type: Scratch.ArgumentType.STRING, defaultValue: '9' },
              J9_2: { type: Scratch.ArgumentType.STRING, defaultValue: '9' },
              ShD_1: { type: Scratch.ArgumentType.STRING, defaultValue: '山东' }
            }
          },
          {
            opcode: 'Block_6',
            blockType: Scratch.BlockType.REPORTER,
            text: '朝辞白帝彩云间, [THOUSAND] 里江陵 [Y1_1] 日还. ',
            arguments: {
              THOUSAND: { type: Scratch.ArgumentType.STRING, defaultValue: '1000' },
              Y1_1: { type: Scratch.ArgumentType.STRING, defaultValue: '1' }
            }
          },
          {
            opcode: 'Block_7',
            blockType: Scratch.BlockType.REPORTER,
            text: '飞流直下 [S3_1] 千尺，疑是银河落 [J9_1] 天',
            arguments: {
              S3_1: { type: Scratch.ArgumentType.STRING, defaultValue: '3000' },
              J9_1: { type: Scratch.ArgumentType.STRING, defaultValue: '9' }
            }
          },
          {
            opcode: 'Block_8',
            blockType: Scratch.BlockType.BOOLEAN,
            text: '[Color1] 须逊 [Color2] 一份 [B8M1]?',
            arguments: {
              Color1: { type: Scratch.ArgumentType.COLOR, defaultValue: '#ff0000' },
              Color2: { type: Scratch.ArgumentType.COLOR, defaultValue: '#ff0000' },
              B8M1: { type: Scratch.ArgumentType.STRING, menu: 'colors1stMenu', defaultValue: '1' }
            }
          },
          {
            opcode: 'Block_9',
            blockType: Scratch.BlockType.BOOLEAN,
            text: '[Shan] 不加增?',
            arguments: {
              Shan: {
                type: Scratch.ArgumentType.STRING,
                acceptReporters: true,
                defaultValue: ''
              }
            }
          }
        ],
        menus: {
          skyMenu: {
            acceptReporters: true,
            items: [
              { text: '上青天', value: '1' },
              { text: '上西天', value: '2' },
              { text: '下地狱', value: '3' }
            ]
          },
          colors1stMenu: {
            acceptReporters: true,
            items: [
              { text: '白', value: '1' },
              { text: '深', value: '2' },
              { text: '红', value: '3' },
              { text: '绿', value: '4' },
              { text: '蓝', value: '5' }
            ]
          }
        }
      };
    }

    _isNum(val) {
      if (typeof val === 'number') return Number.isFinite(val);
      if (typeof val === 'boolean' || val === null || val === undefined) return false;
      const trimmed = String(val).trim();
      return trimmed !== '' && Number.isFinite(Number(trimmed));
    }

    _digitAt(val, index, fallback = 0) {
      const s = String(val ?? '');
      const ch = s.charAt(index);
      const n = Number(ch);
      return ch !== '' && Number.isFinite(n) ? n : fallback;
    }

    _parseColorToRGB(input) {
      if (typeof input === 'number' && Number.isFinite(input)) {
        const n = Math.max(0, Math.floor(input));
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      }
      if (typeof input === 'string') {
        const s = input.trim();
        const hexMatch = s.match(/^#?([0-9a-fA-F]{6})([0-9a-fA-F]{2})?$/);
        if (hexMatch) {
          const hex = hexMatch[1];
          return [
            parseInt(hex.slice(0, 2), 16),
            parseInt(hex.slice(2, 4), 16),
            parseInt(hex.slice(4, 6), 16)
          ];
        }
        const rgbMatch = s.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
        if (rgbMatch) {
          return [
            Math.min(255, Number(rgbMatch[1])),
            Math.min(255, Number(rgbMatch[2])),
            Math.min(255, Number(rgbMatch[3]))
          ];
        }
      }
      return null;
    }

    _colorDistanceRGB(c1, c2) {
      const dr = c1[0] - c2[0];
      const dg = c1[1] - c2[1];
      const db = c1[2] - c2[2];
      return Math.sqrt(dr * dr + dg * dg + db * db);
    }

    _normalizeShanValue(val) {
      if (typeof val === 'boolean') return val;
      if (typeof val === 'number') return val !== 0;
      const s = String(val ?? '').trim().toLowerCase();
      if (s === '' || s === '0' || s === 'false' || s === 'undefined' || s === 'null') {
        return false;
      }
      return true;
    }

    Block_1(args) {
      const hhl1Raw = args?.HHL1;
      const mhr1Raw = args?.MHR1;
      const gl1Raw = args?.GL1;

      if (this._isNum(hhl1Raw) && this._isNum(mhr1Raw) && this._isNum(gl1Raw)) {
        const hhl1 = Number(hhl1Raw);
        const mhr1 = Number(mhr1Raw);
        const gl1 = Number(gl1Raw);
        return (gl1 ** 2) - ((mhr1 * (689 / 740)) * (hhl1 ** 2));
      }

      if (String(mhr1Raw) === '孟浩然' && !this._isNum(hhl1Raw) && !this._isNum(gl1Raw)) {
        return '吾爱孟夫子';
      }
      return `${hhl1Raw ?? ''}送${mhr1Raw ?? ''}之${gl1Raw ?? ''}`;
    }

    Block_2(args) {
      const lt2 = args?.LT2_1;
      const hl = args?.HL1;
      const liu = args?.LIU1;
      const y1 = args?.Y1_2;
      const sky = String(args?.SKY ?? '').trim();

      const skyLabelMap = { '1': '上青天', '2': '上西天', '3': '下地狱' };
      const skyText = skyLabelMap[sky] || sky;

      if (this._isNum(lt2) && this._isNum(hl) && this._isNum(liu) && this._isNum(y1)) {
        const nLt2 = Number(lt2);
        const nHl = Number(hl);
        const nLiu = Number(liu);
        const nY1 = Number(y1);
        const safeLog10 = (x) => Math.log10(Math.abs(x) + 1);

        if (sky === '1' || sky === '上青天') {
          const compressed = safeLog10(nLt2) + Math.pow(nLiu, Math.min(nY1, 5)) * safeLog10(nHl);
          return Math.abs(Number(compressed.toFixed(4)));
        }
        if (sky === '2' || sky === '上西天') {
          const inner = (safeLog10(nLt2) + nLiu * safeLog10(nHl) + nY1) * 30 - 10;
          return Number(Math.sin((inner * Math.PI) / 180).toFixed(4));
        }
        if (sky === '3' || sky === '下地狱') {
          const val = Math.sqrt(Math.abs(nLt2) * Math.pow(Math.abs(nHl), Math.min(nLiu, 10)) + Math.abs(nY1));
          return Number((-1 * val).toFixed(4));
        }
      }

      return `${lt2 ?? ''}只${hl ?? ''}鸣翠${liu ?? ''}，${y1 ?? ''}行白鹭${skyText}`;
    }

    Block_3() {
      return "\u03A9";
    }

    Block_4(args) {
      const y1Raw = args?.Y1;
      const e2s3Raw = args?.E2S3;
      const s4w5Raw = args?.S4W5;
      const sixsevenRaw = args?.SIXSEVEN;
      const b8j9s10Raw = args?.B8J9S10;

      const allNum =
        this._isNum(y1Raw) &&
        this._isNum(e2s3Raw) &&
        this._isNum(s4w5Raw) &&
        this._isNum(sixsevenRaw) &&
        this._isNum(b8j9s10Raw);

      if (allNum) {
        const y1 = Number(y1Raw);
        const e2s3 = Number(e2s3Raw);
        const s4w5Len = String(s4w5Raw).trim().length;
        const sixsevenLen = String(sixsevenRaw).trim().length;
        const b8Len = String(b8j9s10Raw).trim().length;

        const s4_0 = this._digitAt(s4w5Raw, 0);
        const s4_1 = this._digitAt(s4w5Raw, 1, 1);
        const six_0 = this._digitAt(sixsevenRaw, 0, 1);
        const six_1 = this._digitAt(sixsevenRaw, 1, 1);
        const b8_0 = this._digitAt(b8j9s10Raw, 0);
        const b8_1 = this._digitAt(b8j9s10Raw, 1);

        const denom = (six_0 * six_1 * sixsevenLen) || 1;
        const result =
          (y1 * e2s3 + s4_0 * s4_1 * s4w5Len) / denom +
          (b8_0 ** (b8_1 - b8Len));

        return Number.isFinite(result) ? result : 0;
      }

      return `${y1Raw ?? ''}去${e2s3Raw ?? ''}里, 烟村${s4w5Raw ?? ''}家. 亭台${sixsevenRaw ?? ''}座, ${b8j9s10Raw ?? ''}枝花.`;
    }

    Block_5(args) {
      const J9_1Raw = args?.J9_1;
      const J9_2Raw = args?.J9_2;
      const ShD_1Raw = args?.ShD_1;

      const allIsNumInB5 =
        this._isNum(J9_1Raw) &&
        this._isNum(J9_2Raw) &&
        this._isNum(ShD_1Raw);

      if (allIsNumInB5) {
        const j9_1 = Number(J9_1Raw);
        const j9_2 = Number(J9_2Raw);
        const shd_1 = Number(ShD_1Raw);

        const logShd = Math.log(shd_1);
        if (shd_1 <= 0 || logShd === 0) {
          return 0;
        }

        const result = Math.sqrt(j9_1 ** j9_2) / logShd;
        return Number.isFinite(result) ? result : 0;
      }

      return `${J9_1Raw ?? ''}月${J9_2Raw ?? ''}日忆${ShD_1Raw ?? ''}兄弟`;
    }

    Block_6(args) {
      const THOUSANDRaw = args?.THOUSAND;
      const Y1_1Raw = args?.Y1_1;

      const allIsNumInB6 =
        this._isNum(THOUSANDRaw) && this._isNum(Y1_1Raw);

      if (allIsNumInB6) {
        const thousand = Number(THOUSANDRaw);
        const y1_1 = Number(Y1_1Raw);

        if (y1_1 === 0 || thousand / y1_1 <= 0) {
          return 0;
        }

        const result = Math.log(thousand / y1_1) + (200 ** 0.5);
        return Number.isFinite(result) ? result : 0;
      }

      return `朝辞白帝彩云间, ${THOUSANDRaw ?? ''}里江陵${Y1_1Raw ?? ''}日还. `;
    }

    Block_7(args) {
      const S3_1Raw = args?.S3_1;
      const J9_1Raw = args?.J9_1;

      const allIsNumInB7 =
        this._isNum(S3_1Raw) && this._isNum(J9_1Raw);

      if (allIsNumInB7) {
        const s3_1 = Number(S3_1Raw);
        const j9_1 = Number(J9_1Raw);

        if (j9_1 === 0) {
          return 0;
        }

        const result = (s3_1 / (j9_1 ** 2)) * Math.sqrt(9.8);
        return Number.isFinite(result) ? result : 0;
      }

      return `飞流直下${S3_1Raw ?? ''}尺，疑是银河落${J9_1Raw ?? ''}天`;
    }

    Block_8(args) {
      const c1 = this._parseColorToRGB(args?.Color1);
      const c2 = this._parseColorToRGB(args?.Color2);
      if (!c1 || !c2) return false;

      const mode = String(args?.B8M1 ?? '').trim();
      const [r1, g1, b1] = c1;
      const [r2, g2, b2] = c2;

      const lum1 = 0.299 * r1 + 0.587 * g1 + 0.114 * b1;
      const lum2 = 0.299 * r2 + 0.587 * g2 + 0.114 * b2;

      switch (mode) {
        case '1': // 白：Color1 亮度低于 Color2
          return lum1 < lum2;
        case '2': // 深：Color1 更深（亮度更高算“逊”于更深，按需调转）
          return lum1 > lum2;
        case '3': // 红
          return r1 < r2;
        case '4': // 绿
          return g1 < g2;
        case '5': // 蓝
          return b1 < b2;
        default:
          return this._colorDistanceRGB(c1, c2) > 0;
      }
    }

    Block_9(args, util) {
      const targetId = util?.target?.id ?? '__global__';
      const threadId = util?.thread?.id ?? '__default__';
      const scopeKey = `${targetId}:${threadId}`;

      const current = this._normalizeShanValue(args?.Shan);

      if (!this._prevShanByScope.has(scopeKey)) {
        this._prevShanByScope.set(scopeKey, current);
        return false;
      }

      const prev = this._prevShanByScope.get(scopeKey);
      this._prevShanByScope.set(scopeKey, current);
      return current !== prev;
    }
  }

  Scratch.extensions.register(new ChinesePoeticOperation());
})(Scratch);
