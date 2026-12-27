import { clean, emailLayout, isEmail, json, rateLimited, sameOrigin, sendEmail } from "@/lib/server";
import { sessions } from "@/data/site";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: "Origin not allowed." }, 403);
  if (rateLimited(req, "booking", 5)) return json({ error: "Too many requests. Please try again later." }, 429);
  const b = await req.json().catch(() => ({}));
  if (clean(b.company_website, 200)) return json({ ok: true });

  const session = sessions.find((s) => s.title === clean(b.session, 100));
  const name = clean(b.name, 100);
  const email = clean(b.email, 200);
  const when = clean(b.when, 100);
  const question = clean(b.question, 4000);

  if (!session) return json({ error: "Please choose a session." }, 400);
  if (!name || !isEmail(email)) return json({ error: "Please add your name and a valid email address." }, 400);
  if (session.isCall && !when) return json({ error: "Please choose a day and time." }, 400);
  if (!session.isCall && question.length < 10) return json({ error: "Please describe your question." }, 400);

  const price = session.price ? `$${session.price} (payment pending)` : "Free";
  const { html, text } = emailLayout(`New request: ${session.title}`, [["Name", name], ["Email", email], ["Session", `${session.title} · ${session.meta}`], ["Requested time (IST)", when || "n/a"], ["Price", price]], [["Question", question]]);
  try {
    await sendEmail({ subject: `${session.isCall ? "Call request" : "Priority DM"}: ${session.title} from ${name}`, html, text, replyTo: email });
    return json({ ok: true });
  } catch {
    return json({ error: "Could not send right now. Please email me directly." }, 502);
  }
}
