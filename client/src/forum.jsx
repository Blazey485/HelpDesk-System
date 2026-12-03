const Forum = () => {
	return (
		<div>
			<div className="tittel">
				<p className="archivo">Navn og skole e-post</p>
			</div>

			<div className="forumSection">
				<form
					method="POST"
					action="http://localhost:8080/api"
					className="forumBoks"
				>
					<input
						className="navnBoks archivo"
						type="text"
						name="navn"
						placeholder="Navn og etternavn"
						required
					/>
					<input
						className="epostBoks archivo"
						type="email"
						name="epost"
						placeholder="Skole e-post"
						required
					/>

					<select
						className="fag archivo"
						name="fag"
						defaultValue=""
					>
						<option
							value=""
							disabled
						>
							Fag
						</option>
						<option value="esport">E-sport</option>
						<option value=".">.</option>
					</select>

					<select
						className="tema archivo"
						name="tema"
						defaultValue=""
					>
						<option
							value=""
							disabled
						>
							Tema
						</option>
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
						className="hastighet archivo"
						name="hastighet"
						defaultValue=""
					>
						<option
							value=""
							disabled
						>
							Hastighet
						</option>
						<option value="lav">Lav</option>
						<option value="middels">Middels</option>
						<option value="høy">Høy</option>
					</select>

					<textarea
						className="beskrivelse archivo"
						name="beskrivelse"
						placeholder="Beskrivelse på problemet så detaljert som mulig + det du har prøvd"
						required
					/>

					<button
						className="sendKnapp archivo"
						type="submit"
					>
						Send
					</button>
				</form>
			</div>

			<div className="bunn">
				<p className="archivo">
					Nettside laget av Niksan og Zulihan 2IMIT
				</p>
			</div>
		</div>
	);
};

export default Forum;
