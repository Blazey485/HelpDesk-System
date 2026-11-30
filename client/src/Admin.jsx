import { useState, useEffect } from "react";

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
							<div className="flex h-full flex-col gap-2 rounded border-2 p-3">
								<h2 className="bg-amber-200">
									{data.forum?.emergency}
								</h2>
								<h2 className="bg-amber-200">
									{data.sentBy}
								</h2>
								<h2 className="bg-amber-200">
									{data.created}
								</h2>
								<h2 className="bg-amber-200">
									{data.fag}
								</h2>
								<h2 className="bg-amber-200">
									{data.epost}
								</h2>
								<h2 className="bg-amber-200">
									{data.forum?.topic}
								</h2>
								<h2 className="bg-amber-200">
									{data.forum?.desc}
								</h2>
								<h2 className="mt-auto bg-amber-200">
									{data.forum?.bilde}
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
