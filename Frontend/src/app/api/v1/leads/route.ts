import { NextResponse } from 'next/server';
import { validateLeadForm } from '@/lib/eluntraLogic';

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
    }

    const fullName = typeof body.fullName === 'string' ? body.fullName : '';
    const email = typeof body.email === 'string' ? body.email : '';
    const organisation = typeof body.organisation === 'string' ? body.organisation : '';
    const moduleInterest =
      typeof body.moduleInterest === 'string' && body.moduleInterest.trim()
        ? body.moduleInterest.trim()
        : 'Eluntra Present';
    const teamSize =
      typeof body.teamSize === 'string' && body.teamSize.trim()
        ? body.teamSize.trim()
        : '11-50';

    const validation = validateLeadForm({
      fullName,
      email,
      organisation,
      moduleInterest,
      teamSize,
    });

    if (!validation.valid) {
      return NextResponse.json(
        {
          error: 'Full name, valid work email, and organisation are required.',
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        id: `req_${Date.now().toString(36)}`,
        status: 'received',
        organisation: organisation.trim(),
        moduleInterest,
        teamSize,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Unable to process request right now.' },
      { status: 500 }
    );
  }
}
