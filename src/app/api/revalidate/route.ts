import { revalidatePath } from 'next/cache';
import { type NextRequest, NextResponse } from 'next/server';
import { parseBody } from 'next-sanity/webhook';

export async function POST(req: NextRequest) {
  try {
    const secret = process.env.SANITY_REVALIDATE_SECRET;
    const { isValidSignature, body } = await parseBody<{ _type?: string }>(
      req,
      secret
    );

    if (secret && !isValidSignature) {
      return new NextResponse('Invalid signature', { status: 401 });
    }

    if (!body?._type) {
      return new NextResponse('Bad Request: Missing _type', { status: 400 });
    }

    // Revalidate layout cache on content update
    revalidatePath('/', 'layout');

    return NextResponse.json({
      status: 200,
      revalidated: true,
      now: Date.now(),
      body,
    });
  } catch (err) {
    console.error('Revalidation error:', err);
    return new NextResponse('Error revalidating', { status: 500 });
  }
}
