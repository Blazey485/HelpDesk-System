import { useState } from "react"; // Funkjson som lar nettsiden lagre info og oppdatere nettsiden når infoen endrer seg
import paperclip from "../../Bilder/paperclip.svg";
import toast, { Toaster } from "react-hot-toast";

const Forum = () => {
	const [filer, setFiler] = useState([]);

	const updateStatus = async (send) => {
		send.preventDefault();
		const formData = new FormData(send.currentTarget);

		try {
			const res = await fetch("/api", {
				method: "POST",
				body: formData
			});
			if (!res.ok)
				throw new Error("feil med frontend skjekk");

			toast.success("Takk for å sende skjemaet!");
		} catch (err) {
			console.error(err);
			toast.error(
				"Vennligst ta kontakt med oss, noe gikk galt."
			);
		}
	};

	return (
		<div>
			<Toaster position="bottom-center" />

			<div className="tittel">
				<p className="inter">Navn og skole e-post</p>
			</div>

			<div className="forumSection">
				<form
					className="forumBoks"
					onSubmit={(send) => updateStatus(send)}
				>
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

					<select
						className="fag inter"
						name="fag"
						required
					>
						<option value="">Fag</option>
						<option value="esport">E-sport</option>
					</select>

					<select
						className="tema inter"
						name="tema"
						required
					>
						<option value="">Tema</option>
						<option value="PC&Maskinvare">
							PC &amp; Maskinvare
						</option>
						<option value="nettverk&Internett">
							Nettverk &amp; Internett
						</option>
						<option value="spill&Programmvare">
							Spill &amp; Programmvare
						</option>
						<option value="utstyr&Skjerm">
							Utstyr &amp; Skjerm
						</option>
						<option value="innlogging&Konto">
							Innlogging &amp; Konto
						</option>
						<option value="strøm&Oppsett">
							Strøm &amp; Oppsett
						</option>
						<option value="annetTeknisk">
							Annet Teknisk
						</option>
					</select>

					<select
						className="hastighet inter"
						name="hastighet"
						required
					>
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
						onInput={(scale) => {
							((scale.currentTarget.style.height = "auto"),
								(scale.currentTarget.style.height = `${scale.currentTarget.scrollHeight}px`));
						}}
					/>

					<label
						htmlFor="fileUpload"
						className="fil"
					>
						<img src={paperclip}></img>
						<p className="inter">Last opp bilder</p>
						{filer.map((fil, index) => (
							<p
								className="inter filNavn"
								key={index}
							>
								{fil.name}
							</p>
						))}
					</label>

					<input
						type="file"
						name="bilde"
						id="fileUpload"
						accept="image/*" // Aksepterer alle typer bilder
						multiple
						onChange={(e) =>
							setFiler(Array.from(e.target.files))
						}
					></input>

					<button
						className="sendKnapp inter"
						type="submit"
					>
						Send
					</button>
				</form>
			</div>

			<div className="bunn">
				<p className="inter">
					Nettside laget av Niksan og Zulihan 2IMIT
				</p>
			</div>
		</div>
	);
};

export default Forum;
