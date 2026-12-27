const year = new Date().getFullYear();

const ContactUs = () => {
  return (
    <section className="bg-zinc-900 px-4 py-6 text-zinc-100">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-lg font-semibold">Kontakt oss</h2>
        <p className="mt-1 text-sm text-zinc-400">
          Har du problemer med nettsiden eller tilbakemeldinger, ta kontakt
          gjennom GitHub eller Discord.
        </p>

        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <a
            href="https://github.com/Blazey485/HelpDesk-System/issues"
            target="_blank"
            rel="noreferrer"
            className="text-amber-300 underline hover:text-amber-200"
          >
            GitHub Issues
          </a>
          <a
            href="https://discord.com/users/769481868256346112"
            target="_blank"
            rel="noreferrer"
            className="text-amber-300 underline hover:text-amber-200"
          >
            Discord
          </a>
        </div>
      </div>

      <footer className="mx-auto mt-6 max-w-3xl border-t border-zinc-700 pt-3 text-xs text-zinc-500">
        <p>© {year} HelpDesk. Alle rettigheter forbeholdt.</p>
        <p>
          Nettside laget av{" "}
          <a href="https://github.com/Blazey485" className="cursor-pointer">
            <u>Blazey485</u>
          </a>{" "}
          og{" "}
          <a href="https://github.com/zuli09">
            <u>Zuli09</u>
          </a>{" "}
          fra 2IT
        </p>
      </footer>
    </section>
  );
};

export default ContactUs;
