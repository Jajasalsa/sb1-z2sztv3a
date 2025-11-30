import { NextRequest, NextResponse } from "next/server";
import { addRequest } from "@/lib/mock-db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, immatriculation, piece } = body;

    if (!name || !phone || !immatriculation || !piece) {
      return NextResponse.json(
        { error: "Tous les champs sont requis" },
        { status: 400 }
      );
    }

    const requestData = addRequest({
      name,
      phone,
      immatriculation,
      piece
    });

    console.log("Nouvelle demande reçue:", requestData);
    console.log("SMS simulé envoyé au:", phone);

    return NextResponse.json({
      success: true,
      message: "Votre demande a été enregistrée. Vous allez recevoir votre lien de devis par SMS.",
      data: requestData
    });
  } catch (error) {
    console.error("Erreur lors du traitement de la demande:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue" },
      { status: 500 }
    );
  }
}
