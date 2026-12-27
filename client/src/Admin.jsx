import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import "./Tailwind.css";
import ImageModal from "./Component/ImageModal";
import TicketCard from "./Component/TicketCard";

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
          <TicketCard
            key={data.ticketId}
            data={data}
            updateStatus={updateStatus}
            setPreview={setPreview}
            desc={desc}
            setDesc={setDesc}
          />
        ))}
      </div>

      {preview ? (
        <ImageModal image={preview} onClose={() => setPreview(null)} />
      ) : null}
    </div>
  );
};

export default AdminPanel;
