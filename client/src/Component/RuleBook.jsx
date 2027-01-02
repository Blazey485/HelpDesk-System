import { useState } from "react";

const RuleBook = () => {
  const [toggle, setToggle] = useState(false);

  return (
    <div className="w-full flex-col min-w-0 flex text-white justify-center items-center">
      <div className="popupWrapper bg-gray-300 text-black mb-4 rounded-2xl p-2">
        <button
          className="bg-cyan-200 p-4 text-2xl cursor-pointer w-full rounded-2xl"
          onClick={() => {
            setToggle(!toggle);
          }}
        >
          se Regler
        </button>

        {toggle && (
          <ul className="list-disc pl-5">
            <li>
              Sjekk om spørsmålet ditt allerede er{" "}
              <b>løst, sendt inn, eller blir jobbet med.</b> ={">"}{" "}
              {/*TODO insert the link to admin here once the permission thing is done */}
            </li>
            <li>
              Skriv inn fullt navn og skole-e-post så vi kan kontakte deg
              tilbake.
            </li>
            <li>Skiv inn PC-nummeret til maskinen problemet gjelder</li>
            <li>
              Beskriv problemet detaljert — hva som skjedde, og hva du har
              prøvd, jo mer detaliert desto raskere kan vi løse problemet.
            </li>
            <li>
              Last kun opp lokale bilder (ikke fra OneDrive/iCloud), maks 5
              bilder.
            </li>
            <li>
              For å fjerne vedlagde bilder kan du klikke på de for å fjerne
              uønsket bilder.
            </li>
          </ul>
        )}
      </div>
    </div>
  );
};

export default RuleBook;
