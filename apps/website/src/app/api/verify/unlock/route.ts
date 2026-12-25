import { NextResponse } from 'next/server';

const RETIRED_PAYLOAD = {
  success: false,
  retired: true,
  redirectTo: '/enroll/1999',
  error:
    'Standalone project verification fee checkout is permanently discontinued. Credential verification and Turnitin originality checks are included inside the ₹1,999 DBERT Fellowship at https://dbert.in/enroll/1999.',
};

export async function GET() {
  return NextResponse.json(RETIRED_PAYLOAD, { status: 410 });
}

export async function POST() {
  return NextResponse.json(RETIRED_PAYLOAD, { status: 410 });
}
