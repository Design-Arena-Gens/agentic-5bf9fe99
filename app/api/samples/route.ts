import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const payloadSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
  samples: z.array(z.string()).min(1).max(6),
  address: z.string().min(10)
});

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parse = payloadSchema.safeParse(body);

  if (!parse.success) {
    return NextResponse.json(
      { error: parse.error.flatten() },
      { status: 400 }
    );
  }

  // Placeholder for queue integration
  return NextResponse.json(
    {
      message: "Sample order received. Confirmation email will follow.",
      data: parse.data
    },
    { status: 201 }
  );
}
