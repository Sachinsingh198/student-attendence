import { NextResponse } from "next/server";
import { Result } from "pg";

export async function Get (req) {
    const result = await DevBundlerService.select().from(GRADES);
    return NextResponse.json(result);
}