import type { RowDataPacket } from 'mysql2';
import { getDb, transformOccupationPayload } from '@/lib/db';

type OccupationRow = RowDataPacket & {
  anzsco_code: string;
  occupation_title: string;
  list_label: string | null;
  assessing_authority: string | null;
  skill_level: number | null;
  is_csol: number | boolean;
  eligible_189: number | boolean;
  eligible_190: number | boolean;
  eligible_491: number | boolean;
  eligible_482: number | boolean;
  eligible_186: number | boolean;
  eligible_491_fs: number | boolean;
  eligible_485: number | boolean;
  eligible_482_special: number | boolean;
  eligible_407: number | boolean;
  eligible_186_trt: number | boolean;
  eligible_494: number | boolean;
  eligible_dama: number | boolean;
};

function phpInt(value: string | null, fallback: number): number {
  if (value === null || value === '') return fallback;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function parseOccupationFinderQuery(searchParams: URLSearchParams):
  | { ok: true; query: string; limit: number; page: number }
  | { ok: false; status: 400; body: { success: false; message: string; data: []; count: 0 } } {
  const query = searchParams.get('q') ?? '';
  const limit = Math.min(Math.max(phpInt(searchParams.get('limit'), 20), 1), 50);
  const pageRaw = searchParams.get('page');

  if (pageRaw !== null && pageRaw !== '') {
    const page = phpInt(pageRaw, 0);
    if (page < 1) {
      return {
        ok: false,
        status: 400,
        body: {
          success: false,
          message: 'page must be at least 1.',
          data: [],
          count: 0,
        },
      };
    }
  }

  if (!query || query.trim().length < 2) {
    return {
      ok: false,
      status: 400,
      body: {
        success: false,
        message: 'Search query must be at least 2 characters. You can search by occupation name or ANZSCO code.',
        data: [],
        count: 0,
      },
    };
  }

  const page = pageRaw !== null && pageRaw !== '' ? phpInt(pageRaw, 1) : 1;
  return { ok: true, query, limit, page };
}

export async function searchCrmOccupations(query: string, limit: number, page: number) {
  const db = getDb();
  const like = `%${query.trim().toLowerCase()}%`;
  const whereSql =
    'FROM anzsco_occupations WHERE is_active = 1 AND (LOWER(occupation_title) LIKE ? OR anzsco_code LIKE ?)';

  const [countRows] = await db.query<RowDataPacket[]>(`SELECT COUNT(*) AS total ${whereSql}`, [like, like]);
  const total = Number(countRows[0]?.total ?? 0);
  const lastPage = total > 0 ? Math.ceil(total / limit) : 1;
  const offset = (page - 1) * limit;

  const [rows] = await db.query<OccupationRow[]>(
    `SELECT anzsco_code, occupation_title ${whereSql} ORDER BY occupation_title ASC LIMIT ? OFFSET ?`,
    [like, like, limit, offset]
  );

  const data = (rows || []).map((row) => ({
    anzsco_code: row.anzsco_code,
    occupation_title: row.occupation_title,
  }));

  return {
    success: true as const,
    data,
    count: data.length,
    total,
    page,
    per_page: limit,
    last_page: lastPage,
    search_query: query,
  };
}

export async function listAllCrmOccupations() {
  const db = getDb();
  const [rows] = await db.query<OccupationRow[]>(
    'SELECT anzsco_code, occupation_title FROM anzsco_occupations WHERE is_active = 1 ORDER BY occupation_title ASC, anzsco_code ASC'
  );

  const data = (rows || []).map((row, index) => ({
    occupation_id: index + 1,
    anzsco_code: row.anzsco_code,
    occupation_title: row.occupation_title,
  }));

  return {
    success: true as const,
    data,
    count: data.length,
  };
}

export async function getCrmOccupationResult(occupationCode: string) {
  const db = getDb();
  const [rows] = await db.query<OccupationRow[]>(
    'SELECT * FROM anzsco_occupations WHERE is_active = 1 AND anzsco_code = ? LIMIT 1',
    [occupationCode]
  );

  const occupation = rows[0];
  const data = occupation
    ? [
        {
          ...transformOccupationPayload(occupation),
          is_csol: Boolean(occupation.is_csol),
          skill_level: occupation.skill_level === null ? null : Number(occupation.skill_level),
        },
      ]
    : [];

  return {
    success: true as const,
    data,
    count: data.length,
    search_query: occupationCode,
  };
}
