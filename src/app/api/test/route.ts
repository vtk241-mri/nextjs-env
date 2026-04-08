import { NextResponse } from "next/server";

export async function GET() {
  console.log("Server ENV_SERVER:", process.env.ENV_SERVER);
  return NextResponse.json({ message: "Check server console" });
}
