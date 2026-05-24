import { cn } from "../../utils/cn";

function FooterColumn({ title, links }) {
  return (
    <div>
      <h5 className="mb-6 font-headline font-bold">{title}</h5>
      <ul className="space-y-4">
        {links.map((link) => (
          <li key={link}>
            <a
              className={cn(
                "text-sm leading-relaxed text-slate-500 transition-colors hover:text-blue-600",
              )}
              href="#"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FooterColumn;
