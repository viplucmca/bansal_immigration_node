import type { RowDataPacket } from 'mysql2';
import { getDb } from '@/lib/db';

type SuburbRow = RowDataPacket & {
  suburb: string;
  postcode: number;
  state: string | null;
};

type RangeRow = RowDataPacket & {
  category: string;
};

function phpInt(value: string | null, fallback: number): number {
  if (value === null || value === '') return fallback;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

function laravelError(errors: Record<string, string[]>) {
  const messages = Object.values(errors).flat();
  const first = messages[0] ?? 'The given data was invalid.';
  const extra = messages.length - 1;
  return {
    message: extra > 0 ? `${first} (and ${extra} more error${extra > 1 ? 's' : ''})` : first,
    errors,
  };
}

function isLaravelInteger(value: string): boolean {
  return /^[+-]?(0|[1-9]\d*)$/.test(value);
}

function isNumericValue(value: string): boolean {
  return value !== '' && Number.isFinite(Number(value));
}

export function parsePostcodeSearchQuery(searchParams: URLSearchParams):
  | { ok: true; query: string; limit: number }
  | {
      ok: false;
      status: 400;
      body: { success: false; message: string; data: []; count: 0 };
    } {
  const query = (searchParams.get('q') ?? '').trim();
  const limit = Math.min(phpInt(searchParams.get('limit'), 20), 50);

  if (!query || query.length < 2) {
    return {
      ok: false,
      status: 400,
      body: {
        success: false,
        message: 'Search query must be at least 2 characters. You can search by postcode or suburb name.',
        data: [],
        count: 0,
      },
    };
  }

  return { ok: true, query, limit };
}

export async function searchCrmPostcodes(query: string, limit: number) {
  const db = getDb();
  const safeLimit = Number.isFinite(limit) ? Math.trunc(limit) : 20;
  let rows: SuburbRow[] = [];

  if (/^\d+$/.test(query)) {
    const [result] = await db.query<SuburbRow[]>(
      `SELECT suburb, postcode, state FROM suburbs WHERE postcode LIKE ? ORDER BY postcode, suburb LIMIT ${safeLimit}`,
      [`${query}%`]
    );
    rows = result;
  } else {
    const [result] = await db.query<SuburbRow[]>(
      `SELECT suburb, postcode, state FROM suburbs WHERE suburb LIKE ? ORDER BY suburb, postcode LIMIT ${safeLimit}`,
      [`%${query}%`]
    );
    rows = result;
  }

  const data = rows.map((row) => ({
    suburb: row.suburb,
    postcode: String(row.postcode),
    state: row.state,
  }));

  return {
    success: true as const,
    data,
    count: data.length,
    search_query: query,
  };
}

export async function listAllCrmPostcodes() {
  const db = getDb();
  const [rows] = await db.query<SuburbRow[]>(
    'SELECT suburb, postcode, state FROM suburbs ORDER BY state, postcode, suburb'
  );

  const data = rows.map((row, index) => ({
    id: index + 1,
    suburb: row.suburb,
    postcode: String(row.postcode),
    state: row.state,
  }));

  return {
    success: true as const,
    data,
    count: data.length,
  };
}

export function validatePostcodeResultQuery(searchParams: URLSearchParams):
  | { ok: true; postcode: number; suburb: string | null }
  | { ok: false; status: 422; body: { message: string; errors: Record<string, string[]> } } {
  const errors: Record<string, string[]> = {};
  const postcodeRaw = searchParams.get('postcode');
  const suburbRaw = searchParams.get('suburb');

  if (postcodeRaw === null || postcodeRaw === '') {
    errors.postcode = ['The postcode field is required.'];
  } else {
    const postcodeValue = postcodeRaw.trim();
    const postcodeErrors: string[] = [];
    if (!isLaravelInteger(postcodeValue)) {
      postcodeErrors.push('The postcode field must be an integer.');
    }

    const size = isNumericValue(postcodeValue) ? Number(postcodeValue) : postcodeValue.length;
    if (size < 1000) {
      postcodeErrors.push('The postcode field must be at least 1000.');
    } else if (size > 9999) {
      postcodeErrors.push('The postcode field must not be greater than 9999.');
    }

    if (postcodeErrors.length) errors.postcode = postcodeErrors;
  }

  if (suburbRaw !== null && suburbRaw.length > 255) {
    errors.suburb = ['The suburb field must not be greater than 255 characters.'];
  }

  if (Object.keys(errors).length) {
    return { ok: false, status: 422, body: laravelError(errors) };
  }

  return {
    ok: true,
    postcode: Number(String(postcodeRaw).trim()),
    suburb: suburbRaw && suburbRaw !== '' ? suburbRaw : null,
  };
}

export async function getCrmPostcodeResult(postcode: number, suburbName: string | null) {
  const db = getDb();
  let rows: SuburbRow[] = [];

  if (suburbName) {
    const [result] = await db.query<SuburbRow[]>(
      'SELECT suburb, postcode, state FROM suburbs WHERE postcode = ? AND suburb LIKE ?',
      [postcode, `%${suburbName.trim()}%`]
    );
    rows = result;
  } else {
    const [result] = await db.query<SuburbRow[]>(
      'SELECT suburb, postcode, state FROM suburbs WHERE postcode = ?',
      [postcode]
    );
    rows = result;
  }

  if (!rows.length) {
    return {
      status: 404 as const,
      body: {
        success: false as const,
        message: 'Postcode not found in our database.',
        data: null,
      },
    };
  }

  const suburb = rows[0];
  const [ranges] = await db.query<RangeRow[]>(
    'SELECT category FROM postcode_ranges WHERE start_postcode <= ? AND end_postcode >= ? ORDER BY start_postcode LIMIT 1',
    [postcode, postcode]
  );
  const category = ranges[0]?.category ?? 'Category 1, Not Regional – Major Cities';
  const isRegional = category.includes('Category 2') || category.includes('Category 3');

  const data: {
    postcode: string;
    area: string;
    state: string | null;
    regional_status: string;
    category: string;
    is_regional: boolean;
    other_suburbs?: Array<{ suburb: string; postcode: string; state: string | null }>;
  } = {
    postcode: String(suburb.postcode),
    area: suburb.suburb,
    state: suburb.state,
    regional_status: isRegional ? 'Yes - Regional area' : 'No - Metropolitan area',
    category,
    is_regional: isRegional,
  };

  if (rows.length > 1) {
    data.other_suburbs = rows.slice(1).map((row) => ({
      suburb: row.suburb,
      postcode: String(row.postcode),
      state: row.state,
    }));
  }

  return {
    status: 200 as const,
    body: {
      success: true as const,
      data,
    },
  };
}
