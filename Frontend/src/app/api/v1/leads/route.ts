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
    const subject = typeof body.subject === 'string' ? body.subject : '';
    const message = typeof body.message === 'string' ? body.message : '';
    const organisation =
      typeof body.organisation === 'string' && body.organisation.trim()
        ? body.organisation
        : subject;
    const moduleInterest =
      typeof body.moduleInterest === 'string' && body.moduleInterest.trim()
        ? body.moduleInterest.trim()
        : 'General Inquiry';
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
          error: 'Name, valid email, and subject are required.',
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        id: `msg_${Date.now().toString(36)}`,
        status: 'received',
        organisation: organisation.trim(),
        subject: subject.trim(),
        hasMessage: message.trim().length > 0,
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
