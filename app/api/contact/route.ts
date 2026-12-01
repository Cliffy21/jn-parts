import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, maxLength: number) {
  return String(value ?? "").trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = clean(body.name, 120);
    const email = clean(body.email, 254);
    const phone = clean(body.phone, 30);
    const vehicleModel = clean(body.vehicle_model, 120);
    const message = clean(body.message, 2000);

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!EMAIL_PATTERN.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const accessKey =
      process.env.WEB3FORMS_ACCESS_KEY ||
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (
      !accessKey ||
      accessKey === "replace_with_your_web3forms_access_key"
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "The contact form is not configured. Add WEB3FORMS_ACCESS_KEY in the hosting environment.",
        },
        { status: 500 }
      );
    }

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New Quote Request from ${name}`,
        from_name: "JN Parts Website",
        to_email: "jncarparts1@gmail.com",
        name,
        email,
        phone,
        vehicle_model: vehicleModel,
        message,
      }),
      cache: "no-store",
    });

    const responseText = await response.text();
    let result: { success?: boolean; message?: string } = {};

    try {
      result = responseText ? JSON.parse(responseText) : {};
    } catch {
      console.error("Web3Forms returned a non-JSON response", {
        status: response.status,
        contentType: response.headers.get("content-type"),
      });

      return NextResponse.json(
        {
          success: false,
          message:
            "The email service is temporarily unavailable or blocked this server request. Please try again or contact us directly.",
        },
        { status: 502 }
      );
    }

    if (!response.ok || !result.success) {
      console.error("Web3Forms submission rejected", {
        status: response.status,
        message: result.message,
      });

      return NextResponse.json(
        {
          success: false,
          message: result.message || "The email service rejected the submission.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API error", error);

    return NextResponse.json(
      {
        success: false,
        message: "The contact service could not process the submission.",
      },
      { status: 500 }
    );
  }
}
