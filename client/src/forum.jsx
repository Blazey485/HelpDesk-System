import { useState } from "react"; // Funkjson som lar nettsiden lagre info og oppdatere nettsiden når infoen endrer seg
import paperclip from "../../Bilder/paperclip.svg";



const Forum = () => {
    const [filer, setFiler] = useState([]);
  
	return (
		<div>
			<div className="tittel">
				<p className="inter">Navn og skole e-post</p>
			</div>

			<div className="forumSection">
				<form
					method="POST"
					action="http://localhost:8080/api"
					className="forumBoks"
				>
					<input
						className="navnBoks inter"
						type="text"
						name="navn"
						placeholder="Navn og etternavn"
<<<<<<< HEAD
                        required
=======
						required
>>>>>>> 42bd60fe5c0285f61777a877178b44a8709af5e9
					/>
					<input
						className="epostBoks inter"
						type="email"
						name="epost"
						placeholder="Skole e-post"
<<<<<<< HEAD
                        required

					/>

					<select className="fag inter" 
                        required
                    >
=======
						required
					/>

					<select className="fag inter" name="fag">
>>>>>>> 42bd60fe5c0285f61777a877178b44a8709af5e9
						<option value="fag">Fag</option>
						<option value="esport">E-sport</option>
						<option value=".">.</option>
					</select>

<<<<<<< HEAD
					<select className="tema inter"
                        required
                    >
=======
					<select className="tema inter" name="tema">
>>>>>>> 42bd60fe5c0285f61777a877178b44a8709af5e9
						<option value="tema">Tema</option>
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

<<<<<<< HEAD
					<select className="hastighet inter"
                        required
                    >
=======
					<select className="hastighet inter" name="hastighet">
>>>>>>> 42bd60fe5c0285f61777a877178b44a8709af5e9
						<option value="Hastighet">Hastighet</option>
						<option value="lav">Lav</option>
						<option value="middels">Middels</option>
						<option value="høy">Høy</option>
					</select>

					<input
                        required

						className="beskrivelse inter"
    				name="beskrivelse"

						type="text"
						placeholder="Beskrivelse på problemet så detaljert som mulig + det du har prøvd"
						required
					/>

                    <div className="filKnappBoks">
                        <label htmlFor="fileUpload" className="fil">
                            <img src={paperclip}></img>
                            <p className="inter">Last opp bilder</p>
                        </label>


                        <input 
                      
                            required  
                            type="file" 
                            id="fileUpload"
                            accept="image/*" // Aksepterer alle typer bilder
                            multiple
                            onChange={(e) => {
                                setFiler((gamleFiler) => [
                                    ...gamleFiler,
                                    ...Array.from(e.target.files)
                                ]);
                            }}
                        ></input>

                        {filer.map((fil, index) => (
                            <p className="inter filNavn" key={index}>
                                {fil.name}
                            </p>
                        ))}
                    </div>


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
