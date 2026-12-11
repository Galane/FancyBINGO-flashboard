const BINGO_STORAGE_KEYS = {
  MASTER: 'bingo_master_config_v1',
  DAILY: 'bingo_daily_lineup_v1',
  BOARD: 'bingo_live_board_v1'
};

// Standard 5x5 grid indices: 0..24 (row-major, index 12 is center FREE space)
const DEFAULT_MASTER_CONFIG = {
  patterns: [
    {
      id: 'pat_blackout',
      name: 'Blackout (Coverall)',
      locked: true,
      cells: Array(25).fill(1)
    },
    {
      id: 'pat_regular',
      name: 'Regular Line (Any Way)',
      locked: false,
      cells: [
        0,0,1,0,0,
        0,0,1,0,0,
        0,0,1,0,0,
        0,0,1,0,0,
        0,0,1,0,0
      ]
    },
    {
      id: 'pat_two_lines',
      name: 'Any Two Lines',
      locked: false,
      cells: [
        0,1,0,1,0,
        0,1,0,1,0,
        0,1,1,1,0,
        0,1,0,1,0,
        0,1,0,1,0
      ]
    },
    {
      id: 'pat_four_corners',
      name: 'Four Corners',
      locked: false,
      cells: [
        1,0,0,0,1,
        0,0,0,0,0,
        0,0,1,0,0,
        0,0,0,0,0,
        1,0,0,0,1
      ]
    },
    {
      id: 'pat_postage_stamp',
      name: 'Postage Stamp',
      locked: false,
      cells: [
        0,0,0,1,1,
        0,0,0,1,1,
        0,0,1,0,0,
        0,0,0,0,0,
        0,0,0,0,0
      ]
    },
    {
      id: 'pat_letter_x',
      name: 'Letter X',
      locked: false,
      cells: [
        1,0,0,0,1,
        0,1,0,1,0,
        0,0,1,0,0,
        0,1,0,1,0,
        1,0,0,0,1
      ]
    },
    {
      id: 'pat_picture_frame',
      name: 'Picture Frame',
      locked: false,
      cells: [
        1,1,1,1,1,
        1,0,0,0,1,
        1,0,1,0,1,
        1,0,0,0,1,
        1,1,1,1,1
      ]
    }
  ],
  rounds: [
    { roundNumber: 1, colorName: 'Blue', colorHex: '#2563eb', isSpecial: false, isJackpot: false },
    { roundNumber: 2, colorName: 'Orange', colorHex: '#f97316', isSpecial: false, isJackpot: false },
    { roundNumber: 3, colorName: 'Green', colorHex: '#16a34a', isSpecial: false, isJackpot: false },
    { roundNumber: 4, colorName: 'Yellow', colorHex: '#eab308', isSpecial: false, isJackpot: false },
    { roundNumber: 5, colorName: 'Pink', colorHex: '#ec4899', isSpecial: false, isJackpot: false },
    { roundNumber: 6, colorName: 'Gray', colorHex: '#6b7280', isSpecial: false, isJackpot: false },
    { roundNumber: 7, colorName: 'Purple (Special)', colorHex: '#9333ea', isSpecial: true, isJackpot: false },
    { roundNumber: 8, colorName: 'Red (Jackpot)', colorHex: '#dc2626', isSpecial: false, isJackpot: true }
  ]
};

function getMasterConfig() {
  try {
    const raw = localStorage.getItem(BINGO_STORAGE_KEYS.MASTER);
    if (!raw) {
      saveMasterConfig(DEFAULT_MASTER_CONFIG);
      return JSON.parse(JSON.stringify(DEFAULT_MASTER_CONFIG));
    }
    const parsed = JSON.parse(raw);
    if (!parsed.patterns.some(p => p.id === 'pat_blackout')) {
      parsed.patterns.unshift(DEFAULT_MASTER_CONFIG.patterns[0]);
    }
    return parsed;
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_MASTER_CONFIG));
  }
}

function saveMasterConfig(config) {
  localStorage.setItem(BINGO_STORAGE_KEYS.MASTER, JSON.stringify(config));
}

function getDailyLineup() {
  const master = getMasterConfig();
  let daily = null;
  try {
    const raw = localStorage.getItem(BINGO_STORAGE_KEYS.DAILY);
    if (raw) daily = JSON.parse(raw);
  } catch (e) {
    daily = null;
  }

  if (!daily) {
    daily = {
      jackpotAmount: 1000,
      jackpotMaxBalls: 52,
      assignments: {}
    };
  }

  const syncedAssignments = {};
  master.rounds.forEach(r => {
    if (r.isJackpot) {
      syncedAssignments[r.roundNumber] = 'pat_blackout';
    } else {
      const existingId = daily.assignments && daily.assignments[r.roundNumber];
      const existsInMaster = master.patterns.some(p => p.id === existingId);
      if (existsInMaster) {
        syncedAssignments[r.roundNumber] = existingId;
      } else if (r.isSpecial && master.patterns.some(p => p.id === 'pat_two_lines')) {
        syncedAssignments[r.roundNumber] = 'pat_two_lines';
      } else {
        syncedAssignments[r.roundNumber] = master.patterns[1]?.id || 'pat_blackout';
      }
    }
  });

  daily.assignments = syncedAssignments;
  return daily;
}

function saveDailyLineup(daily) {
  localStorage.setItem(BINGO_STORAGE_KEYS.DAILY, JSON.stringify(daily));
}

function renderMiniPattern(containerEl, cellsArray) {
  containerEl.innerHTML = '';
  containerEl.className = 'mini-pattern';
  for (let i = 0; i < 25; i++) {
    const div = document.createElement('div');
    div.className = 'mp-cell' + (cellsArray && cellsArray[i] ? ' active' : '');
    containerEl.appendChild(div);
  }
}

function getContrastTextColor(hexColor) {
  if (!hexColor) return '#ffffff';
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16) || 0;
  const g = parseInt(hex.substring(2, 4), 16) || 0;
  const b = parseInt(hex.substring(4, 6), 16) || 0;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? '#000000' : '#ffffff';
}

function getBingoLetter(num) {
  if (num >= 1 && num <= 15) return 'B';
  if (num >= 16 && num <= 30) return 'I';
  if (num >= 31 && num <= 45) return 'N';
  if (num >= 46 && num <= 60) return 'G';
  if (num >= 61 && num <= 75) return 'O';
  return '';
}
