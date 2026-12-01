function Forum() {
    return (
        <div>
            <div className="tittel"><p className="archivo">Navn og skole e-post</p></div>

            <div className="forumSection">
                <div className="forumBoks">
                    <input className="navnBoks archivo" type="text" placeholder="Navn og etternavn"/>
                    <input className="epostBoks archivo" type="email" placeholder="Skole e-post"/>

                    <select className="fag archivo">
                        <option value="fag">Fag</option>
                        <option value="esport">E-sport</option>
                        <option value=".">.</option>
				    </select>

                    <select className="tema archivo">
                        <option value="tema">Tema</option>
                        <option value="PC&Maskinvare">PC & Maskinvare</option>
                        <option value="nettverk&Internett">Nettverk & Internett</option>
                        <option value="spill&Programmvare">Spill & Programmvare</option>
                        <option value="utstyr&Skjerm">Utstyr & Skjerm</option>
                        <option value="innlogging&Konto">Innlogging & Konto</option>
                        <option value="strøm&Oppsett">Strøm & Oppsett</option>
                        <option value="annetTeknisk">Annet Teknisk</option>
				    </select>

                    <select className="hastighet archivo">
                        <option value="Hastighet">Hastighet</option>
                        <option value="lav">Lav</option>
                        <option value="middels">Middels</option>
                        <option value="Høy">Høy</option>
				    </select>

                    <input className="beskrivelse archivo" type="text" placeholder="Beskrivelse på problemet så detaljert som mulig + det du har prøvd"></input>

                    <button className="sendKnapp archivo">Send</button>
                </div>
            </div>

            <div className="bunn"><p className="archivo">Nettside laget av Niksan og Zulihan 2IMIT</p></div>

        </div>
    );
}

export default Forum;