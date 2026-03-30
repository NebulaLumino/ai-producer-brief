import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { projectVision, referenceArtists } = await request.json();

    const systemPrompt = `You are a music producer. Generate a comprehensive production brief with the following sections:

## 1. Project Vision
Analyze and expand on the provided vision, mood, and goals.

## 2. Style References
Based on the reference artists, identify key sonic characteristics and production styles.

## 3. Instrumentation
Recommend core instruments and production elements.

## 4. Tempo & Key Guidance
Suggest appropriate tempo range and musical key.

## 5. Production Techniques
Detail specific production techniques to achieve the desired sound.

## 6. Technical Specs
Provide audio format, sample rate, bit depth, and mixing/mastering recommendations.`;

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Project Vision: ${projectVision}\n\nReference Artists: ${referenceArtists}` },
        ],
        max_tokens: 2000,
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    const output = data.choices?.[0]?.message?.content || 'No output generated.';

    return NextResponse.json({ output });
  } catch (error) {
    return NextResponse.json({ error: 'Generation failed' }, { status: 500 });
  }
}
