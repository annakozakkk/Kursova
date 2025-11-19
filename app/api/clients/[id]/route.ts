import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/di/Container";

// Dependency Injection
const clientService = container.clientService;
const membershipService = container.membershipService;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const clientId = parseInt(id);

    if (isNaN(clientId)) {
      return NextResponse.json(
        { error: "Невірний ID клієнта" },
        { status: 400 }
      );
    }

    const clientData = await clientService.getClientDetails(clientId);

    if (!clientData) {
      return NextResponse.json(
        { error: "Клієнт не знайдено" },
        { status: 404 }
      );
    }

    const result = {
      ...clientData,
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("Помилка отримання клієнта:", error);
    return NextResponse.json(
      { error: "Помилка отримання клієнта" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const clientId = parseInt(id);
    const body = await req.json();

    const { fullName, age, phone, tariffPlanId } = body;

    if (!fullName || !age || !phone) {
      return NextResponse.json(
        { error: "Поля fullName, age і phone є обов’язковими" },
        { status: 400 }
      );
    }

    await clientService.updateClient(clientId, {
      fullName,
      age,
      phone,
      updatedAt: new Date(),
    });

    if (tariffPlanId) {
      // Використовуємо Service Layer для оновлення/створення абонемента
      try {
        await membershipService.updateOrCreateMembership(
          clientId,
          parseInt(String(tariffPlanId))
        );
      } catch (error: any) {
        return NextResponse.json(
          {
            error: error.message || "Помилка оновлення абонемента",
          },
          { status: 400 }
        );
      }
    }

    const clientData = await clientService.getClientDetails(clientId);

    if (!clientData) {
      return NextResponse.json(
        { error: "Клієнт не знайдено" },
        { status: 404 }
      );
    }

    // clientData вже містить visits з Repository
    const result = {
      ...clientData,
    };

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("Помилка оновлення клієнта:", error);
    return NextResponse.json(
      { error: "Помилка сервера при оновленні клієнта" },
      { status: 500 }
    );
  }
}
