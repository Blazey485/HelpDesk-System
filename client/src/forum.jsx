import { useState } from "react"; // Funkjson som lar nettsiden lagre info og oppdatere nettsiden når infoen endrer seg
import paperclip from "../../Bilder/paperclip.svg";

function Forum() {
    const [filer, setFiler] = useState([]);

	return (
		<div>
			<div className="tittel">
				<p className="inter">Navn og skole e-post</p>
			</div>

			<div className="forumSection">
				<form
					action="/api"
					method="POST"
					className="forumBoks"
				>
					<input
						className="navnBoks inter"
						type="text"
						placeholder="Navn og etternavn"
					/>
					<input
						className="epostBoks inter"
						type="email"
						placeholder="Skole e-post"
					/>

					<select className="fag inter">
						<option value="fag">Fag</option>
						<option value="esport">E-sport</option>
						<option value=".">.</option>
					</select>

					<select className="tema inter">
						<option value="tema">Tema</option>
						<option value="PC&Maskinvare">
							PC & Maskinvare
						</option>
						<option value="nettverk&Internett">
							Nettverk & Internett
						</option>
						<option value="spill&Programmvare">
							Spill & Programmvare
						</option>
						<option value="utstyr&Skjerm">
							Utstyr & Skjerm
						</option>
						<option value="innlogging&Konto">
							Innlogging & Konto
						</option>
						<option value="strøm&Oppsett">
							Strøm & Oppsett
						</option>
						<option value="annetTeknisk">
							Annet Teknisk
						</option>
					</select>

					<select className="hastighet inter">
						<option value="Hastighet">Hastighet</option>
						<option value="lav">Lav</option>
						<option value="middels">Middels</option>
						<option value="Høy">Høy</option>
					</select>

					<input
						className="beskrivelse inter"
						type="text"
						placeholder="Beskrivelse på problemet så detaljert som mulig + det du har prøvd"
					></input>

                    <label htmlFor="fileUpload" className="fil">
                        <img src={paperclip}></img>
                        <p className="inter">Last opp bilder</p>
                        {filer.map((fil, index) => (
                            <p className="inter filNavn" key={index}>
                                {fil.name}
                            </p>
                        ))}
                    </label>


                    <input 
                        type="file" 
                        id="fileUpload"
                        accept="image/*" // Aksepterer alle typer bilder
                        multiple
                        onChange={(e) => setFiler(Array.from(e.target.files))}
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
}

export default Forum;
