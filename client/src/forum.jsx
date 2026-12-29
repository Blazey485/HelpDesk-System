import { useState } from "react"; // Funkjson som lar nettsiden lagre info og oppdatere nettsiden når infoen endrer seg
import paperclip from "../../Bilder/paperclip.svg";
import toast, { Toaster } from "react-hot-toast";
import RuleBook from "./Component/RuleBook";

//! ENDRE PÅ DETTE TALLET HVIS VI FÅR NYE PCERS/MISTER PCER
const antallPC = 15;

const Forum = () => {
  const [pcValue, setPcValue] = useState(0);
  const [filer, setFiler] = useState([]);
  //- Naming of the files
  const oppdaterFilInput = (nyeFiler) => {
    const dataTransfer = new DataTransfer();
    nyeFiler.forEach((fil) => dataTransfer.items.add(fil));
    document.getElementById("fileUpload").files = dataTransfer.files;
  };

  //- remove the attached files
  const fjernFil = (index) => {
    const nyeFiler = filer.filter((_, filIndex) => filIndex !== index);
    setFiler(nyeFiler);
    oppdaterFilInput(nyeFiler);
  };

  //- picture attaching code
  const leggTilFiler = (valgteFiler) => {
    const alleFiler = [...filer, ...Array.from(valgteFiler)];
    const unikeFiler = alleFiler.filter(
      (fil, index, liste) =>
        liste.findIndex(
          (eksisterendeFil) =>
            eksisterendeFil.name === fil.name &&
            eksisterendeFil.size === fil.size &&
            eksisterendeFil.lastModified === fil.lastModified,
        ) === index,
    );

    if (unikeFiler.length > 5) {
      toast.error("Du kan laste opp maks 5 bilder.");
    }

    const nyeFiler = unikeFiler.slice(0, 5);
    setFiler(nyeFiler);
    oppdaterFilInput(nyeFiler);
  };

  //- to post the forum data to backend
  const submitTicket = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    try {
      const res = await fetch("/api", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("feil med frontend skjekk");

      toast.success("Takk for å sende skjemaet!");
      form.reset();
      setPcValue(0);
      setFiler([]);
    } catch (err) {
      console.error(err);
      toast.error("Vennligst ta kontakt med oss, noe gikk galt.");
    }
  };

  const pcValueChecker = (value) => {
    const written = value.target.value;
    console.log("written =", JSON.stringify(written));

    if (written === "") {
      setPcValue("");
      return;
    }

    const maxPc = Math.min(antallPC, Math.max(0, Number(written)));
    if (!Number.isNaN(maxPc) && Number.isInteger(maxPc)) {
      setPcValue(maxPc);
    }
  };

  return (
    <div>
      <Toaster position="bottom-center" />
      <div className="flex-col flex-5">
        <div className="tittel">
          <p className="inter text-7xl">
            Send inn en <b>Ticket</b> til IT {":)"}
          </p>
        </div>
        <RuleBook></RuleBook>
      </div>
      <div className="forumSection">
        <form className="forumBoks" onSubmit={(event) => submitTicket(event)}>
          <input
            className="navnBoks inter"
            type="text"
            name="navn"
            placeholder="Navn og etternavn"
            required
          />
          <input
            className="epostBoks inter"
            type="email"
            name="epost"
            placeholder="Skole e-post"
            required
          />

          <div className="PC inter">
            <input
              className="pcBoks inter"
              type="text"
              inputMode="numeric"
              name="pcId"
              value={pcValue}
              onChange={pcValueChecker}
              required
              placeholder="PC-nummer"
              aria-label="PC-nummer"
              min="0"
              max={antallPC}
            />

            <select className="fag inter" name="fag" required>
              <option value="">Fag</option>
              <option value="esport">E-sport</option>
            </select>
          </div>

          <select className="tema inter" name="tema" required>
            <option value="">Tema</option>
            <option value="PC&Maskinvare">PC &amp; Maskinvare</option>
            <option value="nettverk&Internett">Nettverk &amp; Internett</option>
            <option value="spill&Programmvare">Spill &amp; Programmvare</option>
            <option value="utstyr&Skjerm">Utstyr &amp; Skjerm</option>
            <option value="innlogging&Konto">Innlogging &amp; Konto</option>
            <option value="strøm&Oppsett">Strøm &amp; Oppsett</option>
            <option value="annetTeknisk">Annet Teknisk</option>
          </select>

          <select className="hastighet inter" name="hastighet" required>
            <option value="">Hastighet</option>
            <option value="lav">Lav</option>
            <option value="middels">Middels</option>
            <option value="høy">Høy</option>
          </select>

          <textarea
            required
            className="beskrivelse inter"
            name="beskrivelse"
            type="text"
            placeholder="Beskrivelse på problemet så detaljert som mulig + det du har prøvd"
            onInput={(event) => {
              ((event.currentTarget.style.height = "auto"),
                (event.currentTarget.style.height = `${event.currentTarget.scrollHeight}px`));
            }}
          />

          <div className="filKnappBoks ">
            <label htmlFor="fileUpload" className="fil">
              <img src={paperclip}></img>
              <p className="inter">Last opp bilder</p>
            </label>

            <input
              type="file"
              name="bilde"
              id="fileUpload"
              accept="image/*" // Aksepterer alle typer bilder
              multiple
              onChange={(e) => leggTilFiler(e.target.files)}
            ></input>

            {filer.map((fil, index) => (
              <button
                type="button"
                className="inter filNavn"
                key={`${fil.name}-${index}`}
                onClick={() => fjernFil(index)}
                title={`Fjern ${fil.name}`}
              >
                {fil.name}
              </button>
            ))}
          </div>

          <span className="inter filHint ">
            Bare filer som er lokalt er tilgjenlig for å sendes. Hvis du prøver
            å legge til en fil som er på onedrive, icloud eller noen
            skytjenester så vil det ikke funke.{" "}
            <b className="text-yellow-300">KLIKK PÅ FILENE FOR Å FJERNE DE </b>
          </span>

          <button className="sendKnapp inter" type="submit">
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default Forum;
