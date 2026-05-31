import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const phone = searchParams.get("phone");

  // এখানে ডাটাবেজ (Prisma) কুয়েরি করবেন
  const mockData = {
    name: "মোহাম্মদ আলী",
    phone: phone || "",
    createdAt: "৩১ মে, ২০২৬",
    status: "PENDING",
  };

  return NextResponse.json(mockData);
}
