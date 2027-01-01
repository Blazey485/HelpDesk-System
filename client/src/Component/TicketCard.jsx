const TicketCard = ({
  fetchApi,
  updateStatus,
  apiData,
  setApiData,
  setPreview,
  preview,
  data,
  setDesc,
  desc,
}) => {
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

  return (
    <div className="h-full w-full rounded-xl">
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
              <div className=" flex gap-15  p-2">
                <span className=" block flex-8  text-xs leading-tight">
                  Laget: {data.created}
                </span>
                <span className=" block flex-2  text-xs leading-tight bg-purple-50 rounded-md text-black items-center  p-1 ">
                  PC num: {data.pcNumber}
                </span>
              </div>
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
                <strong className="text-base font-bold">{data.sentBy}</strong>
              </span>
              <span className="min-w-0 wrap-break-word p-1">
                Epost: <strong className="font-bold">{data.epost}</strong>
              </span>
            </div>

            {""}
            <div className="desc rounded-lg text-sm sm:text-base  flex flex-col bg-gray-300 p-1 mt-2 text-black ">
              <div className="flex gap-6">
                <span className="min-w-0 flex-1">Forklaring på problemet:</span>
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
  );
};

export default TicketCard;
