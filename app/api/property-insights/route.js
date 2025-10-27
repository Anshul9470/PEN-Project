import { NextResponse } from 'next/server';
import { getLandRegistryDataWithFallback, calculateInsights } from '@/lib/landRegistry';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const postcode = searchParams.get('postcode');

    if (!postcode) {
      return NextResponse.json(
        { error: 'Postcode is required' },
        { status: 400 }
      );
    }

    const properties = await getLandRegistryDataWithFallback(postcode);
    const insights = calculateInsights(properties);

    return NextResponse.json({
      success: true,
      postcode,
      insights,
    });
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to calculate insights' },
      { status: 500 }
    );
  }
}

