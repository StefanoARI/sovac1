export interface OpeningStatus {
  isOpen: boolean;
  label: string;
  detail: string;
  currentRowKey: 'Lunedì – Venerdì' | 'Sabato mattina' | 'Domenica';
}

function getRomeDateParts(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Rome',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const map: Record<string, string> = {};
  for (const p of parts) {
    map[p.type] = p.value;
  }

  const dayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const weekday = dayMap[map.weekday] ?? now.getDay();
  const hour = Number(map.hour) % 24;
  const minute = Number(map.minute);
  return { weekday, minutesOfDay: hour * 60 + minute };
}

export function getSovacOpeningStatus(now = new Date()): OpeningStatus {
  const { weekday, minutesOfDay } = getRomeDateParts(now);

  const morningStart = 8 * 60 + 30; // 08:30
  const morningEnd = 12 * 60; // 12:00
  const afternoonStart = 14 * 60; // 14:00
  const afternoonEnd = 18 * 60 + 30; // 18:30

  if (weekday === 0) {
    return {
      isOpen: false,
      label: 'Chiuso oggi',
      detail: 'Riapre lunedì alle 08:30',
      currentRowKey: 'Domenica',
    };
  }

  if (weekday === 6) {
    if (minutesOfDay >= morningStart && minutesOfDay < morningEnd) {
      return {
        isOpen: true,
        label: 'Aperto ora',
        detail: 'Chiude alle 12:00',
        currentRowKey: 'Sabato mattina',
      };
    }
    return {
      isOpen: false,
      label: 'Chiuso ora',
      detail: minutesOfDay < morningStart ? 'Apre alle 08:30' : 'Riapre lunedì alle 08:30',
      currentRowKey: 'Sabato mattina',
    };
  }

  // Monday - Friday
  if (minutesOfDay >= morningStart && minutesOfDay < morningEnd) {
    return {
      isOpen: true,
      label: 'Aperto ora',
      detail: 'Chiude alle 12:00 · Riapre alle 14:00',
      currentRowKey: 'Lunedì – Venerdì',
    };
  }

  if (minutesOfDay >= afternoonStart && minutesOfDay < afternoonEnd) {
    return {
      isOpen: true,
      label: 'Aperto ora',
      detail: 'Chiude alle 18:30',
      currentRowKey: 'Lunedì – Venerdì',
    };
  }

  if (minutesOfDay < morningStart) {
    return {
      isOpen: false,
      label: 'Chiuso ora',
      detail: 'Apre oggi alle 08:30',
      currentRowKey: 'Lunedì – Venerdì',
    };
  }

  if (minutesOfDay >= morningEnd && minutesOfDay < afternoonStart) {
    return {
      isOpen: false,
      label: 'Pausa pranzo',
      detail: 'Riapre oggi alle 14:00',
      currentRowKey: 'Lunedì – Venerdì',
    };
  }

  return {
    isOpen: false,
    label: 'Chiuso ora',
    detail: weekday === 5 ? 'Riapre sabato alle 08:30' : 'Riapre domani alle 08:30',
    currentRowKey: 'Lunedì – Venerdì',
  };
}
