import { useState, useEffect } from "react";
import "./Tailwind.css";

const AdminPanel = () => {
	const [apiData, setApiData] = useState([]);

	useEffect(() => {
		fetchAPI();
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
				"myslkket for å skaffe dataene, error kode",
				err
			);
		}
	};
	return (
		<div className="bg-black">
			<h1 className="bg-amber-900">ADMIN PANEL</h1>

			<div className="flex flex-wrap items-stretch gap-4">
				{apiData.map((data) => (
					<div
						key={data.ticketId}
						className="w-64"
					>
						<section className="flex h-full flex-col bg-purple-500 font-bold text-xl">
							<div className="flex h-full flex-col gap-2 rounded border-2 p-3 w-3xs">
								<h2 className="bg-amber-200">
									Viktig : {data.forum?.emergency}
								</h2>

								<h2 className="bg-amber-200">
									Laget : {data.created}
								</h2>

								<h2 className="bg-amber-200">
									Fag : {data.fag}
								</h2>

								<h2 className="bg-amber-200">
									Navn : {data.sentBy}
								</h2>

								<h2 className="bg-amber-200">
									epost : {data.epost}
								</h2>
								<h2 className="bg-amber-200">
									Tema : {data.forum?.topic}
								</h2>
								<h2 className="bg-amber-200">
									Forklaring på problemet :{" "}
									{data.forum?.desc}
								</h2>
								<h2 className="mt-auto bg-amber-200">
									Bilder : {data.forum?.bilde}
								</h2>
							</div>
						</section>
					</div>
				))}
			</div>
		</div>
	);
};

export default AdminPanel;
