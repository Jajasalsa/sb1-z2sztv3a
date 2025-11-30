import { NextRequest, NextResponse } from "next/server";
import { addContact } from "@/lib/mock-db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Tous les champs sont requis" },
        { status: 400 }
      );
    }

    const contactData = addContact({
      name,
      email,
      message
    });

    console.log("Nouveau message de contact reçu:", contactData);

    return NextResponse.json({
      success: true,
      message: "Votre message a été envoyé. Nous vous répondrons dans les plus brefs délais.",
      data: contactData
    });
  } catch (error) {
    console.error("Erreur lors du traitement du message:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue" },
      { status: 500 }
    );
  }
}
