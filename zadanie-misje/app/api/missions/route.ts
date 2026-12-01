import { NextResponse } from "next/server";
import missions from "@/mocks/missions.json";

// GET /api/missions?q=mars
// Parametry:
//   q       – filtr po nazwie misji (bez rozróżniania wielkości liter)
//   agency  – filtr po agencji (dokładne dopasowanie)
//   crewed  – crewed=1 zwraca tylko misje załogowe
//   fail    – fail=1 zwraca błąd 500
//   delay   – stałe opóźnienie w ms (domyślnie losowe 200–1500 ms)
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  const agency = (searchParams.get("agency") ?? "").trim().toLowerCase();
  const onlyCrewed = searchParams.get("crewed") === "1";
  const delayParam = searchParams.get("delay");
  const delay =
    delayParam !== null ? Number(delayParam) : 200 + Math.random() * 1300;

  await new Promise((resolve) => setTimeout(resolve, delay));

  if (searchParams.get("fail") === "1") {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }

  const result = missions.filter((mission) => {
    const matchesQuery = mission.name.toLowerCase().includes(q);
    const matchesAgency =
      agency === "" || mission.agency.toLowerCase() === agency;
    const matchesCrewed = !onlyCrewed || mission.crewed;

    return matchesQuery && matchesAgency && matchesCrewed;
  });

  return NextResponse.json(result);
}
