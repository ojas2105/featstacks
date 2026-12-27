import { clean, emailLayout, isEmail, json, rateLimited, sameOrigin, sendEmail } from "@/lib/server";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: "Origin not allowed." }, 403);
  if (rateLimited(req, "enquiry", 5)) return json({ error: "Too many enquiries. Please try again later or email directly." }, 429);
  const b = await req.json().catch(() => ({}));
  if (clean(b.company_website, 200)) return json({ ok: true });

  const name = clean(b.name, 100);
  const email = clean(b.email, 200);
  const service = clean(b.service, 100) || "Not specified";
  const budget = clean(b.budget, 100) || "Not specified";
  const message = clean(b.message, 5000);
  const brief = clean(b.brief, 6000);
  const source = clean(b.source, 60) || (brief ? "AI project brief" : "Enquiry form");

  if (!name || !isEmail(email)) return json({ error: "Please add your name and a valid email address." }, 400);
  if (!message && !brief) return json({ error: "Please tell me a little about your project." }, 400);

  const { html, text } = emailLayout("New project enquiry", [["Name", name], ["Email", email], ["Service", service], ["Budget", budget], ["Sent via", source]], [["Message", message], ["Project brief", brief]]);
  try {
    await sendEmail({ subject: `New ${brief ? "AI brief" : "enquiry"}: ${service} from ${name}`, html, text, replyTo: email });
    return json({ ok: true });
  } catch {
    return json({ error: "Could not send right now. Please email me directly." }, 502);
  }
}
