import type { RowDataPacket } from 'mysql2';
import { emptyBookingPublicSettings, type BookingPublicSettings } from '@/lib/appointment/bookingPublicSettingsShared';
import { getDb } from '@/lib/db';

export {
  blockedOnlineDatesInWindow,
  bookingPublicSettingsFromApi,
  bookingPublicSettingsToApi,
  DEFAULT_DATE_SELECTION_MESSAGE,
  DEFAULT_PUBLIC_NOTICE,
  emptyBookingPublicSettings,
  evaluateBookingPublicRules,
  type BookingPublicSettings,
  type BookingPublicRules,
} from '@/lib/appointment/bookingPublicSettingsShared';

function ymdOrNull(value: unknown): string | null {
  if (!value) return null;
  const text = value instanceof Date ? value.toISOString().slice(0, 10) : String(value).slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : null;
}

let ensureTableDone = false;

async function ensureBookingPublicSettingsTable(): Promise<void> {
  if (ensureTableDone) return;
  const db = getDb();
  await db.execute(`
    CREATE TABLE IF NOT EXISTS booking_public_settings (
      id tinyint unsigned NOT NULL DEFAULT 1,
      disable_paid_online tinyint(1) NOT NULL DEFAULT 0,
      pause_online_booking tinyint(1) NOT NULL DEFAULT 0,
      pause_from_date date DEFAULT NULL,
      pause_until_date date DEFAULT NULL,
      block_online_from_date date DEFAULT NULL,
      block_online_until_date date DEFAULT NULL,
      public_notice text,
      date_selection_message text,
      updated_at timestamp NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
      PRIMARY KEY (id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);
  ensureTableDone = true;
}

export async function loadBookingPublicSettings(): Promise<BookingPublicSettings> {
  try {
    const db = getDb();
    await ensureBookingPublicSettingsTable();
    await db.execute(
      `INSERT INTO booking_public_settings (id, disable_paid_online, pause_online_booking)
       VALUES (1, 0, 0)
       ON DUPLICATE KEY UPDATE id = id`
    );
    const [rows] = await db.execute<RowDataPacket[]>(
      `SELECT disable_paid_online, pause_online_booking, pause_from_date, pause_until_date,
              block_online_from_date, block_online_until_date, public_notice, date_selection_message
       FROM booking_public_settings WHERE id = 1 LIMIT 1`
    );
    const row = rows[0];
    if (!row) return emptyBookingPublicSettings();
    return {
      disablePaidOnline: Boolean(row.disable_paid_online),
      pauseOnlineBooking: Boolean(row.pause_online_booking),
      pauseFromDate: ymdOrNull(row.pause_from_date),
      pauseUntilDate: ymdOrNull(row.pause_until_date),
      blockOnlineFromDate: ymdOrNull(row.block_online_from_date),
      blockOnlineUntilDate: ymdOrNull(row.block_online_until_date),
      publicNotice: row.public_notice ? String(row.public_notice).trim() || null : null,
      dateSelectionMessage: row.date_selection_message
        ? String(row.date_selection_message).trim() || null
        : null,
    };
  } catch (error) {
    if ((error as { errno?: number }).errno !== 1146) {
      console.error('loadBookingPublicSettings', error);
    }
    return emptyBookingPublicSettings();
  }
}

export async function saveBookingPublicSettings(input: BookingPublicSettings): Promise<void> {
  const db = getDb();
  await ensureBookingPublicSettingsTable();
  await db.execute(
    `INSERT INTO booking_public_settings (
        id, disable_paid_online, pause_online_booking,
        pause_from_date, pause_until_date, block_online_from_date, block_online_until_date,
        public_notice, date_selection_message, updated_at
      ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
      ON DUPLICATE KEY UPDATE
        disable_paid_online = VALUES(disable_paid_online),
        pause_online_booking = VALUES(pause_online_booking),
        pause_from_date = VALUES(pause_from_date),
        pause_until_date = VALUES(pause_until_date),
        block_online_from_date = VALUES(block_online_from_date),
        block_online_until_date = VALUES(block_online_until_date),
        public_notice = VALUES(public_notice),
        date_selection_message = VALUES(date_selection_message),
        updated_at = NOW()`,
    [
      input.disablePaidOnline ? 1 : 0,
      input.pauseOnlineBooking ? 1 : 0,
      input.pauseFromDate,
      input.pauseUntilDate,
      input.blockOnlineFromDate,
      input.blockOnlineUntilDate,
      input.publicNotice,
      input.dateSelectionMessage,
    ]
  );
}