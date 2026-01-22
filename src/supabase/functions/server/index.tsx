import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization", "apikey", "x-client-info"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  }),
);

// Health check endpoint
app.get("/make-server-0428df57/health", (c) => {
  return c.json({ status: "ok" });
});

// Debug endpoint to check environment variables (without exposing secrets)
app.get("/make-server-0428df57/debug", (c) => {
  const resendKey = Deno.env.get("RESEND_API_KEY");
  return c.json({
    hasResendKey: !!resendKey,
    resendKeyPrefix: resendKey ? resendKey.substring(0, 5) + "..." : "not set",
    resendKeyLength: resendKey ? resendKey.length : 0,
  });
});

// Contact form submission endpoint
app.post("/make-server-0428df57/contact", async (c) => {
  try {
    const body = await c.req.json();
    const { name, phone, email, message } = body;

    // Validate required fields
    if (!name || !phone || !email || !message) {
      return c.json({ error: "All fields are required" }, 400);
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return c.json({ error: "Invalid email format" }, 400);
    }

    // Initialize Supabase client with service role key
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    );

    // Insert into contact_messages table
    const { data: insertedData, error: insertError } = await supabase
      .from("contact_messages")
      .insert({
        name,
        phone,
        email,
        message,
        created_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (insertError) {
      console.error("Database insertion error:", insertError);
      return c.json(
        { error: "Failed to save message", details: insertError.message },
        500
      );
    }

    console.log("Message saved to database:", insertedData);

    // Send email notification using Resend
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    
    console.log("Attempting to send email notification...");
    console.log("RESEND_API_KEY exists:", !!resendApiKey);
    
    if (resendApiKey) {
      try {
        const emailPayload = {
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: ["martin.dworak1997@gmail.com"],
          subject: `New Contact Form Submission from ${name}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #2962FF;">New Contact Form Submission</h2>
              <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone}</p>
              </div>
              <div style="margin: 20px 0;">
                <p><strong>Message:</strong></p>
                <p style="white-space: pre-wrap;">${message}</p>
              </div>
              <hr style="border: 1px solid #ddd; margin: 20px 0;">
              <p style="color: #666; font-size: 12px;">Submitted at: ${new Date().toLocaleString()}</p>
            </div>
          `,
        };
        
        console.log("Sending email with payload:", JSON.stringify({
          from: emailPayload.from,
          to: emailPayload.to,
          subject: emailPayload.subject,
        }));
        
        const resendResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify(emailPayload),
        });

        const responseText = await resendResponse.text();
        console.log("Resend API response status:", resendResponse.status);
        console.log("Resend API response body:", responseText);

        if (!resendResponse.ok) {
          console.error("Failed to send email notification. Status:", resendResponse.status);
          console.error("Error details:", responseText);
        } else {
          try {
            const emailResult = JSON.parse(responseText);
            console.log("Email notification sent successfully:", emailResult);
          } catch (e) {
            console.log("Email sent but couldn't parse response:", responseText);
          }
        }
      } catch (emailError) {
        console.error("Email sending error:", emailError);
        console.error("Error stack:", emailError instanceof Error ? emailError.stack : "No stack trace");
        // Don't fail the request if email fails - message is already saved
      }
    } else {
      console.warn("RESEND_API_KEY not configured - email notification skipped");
    }

    return c.json({
      success: true,
      message: "Message received successfully",
      id: insertedData.id,
    });
  } catch (error) {
    console.error("Contact form submission error:", error);
    return c.json(
      { error: "Failed to process submission", details: String(error) },
      500
    );
  }
});

Deno.serve(app.fetch);