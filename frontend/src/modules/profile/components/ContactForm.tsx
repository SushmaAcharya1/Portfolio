import { Button } from "../../../shared/index";

export function ContactForm({ email }: { email: string }) {
  return (
    <form
      action={`mailto:${email}?subject=${encodeURIComponent("Portfolio contact")}`}
      className="form-card"
      encType="text/plain"
      method="post"
    >
      <label>
        <span>Name</span>
        <input className="input" name="name" required />
      </label>
      <label>
        <span>Email</span>
        <input className="input" name="email" required type="email" />
      </label>
      <label>
        <span>Topic</span>
        <input className="input" name="topic" required />
      </label>
      <label>
        <span>Message</span>
        <textarea className="input textarea" name="message" required rows={6} />
      </label>
      <Button type="submit">Send Message</Button>
    </form>
  );
}
