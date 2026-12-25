import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import "./Tailwind.css";
import ImageModal from "./Component/ImageModal";

const statusBg = {
  "Ikke Åpnet": "bg-slate-950/70 text-slate-300 border-slate-700",
  Opened: "bg-violet-800 text-white border-violet-400/40",
  "Working On": "bg-amber-600 text-zinc-950 border-amber-700/40",
  Finished: "bg-emerald-800 text-white border-emerald-400/40",

  Dropped: "bg-red-950 text-red-100 border-red-600/50",
};
const emergencyBg = {
  høy: "bg-red-600 text-white border border-red-300/60 ring-1 ring-red-500/50",
  middels: "bg-orange-500 text-zinc-950 border border-orange-200/60",
  lav: "bg-sky-900/90 text-sky-100 border border-sky-500/40",
};

const AdminPanel = () => {
  document.title = "HELPDESK [ADMIN]";

  const [apiData, setApiData] = useState([]);
  const [preview, setPreview] = useState(null);
  const [desc, setDesc] = useState(null);

  useEffect(() => {
    fetchApi();
    const id = setInterval(fetchApi, 10000);
    return () => clearInterval(id);
  }, []);

  const fetchApi = async () => {
    try {
      const data = await fetch("/api");

      if (!data.ok) {
        console.error(`Server error (${data.status}):`, await data.text());
        return;
      }
      const json = await data.json();

      console.log(json.tickets);

      setApiData(json.tickets);
    } catch (err) {
      console.log(
        "myslkket for å skaffe dataene, error kode. Venglist kontakt oss på github eller discord.",
        err,
      );
    }
  };

  const updateStatus = async (event, id) => {
    event.preventDefault();
    const status = event.currentTarget.status.value;

    try {
      const res = await fetch(`/api/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) throw new Error("Opps feil med å poste ");

      setApiData((oldCard) =>
        oldCard.map((newCard) =>
          newCard.ticketId === id
            ? // ...newCard => copy everything in newcard and set it to StatusInfo
              { ...newCard, statusInfo: status }
            : newCard,
        ),
      );
      toast.success("Status oppdatert");
    } catch (err) {
      console.error("Error updating status:", err);
      toast.error("Failed to update status");
    }
  };
  return (
    <div className="rounded-xl bg-black">
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "#27272a",
            color: "#f4f4f5",
            border: "1px solid #3f3f46",
          },
        }}
      />
      <h1 className="bg-orange-400 text-xl sm:text-2xl md:text-3xl font-bold">
        ADMIN PANEL
        <p> Husk å klikke send inn ellers så blir det ikke registered</p>
      </h1>

      {/*! for senere bruk hvor jeg kan liksom si hvor mange tickets det finnes.  */}
      <div className="flex flex-wrap gap-x-3 gap-y-1 px-3 py-1 text-xs text-white sm:px-4 sm:text-sm">
        <span>Total biletter</span>
        <span>ikke åpnet</span>
        <span>underarbeid</span>
        <span>ferdig</span>
        <span>droppet</span>
      </div>

      <div className="mx-auto my-2 grid w-full max-w-7xl grid-cols-1 gap-4 px-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 rounded-xl ">
        {apiData.map((data) => (
          <div key={data.ticketId} className="h-full w-full rounded-xl">
            <form
              className="h-full w-full"
              onSubmit={(event) => updateStatus(event, data.ticketId)}
            >
              <section className="flex h-full w-full flex-col bg-zinc-900 text-white font-sans text-sm sm:text-base font-medium leading-relaxed rounded-xl">
                {""}

                <div className="flex h-full w-full flex-col gap-2 overflow-hidden rounded-xl border-2 p-2.5 sm:p-3">
                  {""}

                  <div className="topSection rounded-lg text-base sm:text-lg">
                    <div className="flex items-center justify-between rounded-lg bg-gray-800 text-white">
                      <span className="pl-1">#{data.ticketId}</span>
                      <span
                        className={`${emergencyBg[data.forum?.emergency] ?? emergencyBg["lav"]} p-1 rounded-md inline-flex h-7 w-30 items-center justify-center text-lg font-bold `}
                      >
                        {data.forum?.emergency}
                      </span>
                    </div>
                    <span className="block mt-1 text-xs leading-tight">
                      Laget: {data.created}
                    </span>
                  </div>

                  {""}
                  <div className="about min-w-0 rounded-lg text-sm sm:text-base">
                    <span className="">Tema : {data.forum?.topic}</span>
                    <br />
                    <span>Fag : {data.fag}</span>
                  </div>
                  <div className="contacts rounded-lg text-xs sm:text-sm bg-zinc-700 p-2 mt-2 flex flex-col gap-1">
                    <span className="min-w-0 wrap-break-words p-1">
                      Navn:{" "}
                      <strong className="text-base font-bold">
                        {data.sentBy}
                      </strong>
                    </span>
                    <span className="min-w-0 wrap-break-word p-1">
                      Epost: <strong className="font-bold">{data.epost}</strong>
                    </span>
                  </div>

                  {""}
                  <div className="desc rounded-lg text-sm sm:text-base  flex flex-col bg-gray-300 p-1 mt-2 text-black ">
                    <div className="flex gap-6">
                      <span className="min-w-0 flex-1">
                        Forklaring på problemet:
                      </span>
                      <button
                        //TODO actually icon instead of the flipped >_< aka &gt;
                        type="button"
                        className="shrink-0 bg-gray-300 cursor-pointer"
                        onClick={() =>
                          desc === data.ticketId
                            ? setDesc(null)
                            : setDesc(data.ticketId)
                        }
                      >
                        <span className="inline-block rotate-90 transition-transform">
                          &gt;
                        </span>
                      </button>
                    </div>
                    {desc === data.ticketId && (
                      <span className="min-w-0 flex-col wrap-anywhere rounded-lg bg-black p-1 flex overflow-auto text-white">
                        {data.forum?.desc}
                      </span>
                    )}
                  </div>

                  <div className="bilder rounded-lg text-xs sm:text-sm ">
                    <span className="shrink-0">Bilder : </span>

                    <div className="flex w-full min-w-0 gap-2 rounded bg-yellow-950 p-2">
                      {data.forum?.bilde?.map((file) => (
                        <img
                          key={file}
                          src={`/uploads/${file}`}
                          alt={file}
                          className=" max-h-24 min-w-0 flex-1 cursor-pointer rounded-xl object-cover"
                          onClick={() => {
                            setPreview(`/uploads/${file}`);
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="statusBar rounded-lg text-sm sm:text-base mt-auto ">
                    <span>Status: </span>
                    <br />
                    <div className="flex items-stretch gap-2 h-12 rounded-lg text-white ">
                      <select
                        name="status"
                        className={`${statusBg[data.statusInfo] ?? statusBg["Ikke Åpnet"]} inline-flex shrink-0 flex-7 min-w-0 rounded-md pl-1`}
                        defaultValue={data.statusInfo}
                      >
                        <option value="Ikke Åpnet">Ikke Åpent</option>
                        <option value="Opened">Opened</option>
                        <option value="Working On">Working On</option>
                        <option value="Finished">Finished</option>
                        <option value="Dropped">Dropped</option>
                      </select>

                      <button
                        type="submit"
                        className=" bg-amber-200 text-black font-black cursor-pointer flex-4 min-w-0 h-12 rounded-md whitespace-nowrap "
                      >
                        Send Inn
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </form>
          </div>
        ))}
      </div>

      {preview ? (
        <ImageModal image={preview} onClose={() => setPreview(null)} />
      ) : null}
    </div>
  );
};

export default AdminPanel;
