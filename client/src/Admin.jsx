import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import "./Tailwind.css";

const AdminPanel = () => {
	document.title = "HELPDESK ADMIN";

	const [apiData, setApiData] = useState([]);

	useEffect(() => {
		fetchAPI();
		const id = setInterval(fetchAPI, 5000);
		return () => clearInterval(id);
	}, []);

	const fetchAPI = async () => {
		try {
			const data = await fetch("/api");

			if (!data.ok) {
				console.error(
					`Server error (${data.status}):`,
					await data.text()
				);
				return;
			}
			const json = await data.json();

			console.log(json.tickets);

			setApiData(json.tickets);
		} catch (err) {
			console.log(
				"myslkket for å skaffe dataene, error kode. Venglist kontakt oss på github eller discord.",
				err
			);
		}
	};

	const updateStatus = async (send, id) => {
		send.preventDefault();
		const status = send.currentTarget.status.value;

		try {
			const res = await fetch(`/api/${id}`, {
				method: "PATCH",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ status })
			});

			if (!res.ok)
				throw new Error("Opps feil med å poste ");

			setApiData((oldCard) =>
				oldCard.map((newCard) =>
					newCard.ticketId === id
						? // ...newCard => copy everything in newcard and set it to StatusInfo
							{ ...newCard, statusInfo: status }
						: newCard
				)
			);
			toast.success("Status oppdatert");
		} catch (err) {
			console.error("Error updating status:", err);
			toast.error("Failed to update status");
		}
	};
	return (
		<div className="bg-black">
			<Toaster
				position="bottom-center"
				toastOptions={{
					style: {
						background: "#27272a",
						color: "#f4f4f5",
						border: "1px solid #3f3f46"
					}
				}}
			/>
			<h1 className="bg-orange-400">ADMIN PANEL</h1>

			<div className="flex flex-wrap items-stretch gap-4 rounded-md m-2 border-0">
				{apiData.map((data) => (
					<div
						key={data.ticketId}
						className="grid-cols-4 rounded-md"
					>
						<form
							onSubmit={(send) =>
								updateStatus(send, data.ticketId)
							}
						>
							<section className="flex h-full flex-col bg-blue-500 font-bold text-xl rounded-lg">
								{""}

								<div className="flex h-full flex-col gap-2 rounded border-2 p-3 w-3xs">
									{""}

									<div className="TOP_SECTION">
										<span>#{data.ticketId}</span>
										<span>{data.forum?.emergency}</span>
										<br />
										<span className="">
											Laget: {data.created}
										</span>
									</div>

									{""}

									<div className="ABOUT">
										<span>Tema : {data.forum?.topic}</span>
										<br />
										<span>Fag : {data.fag}</span>
									</div>
									<div className="CONTACTS">
										<span>Navn : {data.sentBy}</span>
										<br />
										<span>epost: {data.epost}</span>
									</div>

									{""}
									<div className="DESC">
										<span>Forklaring på problemet</span>
										<br />
										<span>{data.forum?.desc}</span>
									</div>

									<div className="bilder">
										<span>Bilder : </span>
										<br />
										{data.forum?.bilde?.map((file) => (
											<img
												key={file}
												src={`/uploads/${file}`}
												alt={file}
											/>
										))}
									</div>

									<div className="statusbar">
										<span>Status: </span>
										<br />
										<select
											name="status"
											className="bg-amber-200"
											defaultValue={data.statusInfo}
										>
											<option value="Ikke Åpnet">
												Ikke Åpent
											</option>
											<option value="Opened">Opened</option>
											<option value="Working On">
												Working On
											</option>
											<option value="Finished">
												Finished
											</option>
											<option value="Dropped">
												Dropped
											</option>
										</select>

										<button
											type="submit"
											className=" bg-amber-200 text-black font-black cursor-pointer h-15"
										>
											Send Inn
										</button>
									</div>
								</div>
							</section>
						</form>
					</div>
				))}
			</div>
		</div>
	);
};

export default AdminPanel;
