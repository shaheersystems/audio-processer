// Dummy transcript data — replace with API response shape when integrating backend.
// All times are in seconds.

export const SPEAKER_META = {
  SPEAKER1: { label: 'Speaker 1', color: 'teal' },
  SPEAKER2: { label: 'Speaker 2', color: 'slate' },
  SPEAKER3: { label: 'Speaker 3', color: 'primary' },
}

/**
 * Dummy transcript timed to fit the ~42s sample audio (starts at 0s).
 * @returns {TranscriptEntry[]}
 */
export function getDummyTranscript() {
  return [
    {
      id: 1,
      speaker: 'SPEAKER3',
      startTime: 0,
      endTime: 4,
      text: 'Flight Sierra Romeo Alpha four seven two, descend and maintain flight level one eight zero.',
      highlights: [],
    },
    {
      id: 2,
      speaker: 'SPEAKER1',
      startTime: 4,
      endTime: 7,
      text: 'Descend flight level one eight zero, speed two five zero. SRA four seven two.',
      highlights: [],
    },
    {
      id: 3,
      speaker: 'SPEAKER2',
      startTime: 7,
      endTime: 10,
      text: 'Checklist complete. Gear down, flaps fifteen. ILS captured on both sides.',
      highlights: [],
    },
    {
      id: 4,
      speaker: 'SPEAKER1',
      startTime: 10,
      endTime: 13,
      text: 'Confirm localizer alive. Setting minima to two hundred and forty.',
      highlights: [],
    },
    {
      id: 5,
      speaker: 'SPEAKER3',
      startTime: 13,
      endTime: 16,
      text: 'SRA four seven two, wind two niner zero at twelve. Cleared ILS runway two seven left.',
      highlights: ['niner'],
    },
    {
      id: 6,
      speaker: 'SPEAKER1',
      startTime: 16,
      endTime: 19,
      text: 'Cleared ILS runway two seven left. SRA four seven two.',
      highlights: [],
    },
    {
      id: 7,
      speaker: 'SPEAKER2',
      startTime: 19,
      endTime: 22,
      text: 'One thousand feet. Stable. Flaps full. Ref plus five, Vapp one thirty seven knots.',
      highlights: ['thirty', 'seven'],
    },
    {
      id: 8,
      speaker: 'SPEAKER1',
      startTime: 22,
      endTime: 25,
      text: 'I have the field. Continue. Sink rate seven hundred, stable. Autobrake three.',
      highlights: [],
    },
    {
      id: 9,
      speaker: 'SPEAKER3',
      startTime: 25,
      endTime: 28,
      text: 'SRA four seven two, wind shear advisory in effect. Go around recommended.',
      highlights: ['shear', 'go around'],
    },
    {
      id: 10,
      speaker: 'SPEAKER1',
      startTime: 28,
      endTime: 31,
      text: 'Roger wind shear. Windshear escape maneuver armed. Continuing approach.',
      highlights: ['shear', 'escape', 'maneuver'],
    },
    {
      id: 11,
      speaker: 'SPEAKER2',
      startTime: 31,
      endTime: 34,
      text: 'Five hundred feet. Ref minus two. Speed decay detected. GPWS alert armed.',
      highlights: ['minus'],
    },
    {
      id: 12,
      speaker: 'SPEAKER1',
      startTime: 34,
      endTime: 37,
      text: 'Go around, TOGA. Flaps fifteen. Positive rate, gear up. SRA four seven two going around.',
      highlights: ['go around', 'TOGA'],
    },
    {
      id: 13,
      speaker: 'SPEAKER3',
      startTime: 37,
      endTime: 40,
      text: 'SRA four seven two, roger go around. Climb and maintain three thousand.',
      highlights: ['go around'],
    },
    {
      id: 14,
      speaker: 'SPEAKER1',
      startTime: 40,
      endTime: 42,
      text: 'Climb three thousand, left turn heading one eight zero. SRA four seven two.',
      highlights: [],
    },
  ]
}

/** @returns {ChatMessage[]} */
export function getInitialChatMessages() {
  return [
    {
      id: 1,
      role: 'assistant',
      text: 'Transcript loaded. I can answer questions about this recording; crew communications, ATC instructions, anomalies, or specific time windows. What would you like to review?',
    },
  ]
}
