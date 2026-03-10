import { NextResponse } from 'next/server';

type ChainStepType = 'origin' | 'intermediate' | 'outcome';
type ChainDirection = 'up' | 'down' | 'flat';

interface ChainStep {
  label: string;
  direction: ChainDirection;
  type: ChainStepType;
}

interface ChainRequest {
  eventId: string;
  title: string;
  sector: string;
  severity: 'low' | 'med' | 'high';
  insight: string;
  sourceUrl: string;
}

function sanitizeChainSteps(rawSteps: unknown, fallbackTitle: string): ChainStep[] {
  if (!Array.isArray(rawSteps)) return [];

  const safeSteps = rawSteps
    .map((step) => {
      if (!step || typeof step !== 'object') return null;
      const typedStep = step as { label?: unknown; direction?: unknown; type?: unknown };
      const label = typeof typedStep.label === 'string' ? typedStep.label.trim() : '';
      if (!label) return null;

      const direction: ChainDirection = typedStep.direction === 'up' || typedStep.direction === 'down' || typedStep.direction === 'flat'
        ? typedStep.direction
        : 'flat';
      const type: ChainStepType = typedStep.type === 'origin' || typedStep.type === 'intermediate' || typedStep.type === 'outcome'
        ? typedStep.type
        : 'intermediate';

      return { label, direction, type } satisfies ChainStep;
    })
    .filter((step): step is ChainStep => step !== null);

  if (safeSteps.length < 2) return [];
  safeSteps[0] = { ...safeSteps[0], label: safeSteps[0].label || fallbackTitle, type: 'origin' };
  safeSteps[safeSteps.length - 1] = { ...safeSteps[safeSteps.length - 1], type: 'outcome' };
  return safeSteps;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ChainRequest>;
    if (!body?.title || !body?.insight || !body?.sector || !body?.sourceUrl) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'OPENAI_API_KEY is not configured.' }, { status: 500 });
    }

    const model = process.env.OPENAI_MODEL ?? 'gpt-4o-mini';

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.25,
        response_format: {
          type: 'json_schema',
          json_schema: {
            name: 'risk_chain',
            strict: true,
            schema: {
              type: 'object',
              additionalProperties: false,
              properties: {
                chain: {
                  type: 'array',
                  minItems: 3,
                  maxItems: 6,
                  items: {
                    type: 'object',
                    additionalProperties: false,
                    properties: {
                      label: { type: 'string', minLength: 3, maxLength: 64 },
                      direction: { type: 'string', enum: ['up', 'down', 'flat'] },
                      type: { type: 'string', enum: ['origin', 'intermediate', 'outcome'] },
                    },
                    required: ['label', 'direction', 'type'],
                  },
                },
              },
              required: ['chain'],
            },
          },
        },
        messages: [
          {
            role: 'system',
            content:
              'You generate macro risk consequence chains. Return JSON only. The first step must be type=origin and represent the source event. The final step must be type=outcome. Keep labels concise.',
          },
          {
            role: 'user',
            content: [
              `Event title: ${body.title}`,
              `Sector: ${body.sector}`,
              `Severity: ${body.severity ?? 'med'}`,
              `Insight: ${body.insight}`,
              `Source URL for origin anchoring: ${body.sourceUrl}`,
              'Generate a Then-That chain in chronological order. 3-6 steps total. Use intermediate steps that are economically plausible.',
              'Direction semantics: up means risk/pressure increases, down means it eases, flat means mixed/neutral.',
            ].join('\n'),
          },
        ],
      }),
    });

    if (!response.ok) {
      const details = await response.text();
      return NextResponse.json({ error: `OpenAI request failed: ${details}` }, { status: 502 });
    }

    const payload = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };

    const rawContent = payload.choices?.[0]?.message?.content;
    if (!rawContent) {
      return NextResponse.json({ error: 'No model content returned.' }, { status: 502 });
    }

    const parsed = JSON.parse(rawContent) as { chain?: unknown };
    const chain = sanitizeChainSteps(parsed.chain, body.title);
    if (chain.length < 2) {
      return NextResponse.json({ error: 'Model returned an invalid chain.' }, { status: 502 });
    }

    return NextResponse.json({ chain });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
